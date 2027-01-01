// The venue behind the highway. Three rooms (garage, club, arena) are painted once to
// off-screen canvases; lights, band, crowd and effects are drawn live on top.
const TAU = Math.PI * 2;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const rand = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
export const VENUES = ['Garage', 'Club', 'Arena'];
const W = 1280, H = 720, FLOOR = 470;

function garage() {
  const [c, g] = mk(W, H), r = rand(7);
  let gr = g.createLinearGradient(0, 0, 0, FLOOR); gr.addColorStop(0, '#2b2420'); gr.addColorStop(1, '#4a3a2e'); g.fillStyle = gr; g.fillRect(0, 0, W, FLOOR);
  // roll-up door
  g.fillStyle = '#6d655a'; g.fillRect(330, 96, 620, 330);
  for (let y = 0; y < 6; y++) { g.fillStyle = y % 2 ? '#746c60' : '#69614f'; g.fillRect(330, 96 + y * 55, 620, 52); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(330, 146 + y * 55, 620, 4); for (let x = 0; x < 4; x++) { g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2; g.strokeRect(350 + x * 150, 106 + y * 55, 130, 32); } }
  g.fillStyle = '#2a211b'; g.fillRect(312, 78, 656, 20); g.fillRect(312, 78, 20, 350); g.fillRect(948, 78, 20, 350);
  // studs, pegboard, shelf
  g.fillStyle = '#5b4634'; for (const x of [20, 120, 220, 1040, 1140, 1240]) g.fillRect(x, 0, 14, FLOOR);
  g.fillStyle = '#86694a'; g.fillRect(40, 130, 230, 150); g.fillStyle = '#5d4630'; for (let y = 0; y < 9; y++) for (let x = 0; x < 14; x++) g.fillRect(52 + x * 16, 142 + y * 16, 3, 3);
  g.strokeStyle = '#20201f'; g.lineWidth = 7; g.lineCap = 'round';
  for (const [x, l] of [[75, 60], [105, 80], [135, 55], [165, 90]]) { g.beginPath(); g.moveTo(x, 150); g.lineTo(x, 150 + l); g.stroke(); g.beginPath(); g.arc(x, 150 + l, 9, 0, TAU); g.stroke(); }
  g.strokeStyle = '#b8402c'; g.beginPath(); g.moveTo(200, 160); g.lineTo(245, 230); g.stroke();
  g.fillStyle = '#4b3626'; g.fillRect(1030, 210, 230, 12); g.fillRect(1030, 310, 230, 12);
  for (let i = 0; i < 11; i++) { const h = 25 + r() * 40; g.fillStyle = ['#8d3b2c', '#c49a3c', '#3e5a52', '#9aa08f', '#5b4b6b'][(r() * 5) | 0]; g.fillRect(1038 + i * 20, (i % 2 ? 310 : 210) - h, 17, h); }
  // flyers
  for (const [x, y, col, a] of [[1060, 60, '#e9dfc8', -0.06], [1150, 78, '#d9583b', 0.05], [1060, 345, '#e0b43c', 0.04]]) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col; g.fillRect(0, 0, 70, 92); g.fillStyle = 'rgba(20,16,12,.75)'; g.fillRect(8, 10, 54, 12); g.beginPath(); g.arc(35, 50, 18, 0, TAU); g.fill(); g.fillRect(8, 76, 40, 5); g.restore(); }
  // string lights cable
  g.strokeStyle = '#171310'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 30); g.quadraticCurveTo(320, 120, 640, 40); g.quadraticCurveTo(960, 120, 1280, 30); g.stroke();
  gr = g.createLinearGradient(0, FLOOR, 0, H); gr.addColorStop(0, '#5b544b'); gr.addColorStop(1, '#2c2825'); g.fillStyle = gr; g.fillRect(0, FLOOR, W, H - FLOOR);
  g.fillStyle = 'rgba(15,12,10,.35)'; g.beginPath(); g.ellipse(260, 600, 130, 26, 0, 0, TAU); g.fill();
  // rug
  g.fillStyle = '#7a2f2a'; g.beginPath(); g.moveTo(330, 480); g.lineTo(950, 480); g.lineTo(1080, 590); g.lineTo(200, 590); g.fill(); g.strokeStyle = '#d3a04d'; g.lineWidth = 4; g.stroke();
  return c;
}
function club() {
  const [c, g] = mk(W, H), r = rand(21);
  g.fillStyle = '#1b1012'; g.fillRect(0, 0, W, H);
  for (let y = 0; y < 24; y++) for (let x = -1; x < 33; x++) { const v = r(); g.fillStyle = `rgb(${52 + v * 26},${26 + v * 13},${24 + v * 10})`; g.fillRect(x * 40 + (y % 2) * 20, y * 20, 38, 18); }
  let gr = g.createRadialGradient(640, 260, 60, 640, 260, 700); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(8,3,6,.88)'); g.fillStyle = gr; g.fillRect(0, 0, W, FLOOR);
  // curtain sides
  for (const s of [0, 1]) for (let i = 0; i < 7; i++) { const x = s ? W - 28 - i * 28 : i * 28; gr = g.createLinearGradient(x, 0, x + 28, 0); gr.addColorStop(0, '#2a0b10'); gr.addColorStop(0.5, '#641622'); gr.addColorStop(1, '#22080c'); g.fillStyle = gr; g.fillRect(x, 0, 28, FLOOR + 6); }
  // truss
  truss(g, 0, 52, W, 30);
  gr = g.createLinearGradient(0, FLOOR, 0, H); gr.addColorStop(0, '#4a2f22'); gr.addColorStop(1, '#150c0a'); g.fillStyle = gr; g.fillRect(0, FLOOR, W, H - FLOOR);
  g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 2; for (let i = -12; i < 13; i++) { g.beginPath(); g.moveTo(640 + i * 60, FLOOR); g.lineTo(640 + i * 150, H); g.stroke(); }
  return c;
}
function truss(g, x, y, w, h) {
  g.strokeStyle = '#8b9096'; g.lineWidth = 4; g.strokeRect(x - 5, y, w + 10, h); g.lineWidth = 2; g.beginPath();
  for (let i = 0; i * h < w + h; i++) { g.moveTo(x + i * h, i % 2 ? y : y + h); g.lineTo(x + (i + 1) * h, i % 2 ? y + h : y); } g.stroke();
}
function arena() {
  const [c, g] = mk(W, H), r = rand(5);
  let gr = g.createLinearGradient(0, 0, 0, FLOOR); gr.addColorStop(0, '#05070f'); gr.addColorStop(1, '#14233b'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // stands
  for (const s of [-1, 1]) for (let row = 0; row < 11; row++) { g.fillStyle = `rgba(${20 + row * 4},${30 + row * 5},${52 + row * 7},1)`; g.beginPath(); const y = 200 + row * 24; g.moveTo(640 + s * 700, y - 70); g.lineTo(640 + s * 330, y); g.lineTo(640 + s * 330, y + 25); g.lineTo(640 + s * 700, y - 40); g.fill(); }
  for (let i = 0; i < 900; i++) { const s = r() < 0.5 ? -1 : 1, u = r(), x = 640 + s * (335 + u * 320), y = 200 + r() * 250 - u * 62; g.fillStyle = `rgba(${150 + r() * 100},${140 + r() * 80},${130 + r() * 80},${0.12 + r() * 0.25})`; g.beginPath(); g.arc(x, y, 2.4, 0, TAU); g.fill(); }
  // arch
  g.strokeStyle = '#4c5563'; g.lineWidth = 20; g.beginPath(); g.moveTo(250, FLOOR); g.bezierCurveTo(250, 20, 1030, 20, 1030, FLOOR); g.stroke(); g.strokeStyle = '#8792a3'; g.lineWidth = 3; for (const o of [-9, 9]) { g.beginPath(); g.moveTo(250 + o, FLOOR); g.bezierCurveTo(250 + o, 20 + o, 1030 - o, 20 + o, 1030 - o, FLOOR); g.stroke(); }
  // speaker hangs
  for (const x of [285, 945]) for (let i = 0; i < 8; i++) { g.fillStyle = '#0b0d12'; g.fillRect(x + (x > 640 ? 1 : -1) * i * 2, 80 + i * 24, 52, 22); g.fillStyle = '#20252f'; g.fillRect(x + 5 + (x > 640 ? 1 : -1) * i * 2, 84 + i * 24, 42, 13); }
  gr = g.createLinearGradient(0, FLOOR, 0, H); gr.addColorStop(0, '#253349'); gr.addColorStop(1, '#070a11'); g.fillStyle = gr; g.fillRect(0, FLOOR, W, H - FLOOR);
  g.fillStyle = '#d8b04a'; g.fillRect(0, FLOOR, W, 3);
  return c;
}

const head = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };

