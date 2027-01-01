// Chart editor: a horizontal timeline with five lanes, for audio and YouTube songs.
import { h, toast, fmtTime, segmented } from './dom.js';
import { library } from '../core/store.js';
import { DIFFS, DIFF_NAMES, LANES, markPhrases, phrasesFromBeats, markHopos, RULES, popcount } from '../core/chart.js';
import { beatAt, timeOfBeat } from '../core/tempo.js';
import { beatGrid } from '../audio/analyze.js';
import { audio } from '../audio/engine.js';
import { BufferTransport } from '../audio/transport.js';
import { YouTubeTransport, createPlayer } from '../modes/youtube.js';
import { decoded } from './myaudio.js';
import { COLORS } from '../render/highway.js';

export function editorPage(app, el, rec, back) {
  el.classList.add('wide');
  const charts = structuredClone(rec.charts), beats = beatGrid({ ...rec.grid, duration: rec.duration, bpb: rec.bpb }); let diff = DIFFS.includes(app.edDiff) ? app.edDiff : 'hard', zoom = 130, x0 = 0, cur = 0, div = 4, undo = [], redo = [], drag = null, hover = null, tr = null, playing = false, raf = 0, peaks = null, clapI = 0, dirty = false, dead = false;
  const cv = h('canvas', { id: 'ed', tabindex: '0', 'aria-label': 'Note editor' }); const g = cv.getContext('2d'), info = h('p.dim'), pane = rec.kind === 'youtube' ? h('div.ytpane', { style: { 'max-width': '480px' } }) : null; let W = 0; const H = 360, TOP = 30, BOT = 54;
  const ns = () => charts[diff], L = () => LANES[diff], laneH = () => (H - TOP - BOT) / L(), xOf = (t) => (t - x0) * zoom + 60, tOf = (x) => x0 + (x - 60) / zoom, laneOf = (y) => L() - 1 - Math.floor((y - TOP) / laneH()), yOf = (l) => TOP + (L() - 1 - l + 0.5) * laneH();
  const snap = (t) => Math.max(0, timeOfBeat(beats, Math.round(beatAt(beats, t) * div) / div));
  const push = () => { undo.push([diff, structuredClone(ns())]); if (undo.length > 200) undo.shift(); redo = []; dirty = true; };
  const swap = (a, b) => { const s = a.pop(); if (!s) return; b.push([s[0], structuredClone(charts[s[0]])]); charts[s[0]] = s[1]; if (s[0] !== diff) { diff = s[0]; top(); } dirty = true; };
  const at = (x, y) => { const l = laneOf(y), t = tOf(x); if (l < 0 || l >= L()) return null; let best = null; for (const n of ns()) if (n.m & (1 << l)) { const near = Math.abs(n.t - t) * zoom < 13, tail = n.d && t > n.t && t < n.t + n.d + 6 / zoom; if (near || tail) { best = { n, l, tail: !near && tail }; if (near) break; } } return best; };
  const fix = () => { charts[diff].sort((a, b) => a.t - b.t); };

  cv.addEventListener('contextmenu', (e) => e.preventDefault());
  cv.addEventListener('pointerdown', (e) => {
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; cv.focus({ preventScroll: true });
    if (y < TOP || y > H - BOT) { seek(tOf(x)); return; } const hit = at(x, y), l = laneOf(y);
    if (hit && !hit.tail) { push(); hit.n.m &= ~(1 << hit.l); if (!hit.n.m) ns().splice(ns().indexOf(hit.n), 1); return; } if (e.button) return;
    if (hit) { push(); drag = hit.n; cv.setPointerCapture(e.pointerId); return; }
    const t = snap(tOf(x)); if (t > rec.duration) return; push(); let n = ns().find((q) => Math.abs(q.t - t) < 0.004); if (n) n.m |= 1 << l; else { n = { t, d: 0, m: 1 << l, h: 0, sp: -1 }; ns().push(n); fix(); } drag = n; cv.setPointerCapture(e.pointerId); if (audio.running) audio.click(audio.ctx.currentTime);
  });
  cv.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; hover = { x, y }; if (!drag) return; const end = snap(tOf(x)), i = ns().indexOf(drag), nx = ns()[i + 1]; drag.d = end - drag.t < 0.15 ? 0 : Math.min(end, nx ? nx.t - 0.08 : rec.duration) - drag.t; if (drag.d < 0.15) drag.d = 0; });
  cv.addEventListener('pointerup', () => (drag = null)); cv.addEventListener('pointerleave', () => (hover = null));
  cv.addEventListener('wheel', (e) => { e.preventDefault(); if (e.ctrlKey || e.metaKey) setZoom(zoom * (e.deltaY < 0 ? 1.15 : 0.87), e.offsetX); else x0 = clampX(x0 + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) / zoom); }, { passive: false });
  const clampX = (v) => Math.max(0, Math.min(rec.duration - 2, v)), setZoom = (z, x = W / 2) => { const t = tOf(x); zoom = Math.max(30, Math.min(600, z)); x0 = clampX(t - (x - 60) / zoom); };
  const key = (e) => {
    if (/^(INPUT|SELECT)$/.test(e.target.tagName)) return; const c = e.ctrlKey || e.metaKey;
    if (e.code === 'Space') { e.preventDefault(); toggle(); } else if (c && e.code === 'KeyZ') { e.preventDefault(); e.shiftKey ? swap(redo, undo) : swap(undo, redo); } else if (c && e.code === 'KeyY') { e.preventDefault(); swap(redo, undo); }
    else if (e.code === 'KeyH' && hover && !c) { const q = at(hover.x, hover.y); if (q && popcount(q.n.m) === 1) { push(); q.n.h ^= 1; } } else if (e.code === 'ArrowRight') { seek(cur + beatLen()); } else if (e.code === 'ArrowLeft') { seek(cur - beatLen()); }
  };
  const beatLen = () => 60 / rec.grid.bpm; addEventListener('keydown', key);
  const seek = (t) => { cur = Math.max(0, Math.min(rec.duration, t)); if (playing) { stop(); start(); } };
  const start = async () => { try { if (!tr) { info.textContent = 'Loading…'; if (rec.kind === 'youtube') tr = new YouTubeTransport({ duration: rec.duration, ytOffset: rec.ytOffset }, { player: await createPlayer(pane, rec.videoId, (e) => toast(e.message)) }); else tr = new BufferTransport({ beats: [] }, { buffer: await decoded(rec), latency: 0 }); } await audio.init(); if (dead) { tr.dispose(); return; } playing = true; clapI = ns().findIndex((n) => n.t >= cur); if (clapI < 0) clapI = ns().length; tr.start(cur); pb.textContent = 'Pause'; } catch (e) { toast(e.message); } };
  const stop = () => { if (!playing) return; playing = false; tr.stop(); pb.textContent = 'Play'; }; const toggle = () => (playing ? stop() : start()); const pb = h('button.btn.main', { onclick: () => toggle() }, 'Play');
  const vis = () => document.hidden && stop(); document.addEventListener('visibilitychange', vis);

  const draw = () => {
    raf = requestAnimationFrame(draw); const dpr = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth; if (w !== W || cv.width !== Math.round(w * dpr)) { W = w; cv.width = Math.round(w * dpr); cv.height = H * dpr; } g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (playing) { tr.tick(performance.now()); cur = Math.max(0, tr.time()); while (ns()[clapI] && ns()[clapI].t < cur + 0.12) { const n = ns()[clapI++]; if (tr.ctxTimeOf) audio.synth.hit('p', Math.max(audio.ctx.currentTime, tr.ctxTimeOf(n.t)), 0.7, audio.sfx); } if (cur >= rec.duration - 0.05) stop(); if (xOf(cur) > W * 0.8 || xOf(cur) < 60) x0 = clampX(cur - 1); }
    g.fillStyle = '#0d0c0b'; g.fillRect(0, 0, W, H); const tA = tOf(0), tB = tOf(W), lh = laneH();
    if (peaks) { g.fillStyle = 'rgba(208,165,72,.16)'; const mid = TOP + (H - TOP - BOT) / 2, hh = (H - TOP - BOT) / 2; for (let x = 60; x < W; x += 2) { const i = Math.floor(tOf(x) * 100), j = Math.max(i + 1, Math.floor(tOf(x + 2) * 100)); let v = 0; for (let q = i; q < j; q++) v = Math.max(v, peaks[q] || 0); g.fillRect(x, mid - v * hh, 2, v * hh * 2); } }
    for (let l = 0; l < L(); l++) { g.strokeStyle = COLORS[l] + '66'; g.lineWidth = 2; g.beginPath(); g.moveTo(60, yOf(l)); g.lineTo(W, yOf(l)); g.stroke(); }
    const b0 = Math.max(0, Math.floor(beatAt(beats, Math.max(0, tA)))); g.font = '500 15px "Barlow Condensed"'; g.textAlign = 'left';
    for (let b = b0; b < beats.length && beats[b] < tB; b++) { const bar = b % rec.bpb === 0; for (let k = 0; k < div; k++) { const x = xOf(timeOfBeat(beats, b + k / div)); if (x < 60 || (k && zoom * beatLen() / div < 9)) continue; g.fillStyle = k ? 'rgba(234,223,200,.1)' : bar ? 'rgba(234,223,200,.75)' : 'rgba(234,223,200,.3)'; g.fillRect(x, TOP, 1, H - TOP - BOT); } if (bar) { g.fillStyle = '#a89b86'; g.fillText(`${b / rec.bpb + 1}`, xOf(beats[b]) + 4, 20); } }
    for (const n of ns()) { if (n.t + n.d < tA || n.t > tB) continue; const x = xOf(n.t); for (let l = 0; l < 5; l++) if (n.m & (1 << l)) { const y = yOf(l); if (n.d) { g.fillStyle = COLORS[l] + 'bb'; g.fillRect(x, y - 5, n.d * zoom, 10); } g.fillStyle = COLORS[l]; g.beginPath(); g.ellipse(x, y, 11, Math.min(15, lh * 0.38), 0, 0, 7); g.fill(); if (n.h) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } } }
    if (hover && !drag && hover.y > TOP && hover.y < H - BOT && !at(hover.x, hover.y)) { const l = laneOf(hover.y); if (l >= 0 && l < L()) { g.globalAlpha = 0.35; g.fillStyle = COLORS[l]; g.beginPath(); g.ellipse(xOf(snap(tOf(hover.x))), yOf(l), 11, 13, 0, 0, 7); g.fill(); g.globalAlpha = 1; } }
    // overview strip: note density over the whole song
    const oy = H - 32, sx = (t) => 60 + (t / rec.duration) * (W - 70); g.fillStyle = '#1e1b18'; g.fillRect(60, oy, W - 70, 24); g.fillStyle = 'rgba(208,165,72,.6)'; for (const n of ns()) g.fillRect(sx(n.t), oy + 5, 1, 14); g.strokeStyle = '#eadfc8'; g.lineWidth = 1.5; g.strokeRect(sx(x0), oy, Math.max(4, sx(tB) - sx(x0)), 24);
    g.fillStyle = '#d9482f'; g.fillRect(xOf(cur) - 1, 0, 2, H - BOT + 6); g.fillRect(sx(cur) - 1, oy, 2, 24);
    info.textContent = `${fmtTime(cur)} of ${fmtTime(rec.duration)} · ${ns().length} notes on ${DIFF_NAMES[diff]}${tr?.stalled ? ' · waiting for the video' : ''}`;
  };
  cv.addEventListener('pointerdown', (e) => { const r = cv.getBoundingClientRect(); if (e.clientY - r.top > H - BOT + 10) { const t = ((e.clientX - r.left - 60) / (W - 70)) * rec.duration; x0 = clampX(t - W / zoom / 2); seek(t); } });

  const save = async () => { stop(); for (const d of DIFFS) { charts[d].sort((a, b) => a.t - b.t); markPhrases(charts[d], phrasesFromBeats(beats, rec.bpb)); } rec.charts = charts; await library.put(rec); dirty = false; toast('Chart saved.'); back(); };
  const leave = h('button.btn', { 'data-back': true, onclick: () => { if (dirty && !leave.dataset.sure) { leave.dataset.sure = 1; leave.textContent = 'Discard changes?'; return; } back(); } }, 'Close');
  const bar = h('div.bar'); const top = () => bar.replaceChildren(h('label.f', {}, 'Difficulty', h('select', { onchange: (e) => { diff = app.edDiff = e.target.value; } }, DIFFS.map((d) => h('option', { value: d, selected: d === diff }, DIFF_NAMES[d])))), h('label.f', {}, 'Grid', h('select', { onchange: (e) => (div = Number(e.target.value)) }, [[1, 'Beats'], [2, 'Eighths'], [3, 'Triplets'], [4, 'Sixteenths'], [6, '16th triplets'], [8, '32nds']].map(([v, t]) => h('option', { value: String(v), selected: v === div }, t)))),
    h('button.btn.sm', { onclick: () => setZoom(zoom * 1.3) }, 'Zoom in'), h('button.btn.sm', { onclick: () => setZoom(zoom / 1.3) }, 'Zoom out'), h('button.btn.sm', { onclick: () => swap(undo, redo) }, 'Undo'), h('button.btn.sm', { onclick: () => swap(redo, undo) }, 'Redo'), h('button.btn.sm', { onclick: () => { push(); markHopos(ns(), RULES.expert.hopo); } }, 'Auto hammer-ons'));
  top();
  el.append(h('section.panel', {}, h('h3', {}, `Edit “${rec.title}”`), pane, bar, cv, info, h('p.dim', {}, 'Click to add a note, click it again to remove it. Drag right while adding for a sustain. Hover and press H for a hammer-on. Space plays, the wheel scrolls, and a click on the ruler or the strip below moves the playhead.'), h('div.acts', {}, pb, h('button.btn', { onclick: save }, 'Save'), leave)));
  app.editor = { charts, get diff() { return diff; }, xOf, yOf, get cur() { return cur; } }; // used by the tests
  if (rec.kind === 'audio') decoded(rec).then((b) => { const d = b.getChannelData(0), n = Math.ceil(b.duration * 100), s = b.sampleRate / 100; peaks = new Float32Array(n); for (let i = 0; i < n; i++) { let v = 0; for (let q = Math.floor(i * s); q < (i + 1) * s; q += 4) v = Math.max(v, Math.abs(d[q] || 0)); peaks[i] = v; } }).catch((e) => toast(e.message));
  draw();
  return () => { dead = true; cancelAnimationFrame(raf); removeEventListener('keydown', key); document.removeEventListener('visibilitychange', vis); tr?.dispose(); try { tr?.player?.destroy(); } catch { /* gone */ } };
}
