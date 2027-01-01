// Pick a note design. Every card is the real highway running the same short loop.
import { h } from './dom.js';
import { settings, setSetting, TOUCH } from '../core/store.js';
import { Highway } from '../render/highway.js';
import { STYLES, noteSprite } from '../render/notes.js';
import { getSong } from '../songs/arranger.js';

// [beat, lanes, sustain beats, hammer-on, star power]
const LOOP = [[0, 1], [0.5, 2], [1, 4], [1.5, 8], [2, 3], [2.5, 4], [3, 8, 0.8], [3.5, 1], [4, 2, 0, 1], [4.5, 4, 0, 1], [5, 8, 0, 1], [5.5, 5], [6, 1, 0, 0, 1], [6.5, 4, 0, 0, 1], [7, 10, 0, 0, 1], [7.5, 4]];
const BEAT = 0.55, LEN = 8;

export function notesScreen(app, el) {
  const cards = [], tap = settings.input === 'tap', legend = h('div.legend'), name = h('span');
  const pick = (id) => { setSetting('noteStyle', id); setSetting('stylePicked', true); show(); };
  const show = () => {
    for (const c of cards) c.el.setAttribute('aria-checked', String(c.id === settings.noteStyle)); name.textContent = STYLES[settings.noteStyle].name;
    const kinds = [['Note', {}, 0], !tap && ['Hammer-on: no strum', { hopo: true }, 3], ['Star power', { star: true }, 1]].filter(Boolean);
    legend.replaceChildren(...kinds.map(([t, o, l]) => h('figure', {}, noteSprite(settings.noteStyle, l, o), h('figcaption', {}, t))));
  };
  const grid = h('div.looks', { role: 'radiogroup', 'aria-label': 'Note design' });
  for (const [id, s] of Object.entries(STYLES)) {
    const cv = h('canvas', { 'aria-hidden': 'true' }), hw = new Highway(cv); hw.setLanes(4); hw.configure({ style: id, layout: 'demo', reduced: true });
    const b = h('button.look', { type: 'button', role: 'radio', 'data-id': id, onclick: () => pick(id) }, cv, h('b', {}, s.name), h('small', {}, s.blurb)); cards.push({ id, el: b, cv, hw }); grid.append(b);
  }
  el.append(h('section.panel', {}, h('h3', {}, 'Pick a note design'), grid, legend,
    h('div.acts', {}, h('button.btn.main', { onclick: () => { setSetting('stylePicked', true); app.play({ song: getSong('ode'), diff: TOUCH ? 'easy' : settings.diff, auto: false, practice: null, back: () => app.go('notes') }); } }, 'Play with ', name), h('button.btn', { onclick: () => { setSetting('stylePicked', true); app.go('setlist'); } }, 'Go to the songs'))));
  show();

  let raf = 0, last = performance.now(); const t0 = last, beats = Array.from({ length: LEN * 3 }, (_, i) => (i - LEN) * BEAT);
  const notes = [-1, 0, 1].flatMap((k) => LOOP.map(([b, m, d = 0, hopo = 0, sp = 0]) => ({ t: (b + k * LEN) * BEAT, m, d: d * BEAT, h: !!hopo, sp: sp ? 0 : -1, state: 0, held: 0 })));
  const draw = (p) => {
    raf = requestAnimationFrame(draw); const dt = (p - last) / 1000; last = p;
    const t = settings.reduced ? -0.25 : ((p - t0) / 1000) % (LEN * BEAT);
    for (const c of cards) { const w = c.cv.clientWidth, H = c.cv.clientHeight; if (!w) continue; if (c.hw.w !== w || c.hw.h !== H) c.hw.resize(w, H);
      let held = 0; const ns = notes.filter((n) => n.t + n.d > t - 0.02 && n.t < t + 2).map((n) => { const on = n.t <= t; if (on || n.t - t < 0.04) held |= n.m; return on ? { ...n, state: 1, holding: n.d > 0, held: t } : n; });
      c.hw.draw({ t, notes: ns, span: 1.15, held, beats, bpb: 4, spOn: false, whammy: 0, dt, tap }); }
  };
  raf = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(raf);
}