export class Stage {
  constructor(el) {
    this.el = el; this.g = el.getContext('2d', { alpha: false }); el.width = W; el.height = H;
    this.rooms = [garage(), club(), arena()];
    this.level = 0; this.mix = 0; this.reduced = false; this.energy = 0.5; this.cheer = 0; this.kick = 0; this.pyro = 0; this.boo = 0;
    const r = rand(77);
    this.crowd = [[], [], []];
    const counts = [7, 26, 70];
    counts.forEach((n, v) => { for (let i = 0; i < n; i++) { const row = v === 0 ? 0 : i % 3; this.crowd[v].push({ x: (i + 0.2 + r() * 0.6) * (W / n), row, s: (v === 0 ? 1.15 : v === 1 ? 1 : 0.72) * (1 - row * 0.16) * (0.9 + r() * 0.25), ph: r() * TAU, hair: r(), arm: r(), lag: r() * 0.14 }); } this.crowd[v].sort((a, b) => b.row - a.row); });
  }
  reset() { this.level = 0; this.mix = 0; this.cheer = this.pyro = this.boo = 0; }
  setLevel(l) { if (l > this.level) { this.cheer = 1; if (l === 2) this.pyro = 1; } this.level = l; }
  hype(x = 1) { this.cheer = Math.max(this.cheer, x); }
  blast() { this.pyro = 1; }
  groan() { this.boo = 1; }

