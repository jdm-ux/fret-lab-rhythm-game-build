// Four looks for the notes. Each one draws the same three things: a note, its
// "no strum needed" and star-power variants, and the matching target on the strike line.
// Sprites are 192 wide; `CY` is the point that sits exactly on the beat.
export const COLORS = ['#2fbf5b', '#e5373f', '#f4c21f', '#2f86e8', '#f0802a'];
export const DARK = ['#12602c', '#7d151b', '#8a6a06', '#123f7d', '#843d08'];
export const LIGHT = ['#a6f5bf', '#ffb3b0', '#fff0a8', '#b3d8ff', '#ffd3a8'];
export const STAR = '#8fe9ff';
const SYMBOL = ['G', 'R', 'Y', 'B', 'O'];
export const SW = 192, SH = 144, CY = 66, CX = SW / 2;
const INK = '#0b0c0f';

const canvas = () => { const c = document.createElement('canvas'); c.width = SW * 2; c.height = SH * 2; const g = c.getContext('2d'); g.scale(2, 2); g.lineJoin = 'round'; return [c, g]; };
const box = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const oval = (g, y, rx, ry) => { g.beginPath(); g.ellipse(CX, y, rx, ry, 0, 0, 7); };
const fade = (g, y0, y1, ...cs) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };
function star(g, y, r, squash = 1) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; g.lineTo(CX + Math.cos(a) * q, y + Math.sin(a) * q * squash); } g.closePath(); }
const starMark = (g, y, r, squash) => { star(g, y, r, squash); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#fff'; g.fill(); };

/* ---- blocks: wide slabs that fill the lane ---- */
const blocks = {
  name: 'Blocks', blurb: 'Wide slabs that fill the lane. Easiest to read at speed.',
  note(g, l, o) {
    const x = 6, w = SW - 12, y = CY - 24, h = 40;
    g.fillStyle = 'rgba(0,0,0,.45)'; box(g, x - 2, y + 24, w + 4, h + 4, 13); g.fill();
    g.fillStyle = INK; box(g, x - 3, y - 3, w + 6, h + 25, 14); g.fill();
    g.fillStyle = fade(g, y + h - 10, y + h + 18, DARK[l], '#08090b'); box(g, x, y + 6, w, h + 13, 11); g.fill();
    g.fillStyle = fade(g, y, y + h, LIGHT[l], COLORS[l], COLORS[l]); box(g, x, y, w, h, 11); g.fill();
    if (o.hopo) { g.fillStyle = '#fff'; box(g, x + 14, y + 8, w - 28, h - 16, 8); g.fill(); }
    else if (!o.star) { g.fillStyle = 'rgba(255,255,255,.92)'; box(g, CX - 30, y + h / 2 - 4, 60, 8, 4); g.fill(); }
    if (o.star) { g.strokeStyle = '#fff'; g.lineWidth = 5; box(g, x + 3, y + 3, w - 6, h - 6, 8); g.stroke(); starMark(g, CY - 6, 30, 0.9); }
  },
  target(g, l, on) { g.fillStyle = on ? COLORS[l] : 'rgba(10,11,14,.85)'; box(g, 8, CY - 24, SW - 16, 48, 13); g.fill(); g.strokeStyle = on ? '#fff' : COLORS[l]; g.lineWidth = 7; g.stroke(); },
};

/* ---- knobs: amp controls, with a ridged side and a pointer ---- */
const knobs = {
  name: 'Knobs', blurb: 'Amp knobs with a pointer aimed at you. The most “gear shop”.',
  note(g, l, o) {
    const rx = 74, ry = 35, y = CY - 12, d = 30;
    g.fillStyle = 'rgba(0,0,0,.45)'; oval(g, y + d + 10, rx + 8, ry + 2); g.fill();
    g.fillStyle = INK; g.beginPath(); g.ellipse(CX, y, rx + 5, ry + 4, 0, Math.PI, 0); g.lineTo(CX + rx + 5, y + d); g.ellipse(CX, y + d, rx + 5, ry + 4, 0, 0, Math.PI); g.closePath(); g.fill();
    for (let i = 0; i <= 18; i++) { const a = (Math.PI * i) / 18, x = CX + Math.cos(a) * rx, q = y + Math.sin(a) * ry; g.strokeStyle = i % 2 ? '#15171b' : '#4b505a'; g.lineWidth = 2 + 7 * Math.sin(a); g.beginPath(); g.moveTo(x, q); g.lineTo(x, q + d); g.stroke(); }
    g.fillStyle = '#23262c'; oval(g, y, rx, ry); g.fill();
    g.fillStyle = o.hopo ? '#fff' : fade(g, y - ry, y + ry, LIGHT[l], COLORS[l], COLORS[l]); oval(g, y, rx - 9, ry - 5); g.fill();
    if (o.hopo) { g.strokeStyle = COLORS[l]; g.lineWidth = 7; g.stroke(); }
    if (o.star) { g.strokeStyle = '#fff'; g.lineWidth = 5; g.stroke(); starMark(g, y - 1, 30, 0.72); }
    else if (!o.hopo) { g.strokeStyle = INK; g.lineWidth = 15; g.lineCap = 'round'; g.beginPath(); g.moveTo(CX, y + 3); g.lineTo(CX, y + ry - 11); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 8; g.stroke(); }
  },
  target(g, l, on) { g.fillStyle = INK; oval(g, CY + 4, 84, 41); g.fill(); g.fillStyle = COLORS[l]; oval(g, CY, 80, 38); g.fill(); g.fillStyle = on ? LIGHT[l] : '#16181c'; oval(g, CY, 62, 27); g.fill(); },
};

/* ---- shapes: one silhouette per lane, standing up to face the player ---- */
const poly = (pts) => (g, y, r) => { g.beginPath(); for (const [a, b] of pts) g.lineTo(CX + a * r, y + b * r); g.closePath(); };
const ngon = (n, rot) => poly(Array.from({ length: n }, (_, i) => { const a = rot + (i * 2 * Math.PI) / n; return [Math.cos(a), Math.sin(a)]; }));
const FORM = [
  (g, y, r) => { g.beginPath(); g.arc(CX, y, r * 0.93, 0, 7); }, // green circle
  poly([[-0.84, -0.84], [0.84, -0.84], [0.84, 0.84], [-0.84, 0.84]]), // red square
  poly([[0, -1.02], [1.1, 0.84], [-1.1, 0.84]]), // yellow triangle
  poly([[0, -1.12], [1.12, 0], [0, 1.12], [-1.12, 0]]), // blue diamond
  ngon(6, 0), // orange hexagon
];
const shapes = {
  name: 'Shapes', blurb: 'Every lane has its own shape, so color is never the only clue.',
  note(g, l, o) {
    const r = 47, f = FORM[l], sh = (y, q, c, w) => { f(g, y, q); g.fillStyle = c; g.strokeStyle = c; g.lineWidth = w; g.stroke(); g.fill(); };
    g.fillStyle = 'rgba(0,0,0,.4)'; oval(g, CY + 60, 58, 12); g.fill();
    sh(CY + 10, r, INK, 18); sh(CY, r, INK, 18); sh(CY + 8, r, DARK[l], 9);
    f(g, CY, r); g.strokeStyle = g.fillStyle = COLORS[l]; g.lineWidth = 9; g.stroke(); g.fillStyle = fade(g, CY - r, CY + r, LIGHT[l], COLORS[l], COLORS[l]); g.fill();
    const mid = l === 2 ? CY + 12 : CY;
    if (o.hopo) { f(g, l === 2 ? CY + 4 : CY, r * 0.62); g.fillStyle = '#fff'; g.fill(); }
    if (o.star) { f(g, CY, r); g.strokeStyle = '#fff'; g.lineWidth = 5; g.stroke(); starMark(g, mid, 27); }
    else if (!o.hopo) { g.fillStyle = INK; g.beginPath(); g.arc(CX, mid, 11, 0, 7); g.fill(); }
  },
  target(g, l, on) { const f = FORM[l]; f(g, CY, 47); g.strokeStyle = INK; g.lineWidth = 20; g.stroke(); g.fillStyle = on ? COLORS[l] : 'rgba(10,11,14,.85)'; g.fill(); g.strokeStyle = on ? '#fff' : COLORS[l]; g.lineWidth = 9; g.stroke(); },
};

/* ---- neon: glowing tubes, like the sign over the stage ---- */
const tube = (g, color, w, path) => { g.save(); g.shadowColor = color; g.shadowBlur = 26; g.strokeStyle = color; g.lineWidth = w; path(); g.stroke(); g.stroke(); g.restore(); g.strokeStyle = '#fff'; g.globalAlpha = 0.9; g.lineWidth = w * 0.34; path(); g.stroke(); g.globalAlpha = 1; };
const neon = {
  name: 'Neon', blurb: 'Glowing tubes that match the stage sign. Moodiest of the four.',
  note(g, l, o) {
    const p = (i = 0) => () => box(g, 20 + i, CY - 27 + i, SW - 40 - 2 * i, 54 - 2 * i, 27 - i);
    g.fillStyle = 'rgba(6,7,10,.9)'; p()(); g.fill();
    if (o.hopo) { g.save(); g.shadowColor = COLORS[l]; g.shadowBlur = 24; g.fillStyle = '#fff'; p(14)(); g.fill(); g.restore(); }
    else { g.fillStyle = COLORS[l] + '59'; p()(); g.fill(); }
    tube(g, COLORS[l], 10, p());
    if (o.star) starMark(g, CY, 25);
    else if (!o.hopo) tube(g, COLORS[l], 8, () => { g.lineCap = 'round'; g.beginPath(); g.moveTo(CX - 26, CY); g.lineTo(CX + 26, CY); });
  },
  target(g, l, on) { const p = () => box(g, 16, CY - 30, SW - 32, 60, 30); g.fillStyle = on ? COLORS[l] + 'b0' : 'rgba(8,9,12,.88)'; p(); g.fill(); if (on) tube(g, COLORS[l], 9, p); else { g.strokeStyle = DARK[l]; g.lineWidth = 12; p(); g.stroke(); g.strokeStyle = COLORS[l]; g.lineWidth = 5; g.stroke(); } },
};

export const STYLES = { blocks, knobs, shapes, neon };
export const styleOf = (id) => STYLES[id] || blocks;

export function noteSprite(style, lane, o) {
  const [c, g] = canvas(); styleOf(style).note(g, lane, o);
  if (o.sym) { g.font = '700 38px "Barlow Condensed", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 9; g.strokeStyle = INK; const y = CY - 4; g.strokeText(SYMBOL[lane], CX, y); g.fillStyle = '#fff'; g.fillText(SYMBOL[lane], CX, y); }
  return c;
}
export function targetSprite(style, lane, on) { const [c, g] = canvas(); styleOf(style).target(g, lane, on); return c; }
