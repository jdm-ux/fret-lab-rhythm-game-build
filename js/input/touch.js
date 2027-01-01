// Fingers on the lanes. Every finger owns the lane it landed on until it lifts, so chords
// and sustains work; moving a held finger up or down is the whammy bar.
import { eventTime } from './input.js';

export function attachTouch(app, area) {
  const fingers = new Map(); // pointerId -> { lane, y }
  const send = (a) => app.input.handler?.(a);
  area.addEventListener('pointerdown', (e) => {
    const g = app.game; if (e.pointerType === 'mouse' || !g || (g.mode !== 'tap' && g.mode !== 'drum') || e.target.closest('button, .card')) return;
    const r = area.getBoundingClientRect();
    if (g.mode === 'drum') { const y = e.clientY - r.top; if (y >= g.hw.padTop) { e.preventDefault(); send({ type: 'drum', ...g.hw.kindAt(e.clientX - r.left, y), time: eventTime(e) }); } return; }
    if (e.clientY - r.top < r.height * 0.4) return;
    e.preventDefault(); const lane = app.highway.laneAt(e.clientX - r.left), held = [...fingers.values()].some((f) => f.lane === lane), time = eventTime(e);
    if (held) send({ type: 'fret', lane, down: false, time }); // second finger on one lane: a fresh tap
    fingers.set(e.pointerId, { lane, y: e.clientY }); send({ type: 'fret', lane, down: true, time });
  });
  const up = (e) => {
    const f = fingers.get(e.pointerId); if (!f) return; fingers.delete(e.pointerId); const time = eventTime(e);
    if (![...fingers.values()].some((q) => q.lane === f.lane)) send({ type: 'fret', lane: f.lane, down: false, time });
    send({ type: 'whammy', value: 0, time });
  };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  addEventListener('pointermove', (e) => { const f = fingers.get(e.pointerId); if (f) { const d = Math.abs(e.clientY - f.y); send({ type: 'whammy', value: d < 12 ? 0 : Math.min(1, (d - 12) / 60), time: eventTime(e) }); } });
  area.addEventListener('contextmenu', (e) => e.preventDefault());
}
