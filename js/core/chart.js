// Turns a melody (or detected onsets) into playable charts for all four difficulties.
// The same function feeds the built-in songs, your own audio and YouTube recordings.

export const DIFFS = ['easy', 'medium', 'hard', 'expert'];
export const DIFF_NAMES = { easy: 'Easy', medium: 'Medium', hard: 'Hard', expert: 'Expert', adaptive: 'Adaptive' };
export const LANES = { easy: 3, medium: 4, hard: 5, expert: 5, adaptive: 5 }; // adaptive keeps five lanes so the board never changes shape

// gap: smallest time between notes. tremolo: same, for repeated same-pitch notes
// (fast re-strumming is much harder than fast fingering). hopo: max gap for hammer-ons.
export const RULES = {
  easy:   { gap: 0.62, tremolo: 0.62, hopo: 0,    chords: 0,   },
  medium: { gap: 0.31, tremolo: 0.33, hopo: 0,    chords: 1,   },
  hard:   { gap: 0.165, tremolo: 0.22, hopo: 0.24, chords: 2,  },
  expert: { gap: 0.1,  tremolo: 0.15, hopo: 0.18, chords: 3,   },
};
const TOL = 0.94; // tempo ramps make "equal" gaps slightly unequal

export const popcount = (m) => { let n = 0; for (; m; m &= m - 1) n++; return n; };
export const lanesOf = (m) => [0, 1, 2, 3, 4].filter((l) => m & (1 << l));

function metric(beat, bpb) {
  const inBar = ((beat % bpb) + bpb) % bpb, f = inBar % 1;
  const near = (x, y) => Math.abs(x - y) < 0.02;
  if (near(inBar, 0) || near(inBar, bpb)) return 5;
  if (near(f, 0) || near(f, 1)) return bpb === 4 && near(inBar, 2) ? 4 : 3;
  if (near(f, 0.5)) return 2;
  return 1;
}

// Keep the musically important notes, never letting two kept notes sit closer than the limit.
function thin(notes, rule, bpb, gap) {
  const order = notes.map((n, i) => ({ i, p: metric(n.beat, bpb) + Math.min(2, n.durBeats) * 1.1 + (n.accent ? 1.5 : 0) + (n.strength ?? 0.5) * 2 }));
  order.sort((a, b) => b.p - a.p || a.i - b.i);
  const keep = new Uint8Array(notes.length);
  const trem = Math.max(gap, rule.tremolo);
  for (const { i } of order) {
    let ok = true;
    for (const dir of [-1, 1]) {
      let j = i + dir;
      while (ok && j >= 0 && j < notes.length) {
        const dt = Math.abs(notes[j].t - notes[i].t);
        if (dt >= trem) break;
        if (keep[j]) {
          const same = notes[j].pitches[0] === notes[i].pitches[0];
          if (dt < (same ? trem : gap) * TOL) ok = false;
          break;
        }
        j += dir;
      }
    }
    if (ok) keep[i] = 1;
  }
  return notes.filter((_, i) => keep[i]);
}

// Viterbi search for lanes that follow the melody: up goes right, down goes left,
// repeats stay put, bigger leaps move further, and the hand drifts with the local range.
export function assignLanes(notes, L) {
  const N = notes.length;
  if (!N) return [];
  const p = notes.map((n) => n.pitches[0]);
  const target = p.map((x, i) => {
    const w = [...new Set(p.slice(Math.max(0, i - 10), i + 11))].sort((a, b) => a - b);
    if (w.length === 1) return Math.floor((L - 1) / 2);
    const rank = w.indexOf(x) / (w.length - 1), lin = (x - w[0]) / (w[w.length - 1] - w[0]);
    return ((rank + lin) / 2) * (L - 1);
  });
  const want = (s) => (s <= 2 ? 1 : s <= 5 ? 1.4 : s <= 9 ? 2 : 3);
  const back = [], INF = 1e9;
  let cost = Array.from({ length: L }, (_, l) => Math.abs(l - target[0]) * 0.7);
  for (let i = 1; i < N; i++) {
    const dp = p[i] - p[i - 1], gap = notes[i].beat - notes[i - 1].beat;
    const w = gap > 2.5 ? 0.35 : 1, fast = gap <= 0.5;
    const next = [], bk = [];
    for (let l = 0; l < L; l++) {
      let best = INF, bi = 0;
      for (let k = 0; k < L; k++) {
        const dl = l - k;
        let c;
        if (dp === 0) c = dl ? 6 + Math.abs(dl) : 0;
        else if (dl === 0) c = fast ? 4.5 : 3.2;
        else if (Math.sign(dl) !== Math.sign(dp)) c = 4 + Math.abs(dl) * 0.9;
        else c = Math.abs(Math.abs(dl) - want(Math.abs(dp))) * 0.7;
        c = cost[k] + c * w;
        if (c < best - 1e-9) { best = c; bi = k; }
      }
      next.push(best + Math.abs(l - target[i]) * 0.55);
      bk.push(bi);
    }
    cost = next; back.push(bk);
  }
  const out = Array(N);
  out[N - 1] = cost.indexOf(Math.min(...cost));
  for (let i = N - 1; i > 0; i--) out[i - 1] = back[i - 1][out[i]];
  return out;
}

