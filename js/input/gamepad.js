// Guitar controllers through the Gamepad API. No button numbers are assumed anywhere:
// the setup wizard watches what moves and stores that.
//
// A stored control is one of
//   {k:'b', i}                    button i
//   {k:'a', i, rest, on}          axis i, resting value and value when used
import { settings, setSetting } from '../core/store.js';

export const CONTROLS = ['fret0', 'fret1', 'fret2', 'fret3', 'fret4', 'strumUp', 'strumDown', 'whammy', 'tilt', 'star', 'pause'];
export const OPTIONAL = new Set(['whammy', 'tilt', 'star', 'pause']);

export const connectedPads = () => [...(navigator.getGamepads?.() || [])].filter((p) => p && p.connected);
export const mapFor = (pad) => settings.pads[pad.id];
export function saveMap(pad, map) { setSetting('pads', { ...settings.pads, [pad.id]: map }); }

/** How far a control is pushed, 0..1. */
export function level(pad, c) {
  if (!c) return 0;
  if (c.k === 'b') { const b = pad.buttons[c.i]; return b ? Math.max(b.value, b.pressed ? 1 : 0) : 0; }
  const v = pad.axes[c.i];
  return v === undefined ? 0 : Math.max(0, Math.min(1, (v - c.rest) / (c.on - c.rest)));
}
/** On/off state. Several controls can share one axis (hat switches), so the nearest known value wins. */
export function isOn(pad, c, map, was = false) {
  if (!c) return false;
  if (c.k === 'b') return level(pad, c) > 0.5;
  const v = pad.axes[c.i];
  if (v === undefined) return false;
  const others = Object.values(map).filter((o) => o && o !== c && o.k === 'a' && o.i === c.i && Math.abs(o.on - c.on) > 0.05);
  if (others.length) { const d = Math.abs(v - c.on); return d < Math.abs(v - c.rest) && others.every((o) => d < Math.abs(v - o.on)); }
  return level(pad, c) > (was ? 0.4 : 0.6);
}

export class GuitarReader {
  constructor(send) { this.send = send; this.state = {}; this.wh = 0; this.timer = 0; this.enabled = true; }
  /** Polled every frame, and every 4 ms while playing so strums are not rounded to the frame. */
  fast(on) { clearTimeout(this.timer); if (!on) return; const loop = () => { this.poll(); this.timer = setTimeout(loop, 4); }; loop(); }
  /** An unplugged guitar lets go of everything. */
  unplug(index) { const st = this.state[index] || {}; delete this.state[index]; for (let l = 0; l < 5; l++) if (st['fret' + l]) this.send({ type: 'fret', lane: l, down: false, time: performance.now(), pad: true }); }
  poll() {
    if (!this.enabled) return;
    for (const pad of connectedPads()) {
      const map = mapFor(pad); if (!map) continue;
      const now = performance.now(), time = pad.timestamp > now - 60 && pad.timestamp <= now ? pad.timestamp : now;
      const st = (this.state[pad.index] ||= {});
      const edge = (name) => { const on = isOn(pad, map[name], map, st[name]); if (on === !!st[name]) return 0; st[name] = on; return on ? 1 : -1; };
      for (let l = 0; l < 5; l++) { const e = edge('fret' + l); if (e) this.send({ type: 'fret', lane: l, down: e > 0, time, pad: true }); } // frets before strum
      if (edge('strumUp') > 0) this.send({ type: 'strum', dir: -1, time, pad: true });
      if (edge('strumDown') > 0) this.send({ type: 'strum', dir: 1, time, pad: true });
      if (edge('tilt') > 0) this.send({ type: 'star', time, pad: true });
      if (edge('star') > 0) this.send({ type: 'star', time, pad: true });
      if (edge('pause') > 0) this.send({ type: 'pause', time, pad: true });
      const w = map.whammy ? level(pad, map.whammy) : 0, v = w < 0.08 ? 0 : w;
      if (Math.abs(v - this.wh) > 0.02 || (!v && this.wh)) { this.wh = v; this.send({ type: 'whammy', value: v, time, pad: true }); }
    }
  }
}

/** Watches a pad and works out which control the player just used. Pure logic, fed with snapshots. */
export class Detector {
  constructor(name, used = {}) { this.name = name; this.used = used; this.base = null; this.hold = 0; this.min = []; this.max = []; this.still = 0; }
  #taken(c) {
    return Object.entries(this.used).find(([, u]) => u && u.k === c.k && u.i === c.i && (c.k === 'b' || Math.abs(u.on - c.on) < 0.25))?.[0];
  }
  /** @returns null | {control} | {clash:name} */
  feed(pad, now) {
    const ax = [...pad.axes], bt = pad.buttons.map((b) => Math.max(b.value, b.pressed ? 1 : 0));
    if (!this.base) { this.base = { ax, bt }; this.min = [...ax]; this.max = [...ax]; this.prev = ax; this.t0 = now; return null; }
    const b = bt.findIndex((v, i) => v > 0.6 && this.base.bt[i] < 0.4);
    if (b >= 0 && this.name !== 'whammy') { const c = { k: 'b', i: b }, t = this.#taken(c); return t ? { clash: t } : { control: c }; }
    if (this.name === 'whammy' || this.name === 'tilt') return this.#swing(ax, bt, now);
    // Axis used as a button (strum bars often are). Must hold still briefly so a wobbling tilt sensor is ignored.
    let a = -1, far = 0.5;
    ax.forEach((v, i) => { const d = Math.abs(v - this.base.ax[i]); if (d > far && Math.abs(v - this.prev[i]) < 0.03) { far = d; a = i; } });
    this.prev = ax;
    if (a < 0 || a !== this.cand) { this.cand = a; this.hold = now; return null; }
    if (now - this.hold < 60) return null;
    const c = { k: 'a', i: a, rest: this.base.ax[a], on: ax[a] }, t = this.#taken(c);
    return t ? { clash: t } : { control: c };
  }
  // Whammy and tilt: record the whole travel, then wait for the control to come back to rest.
  #swing(ax, bt, now) {
    this.minB ||= [...bt]; this.maxB ||= [...bt];
    ax.forEach((v, i) => { this.min[i] = Math.min(this.min[i], v); this.max[i] = Math.max(this.max[i], v); });
    bt.forEach((v, i) => { this.maxB[i] = Math.max(this.maxB[i], v); });
    const moving = ax.some((v, i) => Math.abs(v - this.prev[i]) > 0.06); this.prev = ax;
    if (moving) this.still = now;
    let a = 0; ax.forEach((_, i) => { if (this.max[i] - this.min[i] > this.max[a] - this.min[a]) a = i; });
    const range = (this.max[a] ?? 0) - (this.min[a] ?? 0);
    const b = this.maxB.findIndex((v, i) => v > 0.6 && this.base.bt[i] < 0.4);
    if (b >= 0 && range < 0.4 && bt[b] < 0.2) { const c = { k: 'b', i: b }, t = this.#taken(c); return t ? { clash: t } : { control: c }; }
    if (range < 0.4 || now - this.still < 500) return null;
    const rest = ax[a], on = Math.abs(this.max[a] - rest) > Math.abs(this.min[a] - rest) ? this.max[a] : this.min[a];
    if (Math.abs(on - rest) < 0.35) return null; // still held at the far end
    const c = { k: 'a', i: a, rest, on: rest + (on - rest) * 0.94 }, t = this.#taken(c);
    return t ? { clash: t } : { control: c };
  }
}