  /** @param s {beat, bpm, energy 0..1, spOn, dt, hit 0..1, playing} */
  draw(s) {
    const g = this.g, dt = Math.min(0.05, s.dt), calm = this.reduced;
    this.mix += Math.sign(this.level - this.mix) * Math.min(Math.abs(this.level - this.mix), dt * (calm ? 0.5 : 1.1));
    this.energy += (s.energy - this.energy) * Math.min(1, dt * 2);
    this.cheer = Math.max(0, this.cheer - dt * 0.45); this.pyro = Math.max(0, this.pyro - dt * 0.7); this.boo = Math.max(0, this.boo - dt * 0.6);
    const b = s.beat, pulse = (1 - (((b % 1) + 1) % 1)) ** 3, amp = calm ? 0.25 : 1;
    const lo = Math.floor(this.mix), f = this.mix - lo;
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.drawImage(this.rooms[lo], 0, 0);
    if (f > 0) { g.globalAlpha = f; g.drawImage(this.rooms[lo + 1], 0, 0); g.globalAlpha = 1; }
    const wt = [0, 1, 2].map((v) => Math.max(0, 1 - Math.abs(this.mix - v)));

    if (wt[2] > 0) this.#screen(g, wt[2], b, pulse * amp, s.spOn);
    if (wt[1] > 0) this.#neon(g, wt[1], pulse * amp, s.spOn);
    if (wt[0] > 0) this.#bulbs(g, wt[0], b, pulse * amp);
    this.#band(g, b, pulse, s.playing ? 1 : 0.25);
    this.#beams(g, wt, b, pulse, s.spOn, calm);
    if (this.pyro > 0 && !calm) this.#pyro(g, this.pyro);
    for (let v = 0; v < 3; v++) if (wt[v] > 0.02) this.#people(g, v, wt[v], b, calm);
    // keep the board readable
    const v = g.createRadialGradient(W / 2, H * 0.45, 200, W / 2, H * 0.5, 800); v.addColorStop(0, 'rgba(0,0,0,.16)'); v.addColorStop(1, 'rgba(0,0,0,.62)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
    if (s.spOn) { g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(30,90,120,${0.16 + 0.07 * pulse * amp})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
  }

  #bulbs(g, a, b, p) {
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 17; i++) { const t = i / 16, x = t * W, u = t < 0.5 ? t * 2 : (t - 0.5) * 2, y = (t < 0.5 ? (1 - u) ** 2 * 30 + 2 * u * (1 - u) * 120 + u * u * 40 : (1 - u) ** 2 * 40 + 2 * u * (1 - u) * 120 + u * u * 30) + 8; const on = 0.55 + 0.45 * ((i + Math.floor(b)) % 2 ? p : 0.4); const gr = g.createRadialGradient(x, y, 1, x, y, 46); gr.addColorStop(0, `rgba(255,226,160,${a * on})`); gr.addColorStop(0.15, `rgba(255,180,80,${0.5 * a * on})`); gr.addColorStop(1, 'rgba(255,150,50,0)'); g.fillStyle = gr; g.fillRect(x - 46, y - 46, 92, 92); }
    g.globalCompositeOperation = 'source-over';
  }
  #neon(g, a, p, sp) {
    g.save(); g.globalAlpha = a * (0.8 + 0.2 * p); g.globalCompositeOperation = 'lighter'; g.textAlign = 'center';
    const col = sp ? '#7fe8ff' : '#ff5a36'; g.font = '82px "Permanent Marker", cursive'; g.shadowColor = col; g.shadowBlur = 34; g.strokeStyle = col; g.lineWidth = 3; g.strokeText('Fret Lab', 640, 190); g.shadowBlur = 8; g.lineWidth = 1.4; g.strokeStyle = '#fff1e0'; g.strokeText('Fret Lab', 640, 190);
    g.strokeStyle = '#f2c14e'; g.shadowColor = '#f2a33e'; g.shadowBlur = 20; g.lineWidth = 4; g.beginPath(); g.moveTo(480, 222); g.lineTo(800, 214); g.stroke(); g.restore();
  }
  #screen(g, a, b, p, sp) { // LED wall: equaliser bars that follow the beat
    g.save(); g.globalAlpha = a; g.fillStyle = '#060a12'; g.fillRect(390, 105, 500, 235);
    const n = 20, cw = 500 / n;
    for (let i = 0; i < n; i++) { const d = Math.abs(i - (n - 1) / 2) / n, h = 20 + 190 * Math.max(0.05, (0.45 + 0.55 * Math.sin(i * 1.9 + Math.floor(b * 2) * 2.3) ** 2) * (0.45 + 0.55 * p) * (1.15 - d) * (0.5 + this.energy * 0.6)); for (let y = 0; y < h; y += 14) { const u = y / 210; g.fillStyle = sp ? `rgba(${90 + 120 * u},${210 + 40 * u},255,.9)` : u > 0.7 ? '#ef4a3a' : u > 0.4 ? '#f2b134' : '#2fae74'; g.fillRect(392 + i * cw, 334 - y, cw - 4, 10); } }
    g.strokeStyle = '#39455a'; g.lineWidth = 6; g.strokeRect(387, 102, 506, 241); g.restore();
  }
  #band(g, b, pulse, act) {
    const bob = Math.abs(Math.sin(b * Math.PI)) * 7 * act;
    g.save(); g.fillStyle = '#0a090b';
    // amps
    for (const x of [300, 372, 838, 910]) { g.fillStyle = '#141214'; g.fillRect(x, 352, 68, 120); g.fillStyle = '#2c2829'; g.fillRect(x + 6, 380, 56, 84); g.fillStyle = '#c9a14a'; g.fillRect(x + 6, 358, 56, 14); g.fillStyle = `rgba(255,70,40,${0.5 + 0.5 * pulse * act})`; head(g, x + 54, 365, 3); g.fillStyle = '#1b1819'; head(g, x + 21, 402, 12); head(g, x + 47, 402, 12); head(g, x + 21, 440, 12); head(g, x + 47, 440, 12); }
    // drummer and kit
    g.fillStyle = '#0d0b0d'; head(g, 640, 352 + bob * 0.4, 17); g.fillRect(618, 368 + bob * 0.4, 44, 60);
    g.strokeStyle = '#0d0b0d'; g.lineWidth = 10; g.lineCap = 'round';
    for (const s of [-1, 1]) { const up = (Math.floor(b * 2) + (s > 0 ? 1 : 0)) % 2 ? 26 * act : 0; g.beginPath(); g.moveTo(640 + s * 18, 378); g.lineTo(640 + s * 46, 392 - up * 0.5); g.lineTo(640 + s * 62, 372 - up); g.stroke(); }
    g.fillStyle = '#7d2322'; g.beginPath(); g.ellipse(640, 444, 40, 38, 0, 0, TAU); g.fill(); g.fillStyle = '#d9ccb0'; g.beginPath(); g.ellipse(640, 444, 32 + pulse * 2 * act, 30 + pulse * 2 * act, 0, 0, TAU); g.fill();
    g.fillStyle = '#7d2322'; for (const x of [590, 690]) g.fillRect(x - 21, 400, 42, 28); g.fillStyle = '#c9a14a'; for (const [x, y] of [[555, 372], [725, 372], [570, 404]]) { g.beginPath(); g.ellipse(x, y, 30, 5, x < 640 ? -0.15 : 0.15, 0, TAU); g.fill(); }
    // two players with guitars
    for (const [x0, s] of [[215, 1], [1065, -1]]) {
      g.save(); g.translate(x0, 474); g.scale(1.45, 1.45); g.translate(0, -474); const x = 0, y = 372 + bob, lean = Math.sin(b * Math.PI) * 4 * act;
      g.fillStyle = '#0d0b0d'; g.strokeStyle = '#0d0b0d'; head(g, x + lean, y - 22, 16); if (s > 0) { g.beginPath(); g.ellipse(x + lean - 5, y - 20, 18, 21, 0, 0, TAU); g.fill(); }
      g.beginPath(); g.moveTo(x - 20, y - 4); g.lineTo(x + 20, y - 4); g.lineTo(x + 15, y + 50); g.lineTo(x - 15, y + 50); g.fill(); g.lineWidth = 14; g.beginPath(); g.moveTo(x - 7, y + 46); g.lineTo(x - 16, 474); g.moveTo(x + 7, y + 46); g.lineTo(x + 18, 474); g.stroke();
      g.save(); g.translate(x, y + 30); g.rotate(s * (-0.35 + Math.sin(b * Math.PI) * 0.04 * act)); g.fillStyle = s > 0 ? '#b8402c' : '#d6a93c'; g.beginPath(); g.ellipse(-s * 12, 0, 24, 15, 0, 0, TAU); g.fill(); g.fillStyle = '#2b1d14'; g.fillRect(s > 0 ? 8 : -74, -3, 66, 6); g.restore(); g.restore();
    }
    g.restore();
  }
  #beams(g, wt, b, p, sp, calm) {
    const sets = [[[640, 20, '255,196,110', 0.28, 0]], [[180, 82, '255,70,50', 0.3, 0.5], [420, 82, '255,170,50', 0.26, -0.3], [640, 82, '70,190,150', 0.2, 0.2], [860, 82, '255,170,50', 0.26, 0.3], [1100, 82, '255,70,50', 0.3, -0.5]],
      [[90, 0, '255,90,60', 0.34, 0.7], [270, 0, '80,160,255', 0.34, 0.4], [450, 0, '255,200,80', 0.3, 0.2], [830, 0, '255,200,80', 0.3, -0.2], [1010, 0, '80,160,255', 0.34, -0.4], [1190, 0, '255,90,60', 0.34, -0.7]]];
    g.save(); g.globalCompositeOperation = 'lighter';
    sets.forEach((set, v) => set.forEach(([x, y, c, a, tilt], i) => {
      if (!wt[v]) return;
      const sway = calm ? 0 : Math.sin(b * Math.PI * 0.25 + i * 1.3) * 0.28 * (v ? 1 : 0.15), on = calm ? 0.55 : 0.5 + 0.5 * ((Math.floor(b) + i) % 2 ? p : 0.35), al = a * wt[v] * on * (0.5 + this.energy * 0.7);
      g.save(); g.translate(x, y); g.rotate(-(tilt + sway) * 0.75); const gr = g.createLinearGradient(0, 0, 0, 560), cc = sp ? '120,225,255' : c; gr.addColorStop(0, `rgba(${cc},${al})`); gr.addColorStop(1, `rgba(${cc},0)`); g.fillStyle = gr; g.beginPath(); g.moveTo(-7, 0); g.lineTo(7, 0); g.lineTo(v ? 90 : 320, 560); g.lineTo(v ? -90 : -320, 560); g.fill(); g.restore();
    }));
    g.restore();
  }
  #pyro(g, k) {
    g.save(); g.globalCompositeOperation = 'lighter'; const h = 330 * Math.sin(Math.min(1, k * 1.2) * Math.PI * 0.5) * (0.85 + Math.random() * 0.15);
    for (const x of [215, 1065]) { const gr = g.createLinearGradient(0, FLOOR, 0, FLOOR - h); gr.addColorStop(0, 'rgba(255,240,190,.95)'); gr.addColorStop(0.3, 'rgba(255,160,50,.8)'); gr.addColorStop(1, 'rgba(230,50,20,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 14, FLOOR); g.quadraticCurveTo(x - 46, FLOOR - h * 0.6, x + (Math.random() - 0.5) * 30, FLOOR - h); g.quadraticCurveTo(x + 46, FLOOR - h * 0.6, x + 14, FLOOR); g.fill(); }
    g.restore();
  }
  #people(g, v, a, b, calm) {
    g.save(); g.globalAlpha = a;
    const jump = (calm ? 0.35 : 1) * (0.25 + this.energy * 0.9 + this.cheer * 0.8) * (1 - this.boo * 0.8);
    for (const p of this.crowd[v]) {
      const size = 46 * p.s, y0 = H + 26 - p.row * 34 - (v === 0 ? 8 : 0), ph = b - p.lag, y = y0 - Math.abs(Math.sin(ph * Math.PI)) * 17 * jump * p.s, sh = 13 + p.row * 13;
      g.fillStyle = `rgb(${sh + 4},${sh},${sh + 6})`; g.strokeStyle = g.fillStyle;
      head(g, p.x, y - size * 1.35, size * 0.33); if (p.hair > 0.6) { g.beginPath(); g.ellipse(p.x, y - size * 1.26, size * 0.38, size * 0.46, 0, 0, TAU); g.fill(); }
      g.beginPath(); g.ellipse(p.x, y - size * 0.35, size * 0.62, size * 0.75, 0, 0, TAU); g.fill();
      g.strokeStyle = ['rgba(255,190,110,.4)', 'rgba(255,120,80,.42)', 'rgba(140,190,255,.42)'][v]; g.lineWidth = 2; g.beginPath(); g.arc(p.x, y - size * 1.35, size * 0.33, -2.6, -0.5); g.stroke(); g.beginPath(); g.ellipse(p.x, y - size * 0.35, size * 0.62, size * 0.75, 0, -2.7, -0.45); g.stroke(); g.strokeStyle = g.fillStyle; // rim light
      const arms = this.energy * 0.75 + this.cheer * 0.9 - this.boo; g.lineCap = 'round'; g.lineWidth = size * 0.19;
      if (p.arm < arms) { const w = Math.sin(ph * Math.PI + p.ph) * size * 0.16; for (const s of p.arm < arms * 0.5 ? [-1, 1] : [p.hair > 0.5 ? 1 : -1]) { g.beginPath(); g.moveTo(p.x + s * size * 0.5, y - size * 0.7); g.lineTo(p.x + s * size * 0.62 + w, y - size * 1.3); g.lineTo(p.x + s * size * 0.5 + w * 1.7, y - size * 2); g.stroke(); } }
      if (v === 2 && p.ph > 5) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(210,230,255,.9)'; head(g, p.x + Math.sin(ph) * 8, y - size * 2.1, 2.6); g.fillStyle = 'rgba(160,200,255,.18)'; head(g, p.x + Math.sin(ph) * 8, y - size * 2.1, 11); g.restore(); }
    }
    g.restore();
  }
}
