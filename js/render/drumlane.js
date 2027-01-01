// The drum lane: notes run right to left into a ring beside the drum. Same interface as
// Highway, and like it, every position comes from song time on every frame.
import { lastLE } from '../core/tempo.js';
import { STAR } from './notes.js';

export const KINDS = [{ name: 'Center', c: '#f6b53a', lite: '#ffe2a0', dark: '#8a5a08' }, { name: 'Rim', c: '#a77bff', lite: '#dccaff', dark: '#4b2d94' }];
const INK = '#14100e', CREAM = '#eadfc8', TAU = Math.PI * 2;
const disc = (g, x, y, r, fill) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fillStyle = fill; g.fill(); };
const ring = (g, x, y, r, w, c) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.lineWidth = w; g.strokeStyle = c; g.stroke(); };
const star = (g, x, y, r, c) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fillStyle = c; g.fill(); };

/** Center hits are solid pads; rim hits are hoops with lugs, so they differ in shape as well as color. */
export function drumNote(g, x, y, r, kind, { sp = false, sym = false } = {}) {
  const K = KINDS[kind]; if (sp) { const a = g.createRadialGradient(x, y, r * 0.7, x, y, r * 1.5); a.addColorStop(0, STAR); a.addColorStop(1, STAR + '00'); disc(g, x, y, r * 1.5, a); }
  disc(g, x, y, r, INK);
  if (kind === 0) {
    const a = g.createLinearGradient(0, y - r, 0, y + r); a.addColorStop(0, K.lite); a.addColorStop(0.35, K.c); a.addColorStop(1, '#d98a1a'); disc(g, x, y, r * 0.9, a); ring(g, x, y, r * 0.66, r * 0.07, K.dark + '88');
  } else {
    disc(g, x, y, r * 0.9, K.c); disc(g, x, y, r * 0.52, '#1d1530'); ring(g, x, y, r * 0.83, r * 0.08, K.lite);
    for (let i = 0; i < 6; i++) { const q = (i * TAU) / 6 + TAU / 12; disc(g, x + Math.cos(q) * r * 0.69, y + Math.sin(q) * r * 0.69, r * 0.085, INK); }
  }
  if (sp) star(g, x, y, r * 0.46, '#fff');
  else if (sym) { g.fillStyle = kind ? '#fff' : INK; g.font = `700 ${r * 0.95}px "Barlow Condensed"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(kind ? 'R' : 'C', x, y + r * 0.05); }
  else if (kind === 0) disc(g, x, y, r * 0.2, K.dark);
}

export class DrumLane {
  constructor(el) { this.el = el; this.g = el.getContext('2d'); this.opt = { reduced: false, symbols: false, layout: 'desk' }; this.cache = new Map(); this.keys = null; this.reset(); }
  setLanes() {}
  configure(o) { Object.assign(this.opt, o); this.cache.clear(); }
  reset() { this.parts = []; this.rings = []; this.lit = [[0, 0], [0, 0]]; this.popup = null; this.count = null; this.shake = 0; }

  resize(w, h) {
    const dpr = (this.dpr = Math.min(window.devicePixelRatio || 1, 2)); this.w = w; this.h = h; this.el.width = Math.round(w * dpr); this.el.height = Math.round(h * dpr); this.cache.clear();
    if (this.opt.layout === 'touch') { // the drum is the pad: big, at the bottom, under both thumbs
      const tall = h >= w, yt = this.opt.yt; this.r = tall ? 24 : 23; this.x0 = this.r * 2 + 8; this.left = 0;
      this.y = tall ? Math.max(h * 0.36, yt ? 178 : 252) : h * 0.28; this.half = this.r * 1.5; this.padTop = this.y + this.half + 6; const room = h - this.padTop - 8;
      const R = tall ? Math.min(w * 0.46, room / 2) : Math.min(w * 0.44, room * 0.95); this.drum = { x: w / 2, y: tall ? this.padTop + room / 2 : this.padTop + R, r: R };
    } else {
      this.y = h * 0.42; this.r = Math.max(20, Math.min(h * 0.062, w * 0.05)); this.half = this.r * 1.55; const R = Math.min(h * 0.135, w * 0.095); this.drum = { x: R + Math.max(14, w * 0.02), y: this.y, r: R }; this.left = this.drum.x; this.x0 = this.drum.x + R + this.r * 2; this.padTop = h;
    }
    this.squeeze = Math.max(0.5, Math.min(1, (w - this.x0) / 820)); // narrow screens: show less ahead so notes don't bunch up
  }
  warm() { for (const k of [0, 1]) for (const sp of [false, true]) for (const big of [false, true]) this.#sprite(k, sp, big); }
  /** What a finger at (x, y) plays: the drum head, or the rim and everything around it. */
  kindAt(x, y) { const d = this.drum; return { kind: Math.hypot(x - d.x, y - d.y) <= d.r * 0.66 ? 0 : 1, hand: x < d.x ? 0 : 1 }; }

  strike(kind, hand) { this.lit[kind][hand] = 1; }
  onHit(n, grade, spOn) {
    const calm = this.opt.reduced, k = n.m - 1, num = calm ? 4 : n.big ? 22 : grade === 'perfect' ? 13 : 8; this.rings.push({ t: 0, k, big: n.big });
    for (let i = 0; i < num; i++) { const a = Math.random() * TAU, v = (0.15 + Math.random() * 0.4) * this.h; this.parts.push({ x: this.x0, y: this.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - v * 0.4, t: 0, life: 0.3 + Math.random() * 0.3, c: spOn ? STAR : KINDS[k].lite, r: 1.5 + Math.random() * 2.5 }); }
  }
  onGrade(text, color, sub) { this.count = null; this.popup = { text, color, sub, t: 0 }; }
  onRoll(n) { this.popup = null; this.count = { n, t: 0 }; this.rings.push({ t: 0, k: 0, soft: true }); if (this.rings.length > 12) this.rings.shift(); }
  onMiss() { if (!this.opt.reduced) this.shake = 1; }

  #sprite(k, sp, big) {
    const id = `${k}${sp}${big}`; let c = this.cache.get(id);
    if (!c) { const r = this.r * (big ? 1.42 : 1), s = Math.ceil(r * 3.2); c = document.createElement('canvas'); c.width = c.height = s * this.dpr; c.s = s; const g = c.getContext('2d'); g.scale(this.dpr, this.dpr); drumNote(g, s / 2, s / 2, r, k, { sp, sym: this.opt.symbols }); this.cache.set(id, c); }
    return c;
  }

  draw(s) {
    const { g, w, h, x0, y, r, half } = this, t = s.t, dt = Math.min(s.dt, 0.05), span = s.span * this.squeeze, X = (q) => x0 + ((q - t) / span) * (w - x0);
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); g.clearRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    if (this.shake > 0) { this.shake = Math.max(0, this.shake - dt * 6); g.translate(Math.sin(t * 90) * 3 * this.shake, 0); }

    /* lane */
    g.fillStyle = s.spOn ? 'rgba(9,40,54,.95)' : 'rgba(22,17,15,.94)'; g.fillRect(this.left, y - half, w - this.left, half * 2); g.fillStyle = s.spOn ? STAR : CREAM; g.fillRect(this.left, y - half - 3, w - this.left, 3); g.fillRect(this.left, y + half, w - this.left, 3);
    for (let i = Math.max(0, lastLE(s.beats, t - 0.3)); i < s.beats.length && s.beats[i] < t + span; i++) { const x = X(s.beats[i]), bar = i % s.bpb === 0; if (x < this.left) continue; g.fillStyle = bar ? 'rgba(234,223,200,.6)' : 'rgba(234,223,200,.16)'; g.fillRect(x - 1, y - half, bar ? 2.5 : 1.5, half * 2); }

    /* target */
    const press = [0, 1].map((k) => Math.max(...this.lit[k]));
    disc(g, x0, y, r * 1.5, 'rgba(0,0,0,.55)'); ring(g, x0, y, r * 1.42, 2, 'rgba(234,223,200,.45)'); ring(g, x0, y, r * 1.02, 4, CREAM);
    for (const k of [0, 1]) if (press[k] > 0) { g.globalAlpha = press[k] * (this.opt.reduced ? 0.35 : 0.75); disc(g, x0, y, r * (k ? 1.42 : 1), KINDS[k].c); g.globalAlpha = 1; }

    /* rolls, then notes, far to near */
    for (const q of s.rolls || []) {
      if (q.end < t || q.t > t + span * 1.1) continue; const a = Math.max(x0, X(q.t)), b = Math.max(a, X(q.end)), rr = r * 0.72; g.save(); g.beginPath(); g.roundRect(a - rr, y - rr, b - a + rr * 2, rr * 2, rr); g.fillStyle = '#c8512f'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.clip();
      g.fillStyle = '#ef8a4c'; const st = r * 1.1, off = ((X(q.t) % (st * 2)) + st * 2) % (st * 2); for (let x = off - st * 4; x < w + st * 2; x += st * 2) { g.beginPath(); g.moveTo(x, y + rr); g.lineTo(x + st, y + rr); g.lineTo(x + st * 1.8, y - rr); g.lineTo(x + st * 0.8, y - rr); g.fill(); }
      if (b - a > r * 2.6) { g.font = `700 ${rr * 1.15}px "Barlow Condensed"`; g.textAlign = 'left'; g.lineWidth = 4; g.strokeStyle = INK; g.strokeText('ROLL', a, y + rr * 0.4); g.fillStyle = '#fff'; g.fillText('ROLL', a, y + rr * 0.4); g.textAlign = 'center'; } g.restore();
    }
    for (let i = s.notes.length - 1; i >= 0; i--) {
      const n = s.notes[i]; if (n.t > t + span * 1.1) continue; if (n.t < t - 0.5) break; if (n.state === 1) continue;
      const x = X(n.t); if (x < this.left - r) continue; const c = this.#sprite(n.m - 1, n.sp >= 0 && !s.spOn, n.big); g.globalAlpha = n.state === 2 ? 0.3 : 1; g.drawImage(c, x - c.s / 2, y - c.s / 2, c.s, c.s); g.globalAlpha = 1;
    }
    this.#drum(g);

    /* effects */
    for (const q of this.rings) { q.t += dt / 0.28; if (q.t < 1) { g.globalAlpha = (1 - q.t) * (q.soft ? 0.5 : 0.9); ring(g, x0, y, r * (1 + q.t * (q.big ? 2.2 : 1.1)), 5 * (1 - q.t) + 1, KINDS[q.k].lite); } } this.rings = this.rings.filter((q) => q.t < 1);
    for (const p of this.parts) { p.t += dt; p.vy += h * 1.5 * dt; p.x += p.vx * dt; p.y += p.vy * dt; g.globalAlpha = Math.max(0, 1 - p.t / p.life); g.fillStyle = p.c; g.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); } this.parts = this.parts.filter((p) => p.t < p.life); g.globalAlpha = 1;
    const label = (text, color, size, yy, a) => { g.globalAlpha = a; g.font = `700 ${size}px "Barlow Condensed"`; g.lineWidth = size * 0.22; g.lineJoin = 'round'; g.strokeStyle = 'rgba(0,0,0,.85)'; const x = Math.max(x0, g.measureText(text).width / 2 + 8); g.strokeText(text, x, yy); g.fillStyle = color; g.fillText(text, x, yy); g.globalAlpha = 1; };
    const big = Math.max(20, r * 0.8), top = this.opt.layout === 'touch' && w > h ? y + half + big * 2 : y - half - 12; if (this.popup) { const p = this.popup; p.t += dt; const a = Math.min(1, (0.55 - p.t) * 5); if (a > 0) { label(p.text, p.color, big, top, a); if (p.sub) label(p.sub, CREAM, big * 0.55, top - big * 0.95, a); } else this.popup = null; }
    if (this.count) { const c = this.count; c.t += dt; const a = Math.min(1, (0.8 - c.t) * 4); if (a > 0) label(`${c.n} hits`, '#ffb27a', big, top, a); else this.count = null; }
    for (const k of this.lit) for (const i of [0, 1]) k[i] = Math.max(0, k[i] - dt * 7);
  }

  #drum(g) {
    const { x, y, r } = this.drum, [C, R] = this.lit, rc = r * 0.66, half = (i) => [i ? -Math.PI / 2 : Math.PI / 2, i ? Math.PI / 2 : Math.PI * 1.5];
    const wedge = (i, rad, c, a) => { if (a <= 0) return; g.globalAlpha = a; g.beginPath(); g.moveTo(x, y); g.arc(x, y, rad, ...half(i)); g.closePath(); g.fillStyle = c; g.fill(); g.globalAlpha = 1; };
    disc(g, x, y + r * 0.04, r * 1.04, 'rgba(0,0,0,.6)'); disc(g, x, y, r, '#2c2145'); for (const i of [0, 1]) wedge(i, r, KINDS[1].c, R[i] * 0.9); ring(g, x, y, r * 0.97, r * 0.05, KINDS[1].c);
    for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8 + TAU / 16; disc(g, x + Math.cos(a) * r * 0.83, y + Math.sin(a) * r * 0.83, r * 0.045, CREAM); }
    disc(g, x, y, rc, INK); disc(g, x, y, rc * 0.96, '#e9dcbf'); disc(g, x, y, rc * 0.62, '#dccaa3'); for (const i of [0, 1]) wedge(i, rc * 0.96, KINDS[0].c, C[i] * 0.95); ring(g, x, y, rc * 0.62, 2, 'rgba(20,16,14,.25)');
    if (this.keys) { g.textAlign = 'center'; g.textBaseline = 'middle'; const put = (txt, px, c) => { g.font = `700 ${Math.min(r * 0.24, (r * 0.5) / Math.max(1, txt.length * 0.55))}px "Barlow Condensed"`; g.fillStyle = c; g.fillText(txt, px, y); }; put(this.keys[0], x - r * 0.83, '#fff'); put(this.keys[1], x - rc * 0.42, INK); put(this.keys[2], x + rc * 0.42, INK); put(this.keys[3], x + r * 0.83, '#fff'); g.textBaseline = 'alphabetic'; }
    else if (this.opt.layout === 'touch') { g.textAlign = 'center'; g.font = `600 ${r * 0.13}px "Barlow Condensed"`; g.fillStyle = 'rgba(20,16,14,.55)'; g.fillText('Center', x, y + 4); g.fillStyle = 'rgba(255,255,255,.75)'; g.fillText('Rim', x, y - r * 0.78); }
  }
}