function chordMask(lane, size, L) {
  if (size < 2) return 1 << lane;
  const two = lane >= 2 ? lane - 2 : lane === 1 ? 0 : 1;
  let m = (1 << lane) | (1 << two);
  if (size >= 3) { const mid = lane >= 2 ? lane - 1 : 2; if (mid < L) m |= 1 << mid; }
  return m;
}

/**
 * @param notes  [{t, dur, beat, durBeats, pitches, accent, strength?, section?}] sorted by t
 * @param opt    {bpb, phrases:[[t0,t1]], gaps?:{easy:..}}
 * @returns {easy:[],medium:[],hard:[],expert:[]} of {t,d,m,h,sp}
 */
export function buildCharts(notes, opt) {
  const out = {};
  for (const diff of DIFFS) out[diff] = buildOne(notes, diff, opt);
  return out;
}

export function buildOne(notes, diff, { bpb = 4, phrases = [], gaps = {} } = {}) {
  const rule = RULES[diff], L = LANES[diff];
  const kept = thin(notes, rule, bpb, gaps[diff] ?? rule.gap);
  // Lanes are solved per section so a repeated section gets the same fingering.
  const lanes = [];
  for (let i = 0; i < kept.length;) {
    let j = i;
    while (j < kept.length && kept[j].section === kept[i].section) j++;
    lanes.push(...assignLanes(kept.slice(i, j), L));
    i = j;
  }
  let lastChord = -9;
  const res = kept.map((n, i) => {
    const next = kept[i + 1], prev = kept[i - 1];
    const gapN = next ? next.t - n.t : 9, gapP = prev ? n.t - prev.t : 9;
    let size = 1;
    const voices = n.pitches.length + (n.accent ? 1 : 0);
    if (rule.chords && voices > 1) {
      if (rule.chords === 1) { if (gapP > 0.45 && gapN > 0.45 && n.t - lastChord > 0.9) size = 2; }
      else if (gapP > 0.2 && gapN > 0.2) size = Math.min(rule.chords, voices);
      if (size > 1) lastChord = n.t;
    }
    let d = 0;
    if (n.dur >= 0.42 && n.durBeats >= 0.95) {
      d = Math.min(n.dur, gapN - Math.min(0.2, 0.25 * gapN));
      if (d < 0.3) d = 0;
    }
    return { t: n.t, d, m: chordMask(lanes[i], size, L), h: 0, sp: -1 };
  });
  markHopos(res, rule.hopo);
  markPhrases(res, phrases);
  return res;
}

export function markHopos(res, maxGap) {
  for (let i = 0; i < res.length; i++) {
    const n = res[i], p = res[i - 1];
    n.h = p && maxGap && n.t - p.t <= maxGap && popcount(n.m) === 1 && !(p.m & n.m) ? 1 : 0;
  }
}

export function markPhrases(res, phrases) {
  for (const n of res) n.sp = -1;
  let id = 0;
  for (const [a, b] of phrases) {
    const inside = res.filter((n) => n.t >= a - 1e-4 && n.t < b - 1e-4);
    if (inside.length < 2) continue;
    for (const n of inside) n.sp = id;
    id++;
  }
}

/** Two star bars out of every eight, skipping the intro. */
export function phrasesFromBeats(beats, bpb) {
  const out = [], len = bpb <= 2 ? 4 : 2, every = bpb <= 2 ? 14 : 7;
  for (let bar = len; (bar + len) * bpb < beats.length; bar += every) out.push([beats[bar * bpb], beats[(bar + len) * bpb]]);
  return out;
}
