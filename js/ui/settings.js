// Settings: play options, key remapping and test, calibration, guitar wizard.
import { h, $, toggle, slider, toast, ms } from './dom.js';
import { settings, setSetting, DEFAULT_KEYS, TOUCH } from '../core/store.js';
import { audio } from '../audio/engine.js';
import { keyName, eventTime } from '../input/input.js';
import { installPage } from './install.js';
import { COLORS } from '../render/highway.js';
import { CONTROLS, OPTIONAL, connectedPads, mapFor, saveMap, Detector, GuitarReader, level, isOn } from '../input/gamepad.js';

const LANE = ['Green', 'Red', 'Yellow', 'Blue', 'Orange'];
const PAGES = [['play', 'Gameplay'], ['keys', 'Keyboard'], ['calibrate', 'Calibration'], ['guitar', 'Guitar setup'], ['install', 'Install']];

export function settingsScreen(app, el, page = 'play') {
  let clean = null; const main = h('div'), side = h('div.side');
  const show = (id) => { clean?.(); main.replaceChildren(); for (const b of side.children) b.toggleAttribute('aria-current', b.dataset.id === id); clean = { play, keys, calibrate, guitar, install: installPage }[id](app, main) || null; };
  for (const [id, n] of PAGES) if (!(TOUCH && id === 'keys')) side.append(h('button', { 'data-id': id, onclick: () => show(id) }, n));
  el.append(h('div.setgrid', {}, side, main)); show(page);
  return () => clean?.();
}

function play(app, el) {
  const S = (k) => (v) => setSetting(k, v);
  el.append(h('section.panel', {}, h('h3', {}, 'Gameplay'),
    slider('Note speed', { min: 1, max: 10, step: 0.5, value: settings.noteSpeed, on: S('noteSpeed') }),
    slider('Volume', { min: 0, max: 100, step: 5, value: settings.volume * 100, fmt: (v) => v + '%', on: (v) => { setSetting('volume', v / 100); audio.setVolume(v / 100); } }),
    toggle('No-fail', settings.noFail, S('noFail'), 'The show goes on even if the rock meter empties. Easy never fails either way.'),
    toggle('Automatic star power', settings.autoStar, S('autoStar'), 'A clean streak fills the star and it goes off by itself. Turn this off to save it up and trigger it yourself.'),
    toggle('Crowd sounds', settings.crowd, S('crowd')),
    toggle('Drum hit sounds', settings.drumSound, S('drumSound'), 'Turn this off if Bluetooth headphones make your drum sound late.'),
    toggle('Clank on a wrong strum', settings.missSound, S('missSound')),
    h('div.acts', {}, h('button.btn', { onclick: () => app.go('notes') }, 'Change note design')),
    h('h3', {}, 'Comfort'),
    toggle('Reduced flash', settings.reduced, S('reduced'), 'No strobing beams, shaking or pyro, and softer hit effects.'),
    toggle('Letters on notes', settings.symbols, S('symbols'), 'Marks each lane G R Y B O so you don’t have to rely on color.'),
    toggle('Left-handed lanes', settings.lefty, S('lefty'), 'Mirrors the highway.')));
}

/* ---------- keyboard ---------- */
const BINDS = [['Frets + strum', [['fret0', 'Green fret'], ['fret1', 'Red fret'], ['fret2', 'Yellow fret'], ['fret3', 'Blue fret'], ['fret4', 'Orange fret'], ['strum', 'Strum'], ['star', 'Star power']]],
  ['No strum', [['tap0', 'Green'], ['tap1', 'Red'], ['tap2', 'Yellow'], ['tap3', 'Blue'], ['tap4', 'Orange'], ['tapStar', 'Star power']]], ['Both', [['whammy', 'Whammy'], ['pause', 'Pause']]],
  ['Drums', [['drum0', 'Left rim'], ['drum1', 'Left center'], ['drum2', 'Right center'], ['drum3', 'Right rim'], ['drumStar', 'Drum star power']]],
  ['Two players', [1, 2].flatMap((p) => [...['green', 'red', 'yellow', 'blue', 'orange'].map((c, l) => [`p${p}fret${l}`, `Player ${p} ${c}`]), [`p${p}star`, `Player ${p} star power`]])]];

