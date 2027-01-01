// Compiles a song definition into timed events for the band and melody notes for the chart.
// One source of truth: the lead events that are played ARE the notes that get charted.
import { parseLead, parseChords } from '../core/notation.js';
import { TempoMap } from '../core/tempo.js';
import { buildCharts, phrasesFromBeats } from '../core/chart.js';
import { SONG_DATA as FIRST } from './data.js';
import { MORE_SONGS } from './more.js';

// The setlist runs from easiest to hardest and is numbered in that order.
const SONG_DATA = [...FIRST, ...MORE_SONGS].sort((a, b) => a.level - b.level).map((s, i) => ({ ...s, no: i + 1 }));

export const LEAD_IN = 3; // seconds of count-in before the first note, added as negative time

// One character per 16th note; patterns are cut to the bar length.
const GROOVES = {
  rock:  { k: 'x.....x.x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
  drive: { k: 'x...x...x.x.x...', s: '....x.......x...', r: 'x.x.x.x.x.x.x.x.' },
  half:  { k: 'x.....x.........', s: '........x.......', h: 'x...x...x...x...' },
  punk:  { k: 'x...x...x...x...', s: '..x...x...x...x.', r: 'x...x...x...x...' },
  sneak: { k: 'x.......x.......', p: '....x.......x...', h: '..x...x...x...x.' },
  toms:  { k: 'x...x...x...x...', t: 'x..x..x.x..x..x.' },
  storm: { k: 'x.x.x.x.x.x.x.x.', t: 'x...x...x...x...', c: 'x...............' },
};
const GROOVES3 = {
  rock:  { k: 'x.....x.x...', s: '....x...x...', h: 'x.x.x.x.x.x.' },
  drive: { k: 'x...x...x.x.', s: '....x...x...', r: 'x.x.x.x.x.x.' },
  punk:  { k: 'x...x...x...', s: '..x...x...x.', r: 'x...x...x...' },
  sneak: { k: 'x...........', p: '....x...x...', h: '..x...x...x.' },
  half:  { k: 'x...........', s: '........x...', h: 'x...x...x...' },
};
const GROOVES2 = { half: { k: 'x.....x.', s: '....x...', h: 'x.x.x.x.' } };

const near = (pc, center) => { let m = pc; while (m < center - 6) m += 12; while (m > center + 5) m -= 12; return m; };

export function compileSong(def) {
  const bpb = def.bpb;
  const parts = def.sections.map((s) => {
    const lead = parseLead(s.lead, bpb, `${def.id}/${s.name}`);
    const ch = parseChords(s.chords, bpb);
    if (ch.bars * bpb !== lead.beats) throw new Error(`${def.id}/${s.name}: ${ch.bars} chord bars for ${lead.beats / bpb} melody bars`);
    return { s, lead, chords: ch.chords, beats: lead.beats, bpm: s.bpm };
  });
  const tempo = new TempoMap(parts);
  const events = [], notes = [], sections = [];
  let base = 0;

  parts.forEach(({ s, lead, chords, beats }, si) => {
    const T = (b) => tempo.time(base + b);
    const tr = s.tr || 0, ctr = s.ctr || 0;
    const sec = { name: s.name, t0: T(0), t1: T(beats), beat0: base, beats };
    sections.push(sec);
    const loud = !['none', 'sneak'].includes(s.drums);
    const chordAt = (b) => { let c = null; for (const x of chords) if (x.beat <= b + 1e-6 && b < x.beat + x.dur - 1e-6) c = x.chord; return c; };
    const ev = (b, d, o) => { const t = T(b); events.push({ t, d: T(b + d) - t, ...o }); };

    /* lead guitar + chart notes */
    lead.notes.forEach((n, i) => {
      const pitches = n.pitches.map((p) => p + tr);
      if (n.accent || (s.harm && n.dur >= 1 && pitches.length === 1)) {
        // accents and harmonised sections: add the nearest chord tone 3-9 semitones below
        // (the extra note is both heard and charted)
        const c = chordAt(n.beat);
        for (let d = 3; c && d <= 9; d++) if (c.ivs.some((iv) => (c.root + ctr + iv) % 12 === (pitches[0] - d) % 12)) { pitches.push(pitches[0] - d); break; }
        if (pitches.length === 1) pitches.push(pitches[0] - 12);
      }
      const t = T(n.beat), dur = T(n.beat + n.dur) - t, prev = lead.notes[i - 1];
      const slur = prev && n.beat - prev.beat - prev.dur < 1e-6 && dur < 0.2 && prev.pitches[0] !== n.pitches[0];
      events.push({ t, d: dur, i: 'lead', p: pitches, v: n.accent ? 1 : slur ? 0.72 : 0.88, slur });
      notes.push({ t, dur, beat: base + n.beat, durBeats: n.dur, pitches: n.accent ? [pitches[0]] : pitches, accent: n.accent, section: si });
      if (s.drums === 'hits' && (n.accent || n.dur >= 1)) { ev(n.beat, 1, { i: 'drum', k: 'k', v: 1 }); ev(n.beat, 1, { i: 'drum', k: 'c', v: 0.8 }); }
    });

    /* chords: rhythm guitar, bass, organ */
    const steps = (x, grid, fn) => { const n = Math.round(x.dur / grid); for (let k = 0; k < n; k++) fn(x.beat + k * grid, k); };
    for (const x of chords) {
      const c = x.chord, root = (c.root + ctr) % 12;
      const g = near(root, 45), b = near(root, 33);
      const fifth = c.ivs.find((v) => v >= 6 && v <= 8) ?? 7;
      const power = [g, g + fifth, g + 12];
      const G = (bt, d, mute, v) => ev(bt, d, { i: 'gtr', p: mute ? power.slice(0, 2) : power, mute, v });
      switch (s.gtr) {
        case 'open': G(x.beat, x.dur, false, 0.8); break;
        case 'chug4': steps(x, 1, (bt) => G(bt, 0.5, true, 0.8)); break;
        case 'chug8': steps(x, 0.5, (bt, k) => G(bt, k ? 0.45 : 0.5, k > 0, k ? 0.72 : 0.85)); break;
        case 'open8': steps(x, 0.5, (bt, k) => G(bt, 0.48, false, k % 2 ? 0.6 : 0.8)); break;
        case 'gallop': steps(x, 1, (bt) => { G(bt, 0.5, false, 0.8); G(bt + 0.5, 0.25, true, 0.65); G(bt + 0.75, 0.25, true, 0.65); }); break;
        case 'stab': steps(x, 1, (bt) => G(bt, 0.4, false, 0.75)); break;
        case 'pedal': if (x.beat % (bpb * 1) === 0) G(x.beat, x.dur, false, 0.55); break;
      }
      const B = (bt, d, p = b, v = 0.85) => ev(bt, d, { i: 'bass', p, v });
      switch (s.bass) {
        case 'hold': case 'pedal': B(x.beat, x.dur); break;
        case 'root4': steps(x, 1, (bt) => B(bt, 0.9)); break;
        case 'root8': steps(x, 0.5, (bt, k) => B(bt, 0.46, b, k % 2 ? 0.7 : 0.9)); break;
        case 'octave': steps(x, 0.5, (bt, k) => B(bt, 0.4, k % 2 ? b + 12 : b)); break;
        case 'gallop': steps(x, 1, (bt) => { B(bt, 0.5); B(bt + 0.5, 0.25, b, 0.7); B(bt + 0.75, 0.25, b, 0.7); }); break;
      }
      const oct = c.ivs.map((iv) => near((root + iv) % 12, 64));
      const O = (bt, d, p, v) => ev(bt, d, { i: 'org', p, v });
      switch (s.org) {
        case 'hold': case 'double': O(x.beat, x.dur, [near(root, 50), ...oct], loud ? 0.5 : 0.62); break;
        case 'stab': steps(x, 1, (bt) => O(bt + (loud ? 0.5 : 0), 0.3, oct, 0.6)); break;
        case 'arp': { const up = [...oct].sort((p, q) => p - q); up.push(up[0] + 12); steps(x, 0.5, (bt, k) => O(bt, 0.5, [up[[0, 1, 2, 3, 2, 1][k % 6] % up.length]], 0.55)); O(x.beat, x.dur, [near(root, 50)], 0.4); break; }
      }
    }
    for (const n of lead.notes) {
      const c = chordAt(n.beat); if (!c) continue;
      const root = (c.root + ctr) % 12;
      if (s.gtr === 'follow' && (n.accent || n.dur >= 0.5)) { const g = near(root, 45); ev(n.beat, n.dur, { i: 'gtr', p: [g, g + 7, g + 12], mute: false, v: 0.85 }); }
      if (s.bass === 'follow') ev(n.beat, n.dur * 0.95, { i: 'bass', p: near(root, 33), v: 0.9 });
      if (s.org === 'double') ev(n.beat, n.dur * 0.97, { i: 'org', p: n.pitches.map((p) => p + tr - 12), v: 0.5 });
    }

    /* drums */
    const bars = beats / bpb;
    const G = (bpb === 3 && GROOVES3[s.drums]) || (bpb === 2 && GROOVES2[s.drums]) || GROOVES[s.drums];
    for (let bar = 0; G && bar < bars; bar++) {
      const b0 = bar * bpb, empty = !chordAt(b0);
      const fill = loud && bar === bars - 1 && bars >= 4;
      for (const [k, pat] of Object.entries(G)) {
        for (let q = 0; q < bpb * 4; q++) {
          if (pat[q % pat.length] !== 'x' || empty) continue;
          if (fill && q >= bpb * 4 - 4 && k !== 'k') continue;
          ev(b0 + q / 4, 0.25, { i: 'drum', k: k === 't' ? ['t1', 't2', 't3'][(q >> 1) % 3] : k, v: q % 4 ? 0.7 : 0.9 });
        }
      }
      if (fill) ['s', 's', 't1', 't3'].forEach((k, q) => ev(b0 + bpb - 1 + q / 4, 0.25, { i: 'drum', k, v: 0.75 + q * 0.06 }));
      if (loud && (bar === 0 || (bar % 4 === 0 && bars > 8))) ev(b0, 1, { i: 'drum', k: 'c', v: 0.75 });
    }
    base += beats;
  });

  events.sort((a, b) => a.t - b.t);
  notes.sort((a, b) => a.t - b.t);
  const beats = tempo.beatTimes();
  // sticks count-in, in negative time
  const bl = beats[1] - beats[0], count = Math.min(4, Math.floor((LEAD_IN - 0.3) / bl));
  for (let k = count; k >= 1; k--) events.unshift({ t: -k * bl, d: 0.1, i: 'drum', k: 'p', v: 1 });
  events.sort((a, b) => a.t - b.t);
  const charts = buildCharts(notes, { bpb, phrases: phrasesFromBeats(beats, bpb), gaps: def.gaps });
  return { id: def.id, title: def.title, by: def.by, kind: 'synth', bpb, events, notes, sections, beats, charts, duration: tempo.end, end: tempo.end + 1.6 };
}

const cache = new Map();
export const SETLIST = SONG_DATA;
export function getSong(id) {
  if (!cache.has(id)) cache.set(id, compileSong(SONG_DATA.find((s) => s.id === id)));
  return cache.get(id);
}
