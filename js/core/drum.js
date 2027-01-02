// Drum mode. Two kinds of hit, center and rim, on one scrolling lane. Charts are made from
// the song's own notes, so every song works: the setlist, audio files and YouTube charts.
import { Engine } from './engine.js';
import { popcount, lanesOf } from './chart.js';
import { beatAt } from './tempo.js';

export const CENTER = 0, RIM = 1;
const BOTH_HANDS = 0.09; // seconds between the two hands of a big hit
const BIG_BONUS = 50, ROLL_HIT = 15;

/** @returns {{notes: object[], rolls: {t:number, end:number}[]}} */
export function drumChart(song, diff) {
  const src = song.charts[diff], { beats, bpb } = song, notes = [], rolls = [];
  const height = (n) => { const l = lanesOf(n.m); return l.reduce((a, b) => a + b, 0) / l.length; };
  const starts = new Set(song.sections.map((s) => src.findIndex((n) => n.t >= s.t0 - 0.01)));
  let bar = -1, run = 0, lastBig = -9, lastRoll = -9;
  src.forEach((n, i) => {
    const b = beatAt(beats, n.t), q = Math.round(b * 4) / 4, prev = src[i - 1], was = notes[i - 1], next = src[i + 1];
    const thisBar = Math.floor((q + 1e-6) / bpb), gap = prev ? n.t - prev.t : 9, after = next ? next.t - n.t : 9, onBeat = Math.abs(q - Math.round(q)) < 0.01;
    // The tune decides: a new bar starts in the center, rising notes move to the rim, falling ones come back.
    let k = CENTER;
    if (was && thisBar === bar) { const d = height(n) - height(prev); k = d > 0 ? RIM : d < 0 ? CENTER : was.m - 1; if (diff !== 'expert' && gap < 0.2 && !onBeat) k = was.m - 1; }
    bar = thisBar;
    if (was && k === was.m - 1) { run++; if (run >= 6 && onBeat) { k = 1 - k; run = 0; } } else run = 0;
    // big hits: accents (chords), the start of a section or a four-bar line, and the last note, never in a hurry
    const room = diff === 'easy' || diff === 'medium' ? 0.3 : 0.19, big = !next || (gap > room && after > room && onBeat && n.t - lastBig > 1.5 && (starts.has(i) || q % (bpb * 4) === 0 || (diff !== 'easy' && popcount(n.m) > 1))); if (big) lastBig = n.t;
    notes.push({ t: n.t, d: 0, m: k + 1, h: 0, sp: n.sp, big });
    // a long note rings on as a drum roll
    const beat = beats[Math.min(beats.length - 1, Math.floor(b) + 1)] - beats[Math.max(0, Math.min(beats.length - 2, Math.floor(b)))] || 0.5, t = n.t + Math.max(beat / 2, 0.25), end = Math.min(n.t + n.d, (next?.t ?? 1e9) - Math.max(beat / 2, 0.3));
    if (end - t >= 0.55 && n.t - lastRoll > 6) { rolls.push({ t, end, hits: 0 }); lastRoll = n.t; }
  });
  return { notes, rolls };
}

export class DrumEngine extends Engine {
  constructor({ song, from = -Infinity, to = Infinity, ...o }) {
    const c = drumChart(song, o.diff); super({ ...o, from, to, notes: c.notes, mode: 'tap' });
    this.rolls = c.rolls.filter((r) => r.t >= from - 1e-3 && r.t < to); this.rollHits = 0; this.bigHits = 0; this.big = null;
  }
  swapFrom(at, fresh, rolls = []) { super.swapFrom(at, fresh); this.rolls = [...this.rolls.filter((r) => r.t < at).map((r) => { r.end = Math.min(r.end, at - 0.3); return r; }).filter((r) => r.end - r.t > 0.2), ...rolls.filter((r) => r.t >= at).map((r) => ({ ...r, hits: 0 }))]; }
  get roll() { return this.rolls.find((r) => this.t >= r.t && this.t <= r.end); }

  /** One stroke: kind is CENTER or RIM, hand 0 or 1. */
  drum(kind, hand, t) {
    this.update(t); const b = this.big;
    if (b && hand !== b.hand && kind === b.kind && t - b.t <= BOTH_HANDS * this.rate) { this.big = null; this.bigHits++; this.score += BIG_BONUS * this.totalMult; this.on('bigHit', { note: b.n }); return; }
    const before = this.hits; this.tapAt(kind, t); this.big = null;
    const n = this.justHit; if (this.hits > before && n?.big) this.big = { n, kind, hand, t };
  }
  /** Nothing to hit: free inside a roll, a miss if the other kind was due, otherwise harmless. */
  onStray(kind, t) {
    const i = this.forgiving ? -1 : this.near(t, this.win.good);
    if (i >= 0) { this.missAt(i); return true; }
    const r = this.rolls.find((x) => t >= x.t - 0.06 && t <= x.end + 0.06);
    if (r) { r.hits++; this.rollHits++; this.score += ROLL_HIT * this.totalMult; this.on('roll', { n: r.hits, kind }); } else this.on('stray', {});
    return true;
  }
  summary() { return { ...super.summary(), rollHits: this.rolls.length ? this.rollHits : null, bigHits: this.bigHits, bigs: this.notes.filter((n) => n.big).length }; }
}

/** Autoplay for drums: alternating hands, both for big hits, steady rolls. */
export class DrumBot {
  constructor(engine, beatLen) {
    let hand = 1; this.i = 0; this.ev = [];
    const hit = (t, kind, h = (hand = 1 - hand)) => this.ev.push({ t, a: { type: 'drum', kind, hand: h } });
    for (const n of engine.notes) { hit(n.t, n.m - 1); if (n.big) hit(n.t + 0.004, n.m - 1); }
    for (const r of engine.rolls) for (let t = r.t, s = Math.max(0.09, beatLen(r.t) / 4); t < r.end; t += s) hit(t, CENTER);
    this.ev.sort((a, b) => a.t - b.t);
  }
  advance(t, send) { while (this.i < this.ev.length && this.ev[this.i].t <= t) send(this.ev[this.i++]); }
  seek(t) { this.i = this.ev.findIndex((e) => e.t > t); if (this.i < 0) this.i = this.ev.length; }
}
