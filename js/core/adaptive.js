// Adaptive difficulty: play well and the song steps up a level, struggle and it eases back.
// New notes are swapped in at a bar line that is still beyond the end of the highway, so
// nothing you can already see ever changes. Pure logic, like the engine it drives.
import { DIFFS } from './chart.js';
import { beatAt } from './tempo.js';

const UP = { easy: 12, medium: 18, hard: 30 }; // a clean streak this long earns the next level
const LOOK = 12, MISSES = 5; // this many misses in the last LOOK notes: one level down

export class Adaptive {
  /**
   * @param o.song   {beats, bpb, charts}
   * @param o.level  starting level
   * @param o.chart  level => {notes, rolls?}, the same source the engine was built from
   * @param o.ahead  () => seconds of highway in view
   * @param o.to     last song time that counts
   * @param o.on     ('plan' | 'level', {level, up}) => void
   */
  constructor(engine, { song, level, chart, ahead, to = Infinity, on = () => {} }) {
    Object.assign(this, { engine, song, level, chart, ahead, to, on });
    this.levels = DIFFS.filter((d) => song.charts[d]?.length); this.next = null; this.need = { ...UP }; this.seen = 0; this.recent = []; this.run = 0;
    for (const n of engine.notes) n.lv = level;
  }

  /** Call once per frame, after the engine has caught up. Returns true when future notes changed. */
  update(t) {
    const e = this.engine;
    if (this.next && t >= this.next.t - e.win.good) { const { level, up } = this.next; this.level = level; this.next = null; this.recent = []; this.run = 0; e.setDiff(level); this.on('level', { level, up }); }
    while (this.seen < e.notes.length && e.notes[this.seen].state) {
      const n = e.notes[this.seen++], ok = n.state === 1; if (n.lv !== this.level) continue;
      this.run = ok ? this.run + 1 : 0; this.recent.push(ok); if (this.recent.length > LOOK) this.recent.shift();
    }
    if (this.next) return false;
    const i = this.levels.indexOf(this.level), bad = this.recent.filter((ok) => !ok).length;
    if (bad >= MISSES && i > 0) { this.need[this.levels[i - 1]] = Math.min(80, Math.round(this.need[this.levels[i - 1]] * 1.5)); return this.#plan(t, this.levels[i - 1], false); } // it was too soon: ask for a longer streak next time
    if (i < this.levels.length - 1 && Math.min(this.run, e.streak) >= this.need[this.level]) return this.#plan(t, this.levels[i + 1], true);
    return false;
  }

  #plan(t, level, up) {
    const { beats, bpb } = this.song, bar = Math.ceil((beatAt(beats, t + this.ahead()) + 0.01) / bpb) * bpb, at = beats[bar];
    if (!(at < this.to - 1)) return false;
    const c = this.chart(level), fresh = c.notes.filter((n) => n.t >= at - 1e-3 && n.t < this.to - 1e-3); if (!fresh.length) return false;
    this.engine.swapFrom(at, fresh.map((n) => ({ ...n, lv: level })), c.rolls); this.next = { t: at, level, up }; this.on('plan', { level, up }); return true;
  }

  /** Share of the notes played on each level, and the highest one reached. */
  summary() { const ns = this.engine.notes.filter((n) => n.state), by = Object.fromEntries(this.levels.map((d) => [d, ns.filter((n) => n.lv === d).length / Math.max(1, ns.length)])); return { by, top: this.levels.filter((d) => by[d] > 0).at(-1) || this.level, last: this.level }; }
}

/** Where to begin: one step below wherever the last adaptive song finished. */
export const startLevel = (song, last) => { const has = DIFFS.filter((d) => song.charts[d]?.length); return has[Math.max(0, Math.min(has.length - 1, has.indexOf(last) - 1))]; };