function keys(app, el) {
  let waiting = null; const map = h('section.panel');
  const draw = () => map.replaceChildren(h('h3', {}, 'Key bindings'), h('p.dim', {}, 'Click a key, then press the new one. Esc cancels.'), ...BINDS.flatMap(([t, list]) => [h('b', {}, t), h('div.keymap', {}, list.map(([id, n]) => h('div', {}, n, h('button', { class: waiting === id ? 'wait-key' : '', 'aria-label': `Change key for ${n}`, onclick: () => { waiting = id; draw(); } }, waiting === id ? 'Press a key' : settings.keys[id].map(keyName).join(' / ')))))]),
    h('div.acts', {}, h('button.btn.sm', { onclick: () => { setSetting('keys', structuredClone(DEFAULT_KEYS)); draw(); test(); } }, 'Reset to defaults')));
  const capture = (e) => {
    if (!waiting) return; e.preventDefault(); e.stopPropagation();
    const code = e.code || e.key; if (code === 'Escape' && waiting !== 'pause') { waiting = null; draw(); return; } if (!code || code === 'Unidentified') return;
    const k = structuredClone(settings.keys), group = BINDS.find((b) => b[1].some((x) => x[0] === waiting))[1].map((x) => x[0]), rivals = waiting === 'whammy' ? Object.keys(k).filter((x) => !/^(p[12]|drum)/.test(x)) : waiting === 'pause' ? Object.keys(k) : /^(p[12]|drum)/.test(waiting) ? [...group, 'pause'] : [...group, 'whammy', 'pause'];
    const clash = rivals.find((r) => r !== waiting && k[r].includes(code));
    if (clash) { k[clash] = k[clash].filter((c) => c !== code); if (!k[clash].length) k[clash] = [k[waiting][0]]; toast(`${keyName(code)} was in use, so the two keys swapped.`); }
    k[waiting] = [code]; setSetting('keys', k); waiting = null; draw(); test();
  };
  addEventListener('keydown', capture, true);

  // Key test: many keyboards cannot report some 3-key groups plus Enter at the same time.
  const box = h('section.panel'), down = new Set(), triples = []; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) for (let c = b + 1; c < 5; c++) triples.push([a, b, c]);
  let ok = new Set(), cells, lamps, strum, note;
  const test = () => {
    ok = new Set(); cells = triples.map((t) => h('span', {}, t.map((l) => keyName(settings.keys['fret' + l][0])).join(' + '))); lamps = LANE.map((_, l) => h('i', { style: { '--c': COLORS[l] } }, keyName(settings.keys['fret' + l][0]))); strum = h('i', { style: { '--c': '#eadfc8' } }, keyName(settings.keys.strum[0])); note = h('p.dim', {}, 'Nothing pressed yet.');
    box.replaceChildren(h('h3', {}, 'Key test'), h('p', {}, 'Some keyboards drop keys when three or more are held. Hold each group below and press ', h('kbd', {}, keyName(settings.keys.strum[0])), '. It turns green if your keyboard can play it.'), h('div.frets', {}, lamps, strum), h('div.combos', {}, cells), note, h('p.dim', {}, 'If a group won’t turn green, move the frets to keys on different rows (for example F1–F5, or Q W E R T), or use no-strum mode.'));
  };
  const onKey = (dn) => (e) => {
    if (waiting || /^(INPUT|SELECT)$/.test(e.target.tagName)) return; const k = settings.keys, used = [...Array(5)].map((_, l) => k['fret' + l].includes(e.code)).concat(k.strum.includes(e.code)); if (!used.includes(true)) return; e.preventDefault(); if (dn) down.add(e.code); else down.delete(e.code);
    const held = [0, 1, 2, 3, 4].filter((l) => k['fret' + l].some((c) => down.has(c))), st = k.strum.some((c) => down.has(c)); lamps.forEach((x, l) => x.classList.toggle('on', held.includes(l))); strum.classList.toggle('on', st);
    if (dn && st && held.length === 3) { const i = triples.findIndex((t) => t.join() === held.join()); ok.add(i); cells[i].classList.add('ok'); }
    note.textContent = ok.size === 10 ? 'All ten groups work. This keyboard can play everything.' : `Seeing ${held.length + (st ? 1 : 0)} keys at once. ${ok.size} of 10 groups confirmed.`;
  };
  const kd = onKey(true), ku = onKey(false), bl = () => down.clear(); addEventListener('keydown', kd); addEventListener('keyup', ku); addEventListener('blur', bl);
  draw(); test(); el.append(map, box);
  return () => { removeEventListener('keydown', capture, true); removeEventListener('keydown', kd); removeEventListener('keyup', ku); removeEventListener('blur', bl); };
}

