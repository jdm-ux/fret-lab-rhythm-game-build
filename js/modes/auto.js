// Automatic charts for videos. The page cannot hear YouTube's player, so a chart comes from
// either the beat you tap (notes are composed on that beat) or your own audio file of the song
// (notes are detected in the file, then lined up with the video using your taps).
import { beatGrid } from '../audio/analyze.js';

/**
 * Tempo and phase from tapped beats, in song seconds. Taps may come in several bursts
 * (tap, skip ahead, tap again): later taps are numbered with the tempo found so far.
 * @returns {{bpm, offset, drift:number[], taps:number, error:number}|null} error = seconds of
 *   uncertainty per beat of distance, used to tell the player how far the fit can be trusted
 */
export function fitBeats(taps) {
  const t = [...taps].sort((a, b) => a - b); if (t.length < 4) return null;
  let burst = 1; while (burst < t.length && t[burst] - t[burst - 1] < 3) burst++;
  if (burst < 4) return null;
  const gaps = []; for (let i = 1; i < burst; i++) gaps.push(t[i] - t[i - 1]); gaps.sort((a, b) => a - b); const med = gaps[gaps.length >> 1];
  const idx = [0]; let n = 1, sx = 0, sy = t[0], sxx = 0, sxy = 0, T = med, off = t[0];
  const line = () => { const d = n * sxx - sx * sx; if (d > 0) { T = (n * sxy - sx * sy) / d; off = (sy - T * sx) / n; } };
  const kept = [t[0]]; let beat = med; // the beat length right now, which may wander
  for (let i = 1; i < t.length; i++) {
    const gap = t[i] - kept[n - 1], near = gap < 3; if (gap < beat * 0.4) continue; // a double tap
    const k = near ? idx[n - 1] + Math.max(1, Math.round(gap / beat)) : Math.max(idx[n - 1] + 1, Math.round((t[i] - off) / T));
    if (near) beat += (gap / (k - idx[n - 1]) - beat) * 0.15;
    idx.push(k); kept.push(t[i]); n++; sx += k; sy += t[i]; sxx += k * k; sxy += k * t[i]; line();
  }
  if (!(T > 0.2 && T < 2)) return null;
  const res = kept.map((x, i) => x - off - T * idx[i]), rms = Math.sqrt(res.reduce((a, r) => a + r * r, 0) / Math.max(1, n - 2)), spread = Math.sqrt(sxx - (sx * sx) / n);
  // A band that speeds up and slows down leaves a slow wave in the leftovers: follow it.
  const drift = []; if (n >= 24) for (let k = 0, last = idx[n - 1]; k <= last; k++) { let a = 0, w = 0; for (let i = 0; i < n; i++) { const g = Math.exp(-(((idx[i] - k) / 6) ** 2) / 2); a += g * res[i]; w += g; } drift.push(w > 0.02 ? a / w : drift[k - 1] ?? 0); }
  return { bpm: 60 / T, offset: off, drift, taps: n, error: Math.max(rms, 0.012) / spread, last: kept[n - 1], first: t[0] };
}

/** How far the chart may have slipped by the end of the song, in seconds. */
export const slipAtEnd = (fit, duration) => fit.error * (Math.max(duration - fit.last, fit.first) * fit.bpm) / 60;

/** Line a file's beats up with tapped beats: the smallest shift (file time -> video time). */
export function alignShift(taps, grid, duration, bpb = 4) {
  const beats = beatGrid({ ...grid, duration: Math.max(duration, ...taps) + 5, bpb }), T = 60 / grid.bpm; let c = 0, s = 0;
  for (const t of taps) { const near = beats.reduce((m, b) => (Math.abs(b - t) < Math.abs(m - t) ? b : m), beats[0]), a = ((t - near) / T) * 2 * Math.PI; c += Math.cos(a); s += Math.sin(a); }
  return (Math.atan2(s, c) / (2 * Math.PI)) * T;
}

