// The note highway, drawn with Canvas 2D in true perspective.
// Every position is computed from song time on every frame; nothing here keeps its own clock.
import { lanesOf } from '../core/chart.js';
import { lastLE } from '../core/tempo.js';

import { COLORS, LIGHT, STAR, SW, SH, CY, noteSprite, targetSprite } from './notes.js';
export { COLORS };
const FAR = 3.6; // perspective strength

const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };

function glowSprite(color, size = 128) {
  const c = canvas(size, size), g = c.getContext('2d'), r = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  r.addColorStop(0, '#fff'); r.addColorStop(0.18, color); r.addColorStop(0.5, color + '55'); r.addColorStop(1, color + '00');
  g.fillStyle = r; g.fillRect(0, 0, size, size); return c;
}
function flameSprite(color) {
  const c = canvas(64, 128), g = c.getContext('2d'), gr = g.createLinearGradient(0, 128, 0, 0);
  gr.addColorStop(0, '#fff8d8'); gr.addColorStop(0.3, '#ffcf5a'); gr.addColorStop(0.62, color); gr.addColorStop(1, color + '00');
  g.filter = 'blur(3px)'; g.fillStyle = gr; g.beginPath(); g.moveTo(32, 4); g.bezierCurveTo(40, 44, 60, 66, 54, 100); g.bezierCurveTo(50, 126, 14, 126, 10, 100); g.bezierCurveTo(4, 66, 26, 44, 32, 4); g.fill(); return c;
}

export class Highway {
  constructor(el) {
    this.el = el; this.g = el.getContext('2d');
    this.sprites = {}; this.parts = []; this.flash = [0, 0, 0, 0, 0]; this.press = [0, 0, 0, 0, 0];
    this.popup = null; this.shake = 0; this.opt = { reduced: false, symbols: false, lefty: false, style: 'blocks', layout: 'desk' };
    this.cx = 0.5; this.quality = 1;
    this.glow = COLORS.map((c) => glowSprite(c)); this.starGlow = glowSprite(STAR); this.flames = COLORS.map(flameSprite);
  }
  configure(opt) { Object.assign(this.opt, opt); this.sprites = {}; if (this.w) this.resize(this.w, this.h); }
  setLanes(n) { this.lanes = n; }