/* ---------- calibration ---------- */
export function trimmedMean(a) { const s = [...a].sort((x, y) => x - y), k = Math.floor(s.length * 0.2), m = s.slice(k, s.length - k || undefined); return m.reduce((p, q) => p + q, 0) / (m.length || 1); }
export const spread = (a) => { const m = trimmedMean(a); return Math.sqrt(trimmedMean(a.map((x) => (x - m) ** 2))); };

function calibrate(app, el) {
  const cv = h('canvas.calib', { width: innerWidth < 620 ? 480 : 900, height: 250 }), W = cv.width, K = W < 900 ? 1.3 : 2.4, FS = W < 900 ? 22 : 17, g = cv.getContext('2d'), P = 0.6, NEED = 16;
  let mode = null, taps = [], origin = 0, next = 0, raf = 0, flash = 0;
  const msg = h('p', {}, 'Two separate tests: one for your ears, one for your eyes. ' + (TOUCH ? 'Tap inside the box with your finger.' : 'Use the key, button or strum bar you will play with.'));
  const fmt = (v) => `${v > 0 ? '+' : ''}${v} ms`;
  const sA = slider('Audio offset', { min: -200, max: 400, step: 1, value: Math.round(settings.audioOffset * 1000), fmt, on: (v) => setSetting('audioOffset', v / 1000) });
  const sV = slider('Video offset', { min: -100, max: 250, step: 1, value: Math.round(settings.videoOffset * 1000), fmt, on: (v) => setSetting('videoOffset', v / 1000) });
  const lat = () => (settings.useReported ? audio.reportedLatency : 0);
  // Beat position. Hearing test: shifted by known latency. Seeing test: raw clock.
  const now = (perf) => audio.clock.toCtx(perf) - origin - (mode === 'audio' ? lat() : 0);
  const start = async (m) => { await audio.init(); mode = m; taps = []; origin = audio.ctx.currentTime + 0.6; next = 0; msg.textContent = m === 'audio' ? 'Close your eyes if it helps. Tap along with the clicks.' : 'The sound is off. Tap each time the marker crosses the line.'; document.activeElement?.blur(); app.calibrationOrigin = origin; };
  const stop = (text) => { mode = null; if (text) msg.textContent = text; };
  const tap = (perf) => {
    if (!mode) return; const t = now(perf), b = Math.round(t / P), d = t - b * P; flash = 1; if (b < 4) return; taps.push(d);
    if (taps.length < NEED) return;
    const mean = trimmedMean(taps), sd = spread(taps), which = mode;
    if (sd > 0.045) { stop(`Those taps were spread out (±${ms(sd)}), so nothing was changed. Try once more.`); return; }
    // Mean tap error is audio latency + input latency; both belong in one number because both delay a hit equally.
    if (which === 'audio') { const v = Math.max(-0.2, Math.min(0.4, mean)); setSetting('audioOffset', v); sA.set(Math.round(v * 1000)); } else { const v = Math.max(-0.1, Math.min(0.25, mean)); setSetting('videoOffset', v); sV.set(Math.round(v * 1000)); }
    stop(`${which === 'audio' ? 'Audio' : 'Video'} offset saved: ${ms(mean)} (your taps varied by ±${ms(sd)}).`);
  };
  const draw = () => {
    raf = requestAnimationFrame(draw); if (audio.ctx) audio.clock.sample();
    if (mode === 'audio' || mode === 'check') while (origin + next * P < audio.ctx.currentTime + 0.3) { audio.click(origin + next * P, next % 4 === 0); next++; }
    g.fillStyle = '#0d0c0b'; g.fillRect(0, 0, W, 250); flash = Math.max(0, flash - 0.07);
    const x0 = W / 2; g.fillStyle = `rgb(${234 - flash * 20},${223 - flash * 90},${200 - flash * 140})`; g.fillRect(x0 - 3, 30, 6, 130);
    if (mode === 'video' || mode === 'check') { const t = mode === 'check' ? audio.clock.toCtx() - origin - lat() - settings.audioOffset + settings.videoOffset : audio.clock.toCtx() - origin; for (let b = Math.floor(t / P) - 1; b < t / P + 3; b++) { if (b < 0) continue; const x = x0 + (b * P - t) * 420; g.fillStyle = COLORS[((b % 4) + 4) % 4]; g.globalAlpha = x < x0 - 4 ? 0.3 : 1; g.beginPath(); g.arc(x, 95, 24, 0, 7); g.fill(); } g.globalAlpha = 1; }
    else if (mode === 'audio') { g.fillStyle = '#a89b86'; g.font = '600 26px "Barlow Condensed"'; g.textAlign = 'center'; g.fillText(TOUCH ? 'Listen and tap here' : 'Listen and tap', x0, 110); }
    // where your taps landed, -150..150 ms
    g.strokeStyle = '#574d43'; g.beginPath(); g.moveTo(x0 - 150 * K, 205); g.lineTo(x0 + 150 * K, 205); g.stroke(); g.fillStyle = '#a89b86'; g.font = `500 ${FS}px "Barlow Condensed"`; g.textAlign = 'center'; for (const q of [-150, -75, 0, 75, 150]) { g.fillRect(x0 + q * K - 0.5, 199, 1, 12); g.fillText(q ? `${q} ms` : 'on the beat', x0 + q * K, 234); }
    for (const d of taps) { g.fillStyle = '#d0a548'; g.globalAlpha = 0.7; g.fillRect(x0 + Math.max(-160, Math.min(160, d * 1000)) * K - 1.5, 184, 3, 20); g.globalAlpha = 1; }
    if (mode && mode !== 'check') { g.textAlign = 'right'; g.fillText(`${taps.length} / ${NEED}`, W - 16, 26); }
  };
  const key = (e) => { if (!mode || e.repeat || e.code === 'Tab') return; e.preventDefault(); if (e.code === 'Escape') { stop('Stopped.'); return; } tap(eventTime(e)); };
  const ptr = (e) => tap(eventTime(e));
  addEventListener('keydown', key, true); cv.addEventListener('pointerdown', ptr);
  app.input.handler = (a) => { if (a.pad && (a.type === 'strum' || (a.type === 'fret' && a.down))) tap(a.time); }; app.input.pad.fast(true);
  el.append(h('section.panel', {}, h('h3', {}, 'Calibration'), msg, cv,
    h('div.acts', {}, h('button.btn.main', { onclick: () => start('audio') }, '1. Test hearing'), h('button.btn.main', { onclick: () => start('video') }, '2. Test seeing'), h('button.btn', { onclick: () => (mode === 'check' ? stop('Stopped.') : start('check').then(() => { msg.textContent = 'Each marker should cross the line exactly when you hear the click.'; })) }, 'Play both to check')),
    h('h3', {}, 'Fine tuning'), sA, sV, toggle('Use the delay my browser reports', settings.useReported, (v) => setSetting('useReported', v), 'Helps when you switch between speakers and Bluetooth. The audio offset is added on top.'),
    h('p.dim', {}, 'Raise the audio offset if your hits are judged late. Raise the video offset if notes look late compared with the music.')));
  draw();
  return () => { cancelAnimationFrame(raf); removeEventListener('keydown', key, true); app.input.handler = null; app.input.pad.fast(false); };
}

