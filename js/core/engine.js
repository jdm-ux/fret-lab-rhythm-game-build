// Judging, scoring, combo, rock meter and star power. Pure logic: no audio, no DOM.
// Every input carries its own song time, so accuracy never depends on the frame rate.
import { popcount } from './chart.js';

// Seconds either side of the note. Easy is deliberately generous.
export const WINDOWS = {
  easy:   { perfect: 0.055, great: 0.1,  good: 0.15 },
  medium: { perfect: 0.045, great: 0.085, good: 0.125 },
  hard:   { perfect: 0.04,  great: 0.075, good: 0.11 },
  expert: { perfect: 0.035, great: 0.07, good: 0.1 },
};
const VALUE = { perfect: 1, great: 0.8, good: 0.5 };
const METER = { // rock meter change per [hit, miss]
  easy: [0.02, -0.012], medium: [0.014, -0.022], hard: [0.011, -0.027], expert: [0.009, -0.03],
};
const BASE = 50, SUSTAIN_PER_BEAT = 25, SP_FULL_SECONDS = 16, SP_PER_PHRASE = 0.25;
const AUTO_SECONDS = 8; // automatic star power: how long it lasts, and the clean streak that sets it off
const AUTO_STREAK = { easy: 15, medium: 20, hard: 30, expert: 40 };
const STRUM_LENIENCY = 0.075; // strum may come this long before the fret lands
const STAR_CUTS = [0.1, 0.25, 0.42, 0.6, 0.78];

export class Engine {
  /**
   * @param o.notes chart notes {t,d,m,h,sp}
   * @param o.mode 'strum' | 'tap'
   * @param o.beatLen t => seconds per beat
   * @param o.rate practice speed; windows stay the same in real time
   * @param o.from first song time that counts (section practice)
   * @param o.to   last song time that counts
   */
  constructor({ notes, diff, mode = 'strum', noFail = false, beatLen = () => 0.5, rate = 1, from = -Infinity, to = Infinity, autoStar = false, on = () => {} }) {
    this.notes = notes.filter((n) => n.t >= from - 1e-3 && n.t < to - 1e-3).map((n) => ({ ...n, state: 0, got: 0, dt: 0, held: 0 }));
    this.mode = mode; this.beatLen = beatLen; this.on = on; this.rate = rate; this.wantStar = autoStar;
    this.canFail = !noFail && diff !== 'easy';
    this.setDiff(diff);
    this.i0 = 0; this.t = -Infinity;
    this.held = 0; this.lastFret = -9; this.lastHit = -9; this.pending = null; this.absorb = null;
    this.sustains = [];
    this.score = 0; this.streak = 0; this.maxStreak = 0;
    this.counts = { perfect: 0, great: 0, good: 0, miss: 0 };
    this.rock = 0.6; this.sp = 0; this.spOn = false; this.whammy = 0;
    this.failed = false; this.deltas = [];
    this.swaps = 0; this.#tally();
  }