  resize(w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2) * this.quality;
    this.w = w; this.h = h; this.dpr = dpr;
    this.el.width = Math.round(w * dpr); this.el.height = Math.round(h * dpr);
    this.half = Math.min(w * 0.42, h * 0.46);
    this.y0 = h * 0.86; this.yh = h * 0.02; // strike line, vanishing point
    if (this.opt.layout === 'touch') { // room under the strike line for thumbs, so they never cover the notes
      const tall = h > w && !this.opt.wide; this.half = tall ? w * 0.48 : Math.min(w * 0.3, h * 0.66); this.y0 = h * (tall ? 0.74 : 0.68); this.yh = h * (tall ? 0.1 : -0.06);
      if (this.opt.wide) { this.half = Math.min(w * 0.47, h * 0.66); this.y0 = h * 0.66; }
    } else if (this.opt.layout === 'duel') { // half a phone each: as wide as it goes, pads at the near edge
      this.half = Math.min(w * 0.47, h * 0.72); this.y0 = h * 0.64; this.yh = h * 0.02;
    } else if (this.opt.layout === 'demo') { this.half = w * 0.46; this.y0 = h * 0.84; this.yh = -h * 0.12; }
  }
  /** Draw every sprite once before the song, so the first hit doesn't cost a frame. */
  warm() {
    const g = this.g; g.save(); g.globalAlpha = 0.004;
    for (let l = 0; l < this.lanes; l++) {
      for (const on of [0, 1]) g.drawImage((this.sprites[`t${l}${on}`] ||= targetSprite(this.opt.style, l, !!on)), 0, 0, 8, 8);
      for (const hopo of [false, true]) for (const star of [false, true]) g.drawImage(this.#sprite(l, hopo, star), 0, 0, 8, 8);
      g.drawImage(this.glow[l], 0, 0, 8, 8); g.drawImage(this.flames[l], 0, 0, 8, 8);
    }
    g.drawImage(this.starGlow, 0, 0, 8, 8); g.restore();
  }
  /** Lane under a finger at x. Edge lanes catch everything beside them. */
  laneAt(x) { const n = this.lanes, k = Math.max(0, Math.min(n - 1, Math.floor(((x - this.w * this.cx + this.half) / (2 * this.half)) * n))); return this.opt.lefty ? n - 1 - k : k; }
  #laneX(l) { const n = this.lanes; const k = this.opt.lefty ? n - 1 - l : l; return ((k + 0.5) / n) * 2 - 1; }
  #scale(d) { return 1 / (1 + Math.max(d, -0.16) * FAR); }
  #y(s) { return this.yh + (this.y0 - this.yh) * s; }
  #x(u, s) { return this.w * this.cx + u * this.half * s; }

  #sprite(lane, hopo, star) {
    const k = `${lane}${hopo ? 'h' : ''}${star ? 's' : ''}`;
    return (this.sprites[k] ||= noteSprite(this.opt.style, lane, { hopo, star, sym: this.opt.symbols }));
  }

  /* ---- events from the game ---- */
  onHit(note, grade, spOn) {
    const calm = this.opt.reduced;
    for (const l of lanesOf(note.m)) {
      this.flash[l] = calm ? 0.45 : 1;
      const n = calm ? 5 : grade === 'perfect' ? 16 : 10, x = this.#x(this.#laneX(l), 1), y = this.y0;
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2, v = (0.35 + Math.random() * 0.75) * this.h;
        this.parts.push({ x, y, vx: Math.cos(a) * v * 0.55, vy: Math.sin(a) * v, life: 0.35 + Math.random() * 0.3, t: 0, c: spOn ? STAR : LIGHT[l], r: 1.5 + Math.random() * 2.5 });
      }
    }
  }
  onGrade(text, color, sub) { this.popup = { text, color, sub, t: 0 }; }
  onMiss() { if (!this.opt.reduced) this.shake = 1; }
  reset() { this.parts.length = 0; this.flash.fill(0); this.popup = null; this.shake = 0; }

  /**
   * @param s.t visual song time   s.notes engine notes   s.span seconds visible
   * @param s.held fret mask       s.beats beat times     s.bpb  s.spOn  s.whammy  s.dt frame seconds
   */
  draw(s) {
    const { g, w, h } = this, L = this.lanes, t = s.t, span = s.span, dt = Math.min(s.dt, 0.05);
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    if (this.shake > 0) { this.shake = Math.max(0, this.shake - dt * 6); g.translate(Math.sin(t * 90) * 4 * this.shake, 0); }
    const S = (time) => this.#scale((time - t) / span);
    const touch = this.opt.layout === 'touch' || this.opt.layout === 'duel', unit = (this.half / L) * 2, padTop = this.y0 + unit * 0.36;
    const far = this.#scale(1), near = touch ? (padTop - this.yh) / (this.y0 - this.yh) : this.#scale(-0.16);

    /* board */
    const yF = this.#y(far), yN = this.#y(near);
    const quad = (u0, u1, s0, s1) => { g.beginPath(); g.moveTo(this.#x(u0, s0), this.#y(s0)); g.lineTo(this.#x(u1, s0), this.#y(s0)); g.lineTo(this.#x(u1, s1), this.#y(s1)); g.lineTo(this.#x(u0, s1), this.#y(s1)); g.closePath(); };
    let gr = g.createLinearGradient(0, yF, 0, yN);
    const [a, b] = s.spOn ? ['12,58,74', '8,30,44'] : ['30,23,20', '18,14,13'];
    gr.addColorStop(0, `rgba(${b},0)`); gr.addColorStop(0.07, `rgba(${b},.9)`); gr.addColorStop(1, `rgba(${a},.96)`);
    g.fillStyle = gr; quad(-1, 1, near, far); g.fill();
    for (let l = 0; l < L; l++) if (s.held & (1 << l)) { // lit lane under a held fret
      const u = this.#laneX(l); gr = g.createLinearGradient(0, yF, 0, this.y0); gr.addColorStop(0, COLORS[l] + '00'); gr.addColorStop(1, COLORS[l] + '3d'); g.fillStyle = gr; quad(u - 1 / L, u + 1 / L, near, far); g.fill();
    }

    /* beat lines */
    if (s.beats) for (let i = Math.max(0, lastLE(s.beats, t - span * 0.15)); i < s.beats.length && s.beats[i] < t + span; i++) {
      const k = S(s.beats[i]), bar = i % s.bpb === 0, y = this.#y(k), fade = Math.min(1, (k - far) * 9);
      g.strokeStyle = `rgba(244,232,205,${(bar ? 0.5 : 0.17) * fade})`; g.lineWidth = Math.max(0.6, (bar ? 5 : 2.4) * k);
      g.beginPath(); g.moveTo(this.#x(-1, k), y); g.lineTo(this.#x(1, k), y); g.stroke();
    }
    /* strings */
    for (let l = 0; l < L; l++) { const u = this.#laneX(l); gr = g.createLinearGradient(0, yF, 0, yN); gr.addColorStop(0.02, 'rgba(226,214,190,0)'); gr.addColorStop(0.14, 'rgba(226,214,190,.28)'); gr.addColorStop(1, 'rgba(240,228,204,.55)'); g.fillStyle = gr; const q = 0.007; g.beginPath(); g.moveTo(this.#x(u - q, near), yN); g.lineTo(this.#x(u + q, near), yN); g.lineTo(this.#x(u + q, far), yF); g.lineTo(this.#x(u - q, far), yF); g.fill(); }
    /* rails */
    for (const side of [-1, 1]) { gr = g.createLinearGradient(0, yF, 0, yN); const c = s.spOn ? '143,233,255' : '236,222,190'; gr.addColorStop(0, `rgba(${c},0)`); gr.addColorStop(0.1, `rgba(${c},.5)`); gr.addColorStop(1, `rgba(${c},.95)`); g.fillStyle = gr; quad(side, side * 1.035, near, far); g.fill(); }

    /* fret sockets on the strike line */
    const tw = unit * 1.06, th = (tw * SH) / SW;
    for (let l = 0; l < L; l++) {
      const on = s.held & (1 << l); this.press[l] += ((on ? 1 : 0) - this.press[l]) * Math.min(1, dt * 40);
      const k = `t${l}${on ? 1 : 0}`, img = (this.sprites[k] ||= targetSprite(this.opt.style, l, !!on));
      g.drawImage(img, this.#x(this.#laneX(l), 1) - tw / 2, this.y0 - (th * CY) / SH + this.press[l] * 3, tw, th);
    }

    /* notes: sustains first, then gems from far to near */
    const ns = s.notes, vis = [];
    for (let i = this.#firstVisible(ns, t - span * 0.16); i < ns.length && ns[i].t < t + span; i++) vis.push(ns[i]);
    const back = vis.length ? ns.indexOf(vis[0]) : ns.length; // long sustains that began earlier
    for (let i = back - 1; i >= 0 && i >= back - 3; i--) if (ns[i].d && ns[i].t + ns[i].d > t) vis.unshift(ns[i]);
    for (const n of vis) {
      if (!n.d) continue;
      const from = n.holding ? t : n.state === 1 ? Math.max(n.held, t - span * 0.16) : n.t, to = Math.min(n.t + n.d, t + span);
      if (n.state === 1 && !n.holding) { if (n.held >= n.t + n.d - 0.03) continue; }
      if (to <= from) continue;
      const dead = n.state === 2 || (n.state === 1 && !n.holding);
      for (const l of lanesOf(n.m)) {
        const u = this.#laneX(l), wd = (n.holding ? 0.15 : 0.11) / L * 2, steps = 10;
        g.fillStyle = dead ? 'rgba(120,116,108,.45)' : n.sp >= 0 || s.spOn ? STAR : COLORS[l];
        g.globalAlpha = dead ? 0.7 : n.holding ? 1 : 0.85;
        const left = [], right = [];
        for (let q = 0; q <= steps; q++) {
          const k = S(from + ((to - from) * q) / steps), wob = n.holding ? Math.sin(q * 1.7 - t * 34) * s.whammy * 0.07 : 0, y = this.#y(k);
          left.push([this.#x(u - wd + wob, k), y]); right.push([this.#x(u + wd + wob, k), y]);
        }
        g.beginPath(); left.forEach(([x, y], q) => (q ? g.lineTo(x, y) : g.moveTo(x, y))); right.reverse().forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fill();
        g.globalAlpha = 1;
      }
    }
    for (let i = vis.length - 1; i >= 0; i--) {
      const n = vis[i]; if (n.state === 1) continue;
      const k = S(n.t), d = (n.t - t) / span; if (n.t < t - span * 0.16) continue;
      const alpha = Math.min(1, (1 - d) * 5) * (n.state === 2 ? 0.28 : 1);
      g.globalAlpha = Math.max(0, alpha);
      const gw = unit * 1.06 * k, gh = (gw * SH) / SW, y = this.#y(k);
      const ls = lanesOf(n.m);
      if (ls.length > 1) { const xs = ls.map((l) => this.#x(this.#laneX(l), k)); g.fillStyle = 'rgba(253,251,244,.8)'; g.fillRect(Math.min(...xs), y - 2.5 * k, Math.max(...xs) - Math.min(...xs), 6 * k); }
      for (const l of ls) {
        const x = this.#x(this.#laneX(l), k);
        if (n.sp >= 0 && !this.opt.reduced) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = alpha * (0.35 + 0.15 * Math.sin(t * 7)); g.drawImage(this.starGlow, x - gw * 0.8, y - gw * 0.55, gw * 1.6, gw * 1.1); g.globalCompositeOperation = 'source-over'; g.globalAlpha = alpha; }
        g.drawImage(this.#sprite(l, n.h && !s.tap, n.sp >= 0), x - gw / 2, y - (gh * CY) / SH, gw, gh);
      }
      g.globalAlpha = 1;
    }

    /* touch pads */
    if (touch) for (let l = 0; l < L; l++) {
      const x = this.#x(this.#laneX(l), 1) - unit / 2 + 3, y = padTop, ph = h - y - 10, on = s.held & (1 << l);
      g.fillStyle = '#14120f'; g.beginPath(); g.roundRect(x, y, unit - 6, ph, 14); g.fill();
      gr = g.createLinearGradient(0, y, 0, y + ph); gr.addColorStop(0, COLORS[l] + (on ? 'ff' : '66')); gr.addColorStop(1, COLORS[l] + (on ? 'a0' : '1f')); g.fillStyle = gr; g.fill();
      g.strokeStyle = on ? '#fff' : COLORS[l]; g.lineWidth = 3; g.stroke();
    }

    /* fire and sparks */
    g.globalCompositeOperation = 'lighter';
    for (let l = 0; l < L; l++) {
      const x = this.#x(this.#laneX(l), 1);
      const hold = vis.find((n) => n.holding && n.m & (1 << l));
      if (hold) {
        const calm = this.opt.reduced, n = calm ? 1 : 3;
        for (let q = 0; q < n; q++) { const ph = calm ? 0.5 : (Math.sin(t * (23 + q * 7) + q * 2 + l) + 1) / 2, fw = unit * (0.5 - q * 0.08), fh = unit * (0.75 + ph * 0.45 + s.whammy * 0.3) * (1 - q * 0.15); g.globalAlpha = calm ? 0.45 : 0.75; g.drawImage(this.flames[l], x - fw / 2 + (calm ? 0 : Math.sin(t * 31 + q * 3) * unit * 0.06), this.y0 - fh + unit * 0.14, fw, fh); }
        if (!calm && Math.random() < dt * 40) this.parts.push({ x: x + (Math.random() - 0.5) * unit * 0.4, y: this.y0, vx: (Math.random() - 0.5) * 60, vy: -this.h * (0.3 + Math.random() * 0.4), life: 0.5, t: 0, c: LIGHT[l], r: 2 });
      }
      if (this.flash[l] > 0.01) { const f = this.flash[l], r = unit * (0.7 + (1 - f) * 0.7); g.globalAlpha = f; g.drawImage(s.spOn ? this.starGlow : this.glow[l], x - r, this.y0 - r * 0.75, r * 2, r * 1.5); this.flash[l] = Math.max(0, f - dt * 5); }
    }
    for (let i = this.parts.length - 1; i >= 0; i--) {
      const p = this.parts[i]; p.t += dt; if (p.t > p.life) { this.parts[i] = this.parts[this.parts.length - 1]; this.parts.pop(); continue; }
      p.vy += this.h * 2.1 * dt; const x0 = p.x, y0 = p.y; p.x += p.vx * dt; p.y += p.vy * dt;
      g.globalAlpha = 1 - p.t / p.life; g.strokeStyle = p.c; g.lineWidth = p.r; g.beginPath(); g.moveTo(x0, y0); g.lineTo(p.x, p.y); g.stroke();
    }
    if (this.parts.length > 400) this.parts.splice(0, this.parts.length - 400);
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';

    /* judgement text */
    if (this.popup) {
      const p = this.popup; p.t += dt;
      if (p.t > 0.5) this.popup = null;
      else {
        const e = Math.min(1, p.t / 0.07), size = Math.round(this.h * 0.05 * (this.opt.reduced ? 1 : 1.25 - 0.25 * e));
        g.globalAlpha = Math.min(1, (0.5 - p.t) * 6); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = `700 ${size}px "Barlow Condensed", sans-serif`;
        const x = this.w * this.cx, y = this.y0 - unit * 0.72;
        g.lineWidth = 6; g.lineJoin = 'round'; g.strokeStyle = 'rgba(10,10,12,.85)'; g.strokeText(p.text, x, y); g.fillStyle = p.color; g.fillText(p.text, x, y);
        if (p.sub) { g.font = `600 ${Math.round(this.h * 0.022)}px "Barlow Condensed", sans-serif`; g.lineWidth = 4; g.strokeText(p.sub, x, y + this.h * 0.028); g.fillStyle = '#eadfc8'; g.fillText(p.sub, x, y + this.h * 0.028); }
        g.globalAlpha = 1;
      }
    }
  }
  #firstVisible(ns, t) { let lo = 0, hi = ns.length; while (lo < hi) { const m = (lo + hi) >> 1; if (ns[m].t < t) lo = m + 1; else hi = m; } return lo; }
}