/* ---------- guitar wizard ---------- */
const PROMPT = { fret0: 'Press the green fret', fret1: 'Press the red fret', fret2: 'Press the yellow fret', fret3: 'Press the blue fret', fret4: 'Press the orange fret', strumUp: 'Strum up', strumDown: 'Strum down', whammy: 'Push the whammy bar all the way in, let go, and repeat', tilt: 'Tilt the neck straight up, then bring it back down', star: 'Press the button you want for star power', pause: 'Press the button you want for pause' };
const SHORT = { strumUp: 'strum up', strumDown: 'strum down', whammy: 'whammy', tilt: 'tilt', star: 'star power', pause: 'pause' }; const nameOf = (c) => SHORT[c] || `the ${LANE[c.slice(-1)].toLowerCase()} fret`;

function guitar(app, el) {
  const box = h('section.panel'); let raf = 0, step = -1, map = {}, det = null, waitRelease = false, pad0 = null, info = '', sent = {}; app.wizardOpen = true;
  const reader = new GuitarReader((a) => { sent[a.type] = performance.now(); });
  const pad = () => connectedPads().find((p) => p.index === pad0) || connectedPads()[0];
  const lampsFor = (p, m) => { const L = LANE.map((n, l) => h('i', { style: { '--c': COLORS[l] } })); return { el: h('div.frets', {}, L), up: () => L.forEach((x, l) => x.classList.toggle('on', isOn(p(), m['fret' + l], m))) }; };
  let live = null;
  const home = () => {
    step = -1; live = null; const p = pad();
    if (!p) { box.replaceChildren(h('h3', {}, 'Guitar setup'), h('p', {}, 'Connect your guitar, then press any button on it. Browsers hide controllers until you do.'), h('p.dim', {}, 'A Wii guitar needs an adapter or driver that presents it as a normal game controller (many show up as an “Xbox 360 Controller”). If nothing happens, check that your system’s own controller settings see it first.')); return; }
    pad0 = p.index; const m = mapFor(p);
    if (!m) { box.replaceChildren(h('h3', {}, 'Guitar setup'), h('p', {}, h('b', {}, p.id)), h('p', {}, 'Found it. The next steps take about a minute: press each control once so Fret Lab learns what it does. Hold the guitar the way you play while you do this.'), h('div.acts', {}, h('button.btn.main', { onclick: begin }, 'Start setup'))); return; }
    const L = lampsFor(pad, m), wh = h('progress', { max: 1, value: 0 }), st = h('p', { style: { 'font-size': '19px' } }, 'Play something to check it.'); reader.enabled = true;
    box.replaceChildren(h('h3', {}, 'Your guitar is ready'), h('p.dim', {}, p.id), L.el, h('label.slider', {}, 'Whammy', wh, h('span')), st, h('div.acts', {}, h('button.btn', { onclick: begin }, 'Run setup again'), h('button.btn', { onclick: () => { const q = { ...settings.pads }; delete q[p.id]; setSetting('pads', q); home(); } }, 'Forget this guitar')));
    live = () => { L.up(); wh.value = level(pad(), m.whammy); reader.poll(); const now = performance.now(), on = Object.entries(sent).filter(([k, t]) => now - t < 350 && k !== 'fret' && k !== 'whammy').map(([k]) => ({ strum: 'Strum', star: 'Star power', pause: 'Pause' })[k]); if (on.length) st.textContent = on.join(', '); };
  };
  const begin = () => { map = {}; step = 0; info = ''; arm(); };
  const arm = () => { det = null; waitRelease = true; page(); };
  const page = () => {
    const c = CONTROLS[step], lit = LANE.map((_, l) => h('i', { class: l < step || (step > 4) ? 'on' : '', style: { '--c': COLORS[l], outline: l === step ? '4px solid #fff' : 'none' } }));
    box.replaceChildren(h('div.wiz', {}, h('p.dim', {}, `Step ${step + 1} of ${CONTROLS.length}`), h('h3', {}, PROMPT[c]), h('div.frets', {}, lit), h('p', { role: 'status' }, info || ' '), h('div.acts', {}, step > 0 && h('button.btn', { onclick: () => { step--; delete map[CONTROLS[step]]; info = ''; arm(); } }, 'Back'), OPTIONAL.has(c) && h('button.btn', { onclick: () => { map[c] = null; advance(`Skipped ${nameOf(c)}.`); } }, c === 'tilt' || c === 'whammy' ? 'My guitar has none / skip' : 'Skip'), h('button.btn', { onclick: home }, 'Cancel'))));
  };
  const advance = (text) => { info = text; step++; if (step >= CONTROLS.length) { saveMap(pad(), map); toast('Guitar mapping saved.'); home(); return; } arm(); };
  // "released" means every button is up; axes may rest anywhere
  const quiet = (p) => p.buttons.every((b) => b.value < 0.3) && Object.entries(map).every(([k, c]) => !c || c.k !== 'a' || k === 'whammy' || k === 'tilt' || !isOn(p, c, map));
  let quietSince = 0;
  const loop = () => {
    raf = requestAnimationFrame(loop); const p = pad();
    if (!p) { if (live || step >= 0) { info = ''; home(); } return; }
    if (step < 0) { if (!live && !box.querySelector('.btn')) home(); live?.(); return; }
    const now = performance.now();
    if (waitRelease) { if (!quiet(p)) { quietSince = now; return; } if (now - quietSince < 250) return; waitRelease = false; det = new Detector(CONTROLS[step], map); }
    const r = det.feed(p, now); if (!r) return; const c = CONTROLS[step];
    if (r.clash) { info = `That one is already ${nameOf(r.clash)}. Try another.`; arm(); } else { map[c] = r.control; advance(`Got ${nameOf(c)}.`); }
  };
  const onPad = () => step < 0 && home(); addEventListener('gamepadconnected', onPad); addEventListener('gamepaddisconnected', onPad);
  el.append(box); home(); loop();
  return () => { cancelAnimationFrame(raf); app.wizardOpen = false; removeEventListener('gamepadconnected', onPad); removeEventListener('gamepaddisconnected', onPad); };
}