  /** Timing windows and streak goals for a level. */
  setDiff(diff) {
    this.diff = diff; this.forgiving = diff === 'easy'; // stray strums and presses cost nothing
    const w = WINDOWS[diff], rate = this.rate; this.win = { perfect: w.perfect * rate, great: w.great * rate, good: w.good * rate };
    this.autoStar = this.wantStar ? Math.max(8, Math.min(AUTO_STREAK[diff], Math.round(this.notes.length * 0.3))) : 0;
  }
  /** Adaptive difficulty: replace every note from song time `at` on. */
  swapFrom(at, fresh) {
    const keep = this.notes.filter((n) => n.t < at - 1e-3 || n.state), prev = keep.at(-1), id = 1000 * ++this.swaps;
    const add = fresh.filter((n) => !prev || n.t > prev.t + 0.12).map((n, i) => ({ ...n, h: i ? n.h : 0, sp: n.sp >= 0 ? n.sp + id : -1, state: 0, got: 0, dt: 0, held: 0 }));
    if (prev && add[0] && prev.t + prev.d > add[0].t - 0.1) { prev.d = Math.max(0, add[0].t - 0.1 - prev.t); for (const s of this.sustains) if (s.n === prev) s.end = prev.t + prev.d; }
    this.notes = [...keep, ...add]; this.i0 = this.notes.findIndex((n) => !n.state); if (this.i0 < 0) this.i0 = this.notes.length;
    this.#tally();
  }
  #tally() {
    this.phrase = new Map();
    for (const n of this.notes) if (n.sp >= 0) { const p = this.phrase.get(n.sp) || { left: 0, ok: true }; if (!n.state) p.left++; else if (n.state === 2) p.ok = false; this.phrase.set(n.sp, p); }
    this.maxScore = this.#maxScore();
  }

  get mult() { return Math.min(4, 1 + Math.floor(this.streak / 10)); }
  get totalMult() { return this.mult * (this.spOn ? 2 : 1); }
  get total() { return this.notes.length; }
  get hits() { return this.counts.perfect + this.counts.great + this.counts.good; }
  get accuracy() { return this.total ? this.hits / this.total : 0; }
  get stars() { const r = this.maxScore ? this.score / this.maxScore : 0; return STAR_CUTS.filter((c) => r >= c).length; }
  get done() { return this.i0 >= this.notes.length && !this.sustains.length; }
  get nextNote() { return this.notes[this.i0]; }

  #sustainValue(n) { return (n.d / this.beatLen(n.t)) * SUSTAIN_PER_BEAT * popcount(n.m); }
  #maxScore() {
    let s = 0;
    this.notes.forEach((n, i) => { s += (BASE * popcount(n.m) + this.#sustainValue(n)) * Math.min(4, 1 + Math.floor((i + 1) / 10)); });
    return s;
  }

  /** Move time forward: expire notes, pay out sustains, drain star power. */
  update(t) {
    if (!(t > this.t)) return;
    const prev = this.t; this.t = t;
    if (this.spOn && prev > -1e8) {
      this.sp -= (t - prev) / this.rate / (this.autoStar ? AUTO_SECONDS : SP_FULL_SECONDS);
      if (this.sp <= 0) { this.sp = 0; this.spOn = false; this.on('spEnd', {}); }
    }
    for (const s of [...this.sustains]) {
      const to = Math.min(t, s.end);
      if (to > s.last) {
        const beats = (to - s.last) / this.beatLen(s.n.t);
        this.score += beats * SUSTAIN_PER_BEAT * popcount(s.n.m) * this.totalMult;
        if (this.whammy > 0.15 && s.n.sp >= 0 && !this.autoStar) this.#gainSp(beats * 0.02);
        s.last = to; s.n.held = to;
      }
      if (t >= s.end) { this.#endSustain(s); this.on('sustainEnd', { note: s.n }); }
    }
    // a hammer-on fretted early lands as soon as the note is close
    const n = this.nextNote;
    if (this.mode === 'strum' && n?.h && !n.state && t >= n.t - this.win.great && t <= n.t + this.win.good
      && this.lastFret > this.lastHit && this.lastFret < n.t - this.win.good && this.#chained() && this.#fretsMatch(n)) this.#hit(this.i0, Math.max(n.t - this.win.great, prev), true);
    if (this.pending !== null && t > this.pending + STRUM_LENIENCY * this.rate) { this.pending = null; this.#overstrum(); }
    // Small grace so an input stamped just before the deadline but delivered a frame later still counts.
    while (this.i0 < this.notes.length) {
      const x = this.notes[this.i0];
      if (x.state) { this.i0++; continue; }
      if (t <= x.t + this.win.good + 0.025 * this.rate) break;
      this.#miss(this.i0);
    }
  }

  /* ---- inputs ---- */
  fret(lane, down, t) {
    this.update(t);
    const bit = 1 << lane, was = this.held;
    this.held = down ? was | bit : was & ~bit;
    if (this.held === was) return;
    this.lastFret = t;
    for (const s of [...this.sustains]) {
      if ((this.held & s.n.m) === s.n.m) continue;
      this.#endSustain(s);
      const nearEnd = s.end - t < 0.12 * this.rate;
      this.on(nearEnd ? 'sustainEnd' : 'sustainDrop', { note: s.n });
    }
    if (this.mode === 'tap') { if (down) this.#tap(lane, t); return; }
    if (this.pending !== null) {
      const i = this.#find(this.pending);
      if (i >= 0) { const p = this.pending; this.pending = null; this.#hit(i, p, false); return; }
    }
    const n = this.nextNote;
    if (n?.h && Math.abs(t - n.t) <= this.win.good && this.#chained() && this.#fretsMatch(n)) this.#hit(this.i0, t, true);
  }

  strum(t) {
    if (this.mode === 'tap') return;
    this.update(t);
    const i = this.#find(t);
    const a = this.absorb; // strumming a hammer-on that already sounded is fine, once
    if (a && Math.abs(t - a.t) <= this.win.good && (i < 0 || Math.abs(t - a.t) < Math.abs(t - this.notes[i].t))) { this.absorb = null; return; }
    if (i >= 0) { this.pending = null; this.#hit(i, t, false); return; }
    if (this.pending !== null) this.#overstrum();
    this.pending = t;
  }

  /** Drum mode: a stroke has no key to hold, so it skips the fret bookkeeping. */
  tapAt(lane, t) { this.update(t); this.#tap(lane, t); }
  onStray() { return false; }
  near(t, win) { const i = this.#closest(t, () => true); return i >= 0 && Math.abs(this.notes[i].t - t) <= win ? i : -1; }
  missAt(i) { this.#miss(i); }

  activateStar(t) {
    this.update(t);
    if (this.autoStar || this.spOn || this.sp < 0.5 - 1e-6) return false;
    this.spOn = true; this.on('spStart', {});
    return true;
  }

  releaseAll(t) { for (let l = 0; l < 5; l++) if (this.held & (1 << l)) this.fret(l, false, t); }

  /** After a pause: keep held sustains alive, the player gets the run-up to find the frets again. */
  rewindTo(t) { this.t = t; this.pending = null; }

  /* ---- internals ---- */
  #chained() { return this.i0 === 0 ? false : this.notes[this.i0 - 1].state === 1 && this.streak > 0; }
  #fretsMatch(n) {
    if (popcount(n.m) > 1) return this.held === n.m;
    return this.held !== 0 && 31 - Math.clz32(this.held) === 31 - Math.clz32(n.m); // lower frets may stay down
  }
  #closest(t, ok) {
    let best = -1;
    for (let i = this.i0; i < this.notes.length; i++) {
      const n = this.notes[i], dt = n.t - t;
      if (dt > this.win.good) break;
      if (n.state || dt < -this.win.good || !ok(n)) continue;
      // earliest match wins unless the next one is clearly what the player meant
      if (best < 0 || Math.abs(dt) < Math.abs(this.notes[best].t - t) * 0.5) best = i;
    }
    return best;
  }
  #find(t) { return this.#closest(t, (n) => this.#fretsMatch(n)); }

  #tap(lane, t) {
    const bit = 1 << lane;
    const i = this.#closest(t, (n) => (n.m & bit) && !(n.got & bit));
    if (i < 0 && this.onStray(lane, t)) return;
    if (i < 0) { if (!this.forgiving) this.#overstrum(); else this.on('stray', {}); return; }
    const n = this.notes[i];
    n.got |= bit; n.dt += t - n.t;
    if (n.got === n.m) this.#hit(i, n.t + n.dt / popcount(n.m), false);
  }

  #hit(i, t, viaHopo) {
    if (this.mode === 'strum') for (let k = this.i0; k < i; k++) if (!this.notes[k].state) this.#miss(k);
    const n = this.notes[i], dt = t - n.t, a = Math.abs(dt);
    const grade = a <= this.win.perfect ? 'perfect' : a <= this.win.great ? 'great' : 'good';
    n.state = 1; n.grade = grade;
    this.deltas.push(dt / this.rate);
    this.counts[grade]++;
    this.streak++; this.maxStreak = Math.max(this.maxStreak, this.streak);
    this.score += BASE * popcount(n.m) * VALUE[grade] * this.totalMult;
    this.rock = Math.min(1, this.rock + METER[this.diff][0] * (this.spOn ? 2 : 1));
    this.lastHit = t; this.justHit = n;
    this.absorb = viaHopo ? n : null;
    if (this.mode === 'strum') for (const s of [...this.sustains]) this.#endSustain(s);
    if (n.d > 0) { const s = { n, last: n.t, end: n.t + n.d }; this.sustains.push(s); n.held = n.t; n.holding = true; }
    this.#phraseNote(n, true);
    if (this.autoStar && !this.spOn) { // star notes fill it twice as fast; a full gauge starts by itself
      this.sp += (n.sp >= 0 ? 2 : 1) / this.autoStar;
      if (this.sp >= 1 - 1e-6) { this.sp = 1; this.spOn = true; this.on('spStart', {}); }
    }
    while (this.notes[this.i0]?.state) this.i0++;
    this.on('hit', { note: n, grade, dt: dt / this.rate, hopo: viaHopo });
    // tap mode: a quick tap that already ended should not keep its sustain
    if (n.d > 0 && (this.held & n.m) !== n.m) { const s = this.sustains.find((x) => x.n === n); if (s) { this.#endSustain(s); this.on('sustainDrop', { note: n }); } }
  }

  #miss(i) {
    const n = this.notes[i];
    n.state = 2; this.counts.miss++;
    this.#phraseNote(n, false);
    while (this.notes[this.i0]?.state) this.i0++;
    this.#break(METER[this.diff][1]);
    this.on('miss', { note: n });
  }

  #overstrum() { if (this.forgiving || this.t < (this.notes[0]?.t ?? 0) - this.win.good * 2) /* warming up before the first note is free */ { this.on('stray', {}); return; } this.#break(METER[this.diff][1] * 0.5); this.on('overstrum', {}); }

  #break(dRock) {
    const lost = this.streak; this.streak = 0;
    if (this.autoStar && !this.spOn) this.sp = this.forgiving ? this.sp / 2 : 0; // once it is on, a miss doesn't end it
    this.rock = Math.max(0, this.rock + dRock);
    if (lost >= 10) this.on('comboBreak', { lost });
    if (this.rock <= 0 && this.canFail && !this.failed) { this.failed = true; this.on('fail', {}); }
  }

  #phraseNote(n, ok) {
    const p = this.phrase.get(n.sp);
    if (!p) return;
    p.left--; p.ok &&= ok;
    if (p.left === 0 && p.ok) { if (!this.autoStar) this.#gainSp(SP_PER_PHRASE); this.on('phrase', {}); }
  }
  #gainSp(x) { const was = this.sp; this.sp = Math.min(1, this.sp + x); if (was < 0.5 && this.sp >= 0.5) this.on('spReady', {}); }
  #endSustain(s) { s.n.holding = false; this.sustains.splice(this.sustains.indexOf(s), 1); }

  summary() {
    return {
      score: Math.round(this.score), stars: this.stars, accuracy: this.accuracy, maxStreak: this.maxStreak,
      counts: { ...this.counts }, total: this.total, fullCombo: this.total > 0 && this.maxStreak === this.total,
      meanDelta: this.deltas.length ? this.deltas.reduce((a, b) => a + b, 0) / this.deltas.length : 0,
    };
  }
}
