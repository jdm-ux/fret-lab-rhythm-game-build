// Tiny text notation used by the built-in songs.
//
//   "E5:1 F5 G5:.5 A5 | .:1 C5/E5:2 D5!:1 (G4 A4)x3"
//
//   NOTE:beats   the length sticks until the next one is given (1/3 style fractions work)
//   .            rest          |   bar line (lengths are checked against the meter)
//   C5/E5        double stop   !   accent: the arranger adds a chord tone below
//   ( ... )xN    repeat        ~   hold the previous note on, e.g. across a bar line

const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function noteToMidi(s) {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(s);
  if (!m) throw new Error(`Bad note "${s}"`);
  return 12 * (Number(m[3]) + 1) + SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
}

function parseDur(s) {
  const [a, b] = s.split('/');
  const v = b ? Number(a) / Number(b) : Number(a);
  if (!(v > 0)) throw new Error(`Bad length "${s}"`);
  return v;
}

function expand(s) {
  const re = /\(([^()]*)\)x(\d+)/;
  let m;
  while ((m = re.exec(s))) s = s.slice(0, m.index) + ' ' + Array(Number(m[2])).fill(m[1]).join(' ') + ' ' + s.slice(m.index + m[0].length);
  return s;
}

/** @returns {{notes:{beat:number,dur:number,pitches:number[],accent:boolean}[], beats:number}} */
export function parseLead(text, beatsPerBar, where = '') {
  const notes = [];
  let beat = 0, dur = 1, barStart = 0, octave = 4;
  for (const tok of expand(text).replace(/\|/g, ' | ').trim().split(/\s+/)) {
    if (tok === '|') {
      if (Math.abs(beat - barStart - beatsPerBar) > 1e-6) throw new Error(`${where}: bar ending at beat ${beat.toFixed(3)} has ${(beat - barStart).toFixed(3)} beats`);
      barStart = beat = Math.round(beat);
      continue;
    }
    const [head, d] = tok.split(':');
    if (d) dur = parseDur(d);
    if (head === '~') { if (!notes.length) throw new Error(`${where}: nothing to hold`); notes[notes.length - 1].dur += dur; } else if (head[0] !== '.') {
      const accent = head.endsWith('!');
      const pitches = head.replace('!', '').split('/').map((p) => {
        if (/\d$/.test(p)) octave = Number(p.slice(-1)); else p += octave;
        return noteToMidi(p);
      }).sort((a, b) => b - a);
      notes.push({ beat, dur, pitches, accent });
    }
    beat += dur;
  }
  if (Math.abs(beat - barStart - beatsPerBar) > 1e-6 && Math.abs(beat - barStart) > 1e-6) throw new Error(`${where}: last bar has ${(beat - barStart).toFixed(3)} beats`);
  return { notes, beats: Math.round(beat) };
}

const QUAL = { '': [0, 4, 7], m: [0, 3, 7], 5: [0, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], dim: [0, 3, 6], aug: [0, 4, 8], sus4: [0, 5, 7] };

export function parseChord(s) {
  const m = /^([A-G][#b]?)(m7|m|5|7|dim|aug|sus4)?$/.exec(s);
  if (!m) throw new Error(`Bad chord "${s}"`);
  return { name: s, root: noteToMidi(m[1] + '4') % 12, ivs: QUAL[m[2] || ''] };
}

/** "Am F | C | %" -> [{beat,dur,chord}] ; "-" = no chord */
export function parseChords(text, beatsPerBar) {
  const out = [];
  let last = null;
  text.split('|').forEach((bar, i) => {
    const toks = bar.trim().split(/\s+/);
    const d = beatsPerBar / toks.length;
    toks.forEach((t, k) => {
      if (t !== '%') last = t === '-' ? null : parseChord(t);
      if (last) out.push({ beat: i * beatsPerBar + k * d, dur: d, chord: last });
    });
  });
  return { chords: out, bars: text.split('|').length };
}