/* ---- composing notes on a beat ---- */
// One character per 16th. Each feel has verse bars, chorus bars and fills.
const FEELS = {
  calm: { a: ['x.......x.......', 'x...x...x.......', 'x.......x...x...'], b: ['x...x...x...x...', 'x...x...x.x.x...', 'x..x..x.x...x...'], f: ['x...x...x.x.x.x.'] },
  steady: { a: ['x...x...x.x.x...', 'x..x..x.x...x...', 'x...x.x.x...x...', 'x.x.x...x...x...'], b: ['x.x.x.x.x.x.x...', 'x.x.x..x..x.x.x.', 'x..x..x.x.x.x.x.', 'x...x.xxx...x.x.'], f: ['x.x.x.x.xxx.x.x.', 'x..x..x.xxx.xxx.'] },
  busy: { a: ['x.x.x.x.x.x.x.x.', 'x..x..x.x.xxx.x.', 'x.xxx.x.x.x.x...'], b: ['x.xxx.xxx.x.x.x.', 'xxx.xxx.x.x.x.x.', 'x.x.xxxxx.x.xxx.', 'xxxxx.x.xxx.x.x.'], f: ['x.x.x.x.xxxxxxxx', 'xxx.xxx.xxxxxxxx'] },
};
const SCALE = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24]; // minor pentatonic: only the contour is charted
const FORM = 'AABBAABBCABB';

function rng(text) { let a = 2166136261; for (const c of String(text)) a = Math.imul(a ^ c.charCodeAt(0), 16777619); return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/**
 * Compose notes on a beat grid, in the same shape the audio analyser returns, so the usual
 * chart builder can turn them into all four difficulties.
 * Phrases repeat like a song does (verse, verse, chorus, chorus...), so they can be learned.
 */
export function composeOnsets({ grid, duration, bpb = 4, feel = 'steady', seed = 'x', from = 0, to = duration }) {
  const beats = beatGrid({ ...grid, duration, bpb }), R = rng(seed), F = FEELS[feel] || FEELS.steady, steps = bpb * 4, pick = (list) => list[Math.floor(R() * list.length)];
  const phrase = (pool, home) => { // four bars: two rhythms, a repeat, and a fill or a landing
    const r1 = pick(pool), r2 = pick(pool), bars = [r1, r2, r1, R() < 0.5 ? pick(F.f) : 'x...x...x.......']; let p = home; const motif = new Map();
    return bars.map((bar, b) => [...Array(steps)].map((_, q) => {
      if (bar[q % 16] !== 'x') return null;
      const key = `${b % 2}|${q}|${bar}`; // the same bar comes back with the same tune
      if (b === 2 && motif.has(key)) return (p = motif.get(key));
      p = q === 0 && b === 0 ? home : Math.max(0, Math.min(SCALE.length - 1, p + (R() < 0.16 ? 0 : (R() < (p > home + 2 ? 0.3 : p < home - 2 ? 0.7 : 0.5) ? 1 : -1) * (R() < 0.78 ? 1 : 2))));
      if (b === 3 && q === 8 && bar[9] === '.' && bar[12] === '.') p = home; motif.set(key, p); return p;
    }));
  };
  const parts = { A: [phrase(F.a, 4), phrase(F.a, 5)], B: [phrase(F.b, 6), phrase(F.b, 5)], C: [phrase(F.a, 2), phrase(F.b, 7)] };
  const out = []; let first = beats.findIndex((b) => b >= from - 0.05); if (first < 0) return out; first = Math.ceil(first / bpb) * bpb;
  for (let bar = 0; first + (bar + 1) * bpb < beats.length; bar++) {
    const part = parts[FORM[Math.floor(bar / 8) % FORM.length]][Math.floor(bar / 4) % 2][bar % 4];
    part.forEach((p, q) => {
      if (p === null) return; const i = first + bar * bpb + (q >> 2), t = beats[i] + ((beats[i + 1] - beats[i]) * (q % 4)) / 4;
      if (t < Math.max(0.5, from - 0.05) || t > to - 1.5) return;
      out.push({ t, pitch: 57 + SCALE[p], low: 0, strength: q === 0 ? 1 : q % 4 === 0 ? 0.75 : q % 2 === 0 ? 0.55 : 0.5, len: 0 });
    });
  }
  out.forEach((o, i) => { const gap = (out[i + 1]?.t ?? o.t + 2) - o.t; o.len = Math.min(gap, 4 * (60 / grid.bpm)); });
  return out;
}
