// Autoplay. The bot presses the same virtual frets and strum bar a person would,
// through the same input path, so a 100% run exercises the real judging code.
import { lanesOf } from './chart.js';

export class Bot {
  constructor(notes, mode) {
    this.ev = [];
    let held = [];
    notes.forEach((n, i) => {
      const lanes = lanesOf(n.m), next = notes[i + 1];
      if (mode === 'tap') {
        for (const l of held) this.#add(n.t, 'up', l);
        for (const l of lanes) this.#add(n.t, 'down', l);
        held = lanes;
      } else {
        for (const l of held) if (!lanes.includes(l)) this.#add(n.t, 'up', l);
        for (const l of lanes) if (!held.includes(l)) this.#add(n.t, 'down', l);
        if (!n.h || i === 0) this.#add(n.t, 'strum');
        held = lanes;
      }
      const end = n.t + Math.max(n.d, 0.05) + 0.01;
      if (!next || next.t > end + 0.05) { for (const l of held) this.#add(end, 'up', l); held = []; }
    });
    this.i = 0;
  }
  #add(t, type, lane) { this.ev.push({ t, type, lane }); }
  /** Emit every action due by song time t. */
  advance(t, send) { while (this.i < this.ev.length && this.ev[this.i].t <= t) send(this.ev[this.i++]); }
  seek(t) { this.i = this.ev.findIndex((e) => e.t >= t); if (this.i < 0) this.i = this.ev.length; }
}
