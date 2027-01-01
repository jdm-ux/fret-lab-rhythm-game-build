// Maps beats <-> seconds. Segments are { beat, t, bpm0, bpm1, beats }.
// Inside a segment the tempo moves linearly with the beat number (for accelerandos).

export class TempoMap {
  constructor(parts, startT = 0) {
    this.segs = [];
    let beat = 0, t = startT;
    for (const p of parts) {
      const [b0, b1] = Array.isArray(p.bpm) ? p.bpm : [p.bpm, p.bpm];
      const s = { beat, t, b0, b1, beats: p.beats };
      this.segs.push(s);
      beat += p.beats;
      t += this.#dt(s, p.beats);
    }
    this.beats = beat;
    this.end = t;
  }
  // integral of 60/bpm over x beats
  #dt(s, x) {
    if (s.b0 === s.b1) return (x * 60) / s.b0;
    const k = (s.b1 - s.b0) / s.beats;
    return (60 / k) * Math.log(1 + (k * x) / s.b0);
  }
  #segB(b) { let i = this.segs.length - 1; while (i > 0 && this.segs[i].beat > b + 1e-9) i--; return this.segs[i]; }
  time(b) { const s = this.#segB(b); return s.t + this.#dt(s, b - s.beat); }
  bpm(b) { const s = this.#segB(b); return s.b0 + ((s.b1 - s.b0) * Math.min(s.beats, Math.max(0, b - s.beat))) / s.beats; }
  beatTimes() { const a = []; for (let b = 0; b <= this.beats; b++) a.push(this.time(b)); return a; }
}

/** Index of last element <= t in a sorted array (or -1). */
export function lastLE(a, t) {
  let lo = 0, hi = a.length;
  while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] <= t) lo = m + 1; else hi = m; }
  return lo - 1;
}

/** Fractional beat number at time t for a list of beat times (extrapolates past the ends). */
export function beatAt(beats, t) {
  if (beats.length < 2) return 0;
  const i = Math.max(0, Math.min(beats.length - 2, lastLE(beats, t)));
  return i + (t - beats[i]) / (beats[i + 1] - beats[i]);
}
export function timeOfBeat(beats, b) {
  const i = Math.max(0, Math.min(beats.length - 2, Math.floor(b)));
  return beats[i] + (b - i) * (beats[i + 1] - beats[i]);
}
