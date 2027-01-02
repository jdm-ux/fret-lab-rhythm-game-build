// Turns keyboard and guitar signals into the same actions:
//   {type:'fret', lane, down} {type:'strum'} {type:'star'} {type:'whammy', value} {type:'pause'}
// each stamped with the performance time at which it actually happened.
import { settings } from '../core/store.js';
import { GuitarReader } from './gamepad.js';

export class Input {
  constructor() {
    this.handler = null; this.down = new Set(); this.whammyKey = false;
    this.pad = new GuitarReader((a) => this.#send(a));
    addEventListener('keydown', (e) => this.#key(e, true));
    addEventListener('keyup', (e) => this.#key(e, false));
    addEventListener('blur', () => this.releaseKeys()); document.addEventListener('visibilitychange', () => document.hidden && this.releaseKeys());
  }
  #send(a) { this.handler?.(a); }
  /** Actions bound to a physical key in the current input mode. */
  actionsFor(code) {
    const out = [];
    for (const [name, codes] of Object.entries(settings.keys)) {
      if (!codes.includes(code)) continue;
      const shared = /^p[12]/.test(name); if (shared || this.duel) { if (this.duel && (shared || name === 'pause')) out.push(name); continue; }
      const style = /^(tap|drum)/.exec(name)?.[1] || 'strum', now = this.style || settings.input;
      if (name === 'pause' || (name === 'whammy' ? now !== 'drum' : style === now)) out.push(name);
    }
    return out;
  }
  #key(e, down) {
    if (!down && !this.down.delete(e.code)) return; // a release always counts, even with Alt held or between songs
    if (down && (!this.handler || e.ctrlKey || e.metaKey || e.altKey)) return;
    if (down && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target?.tagName)) return;
    const acts = this.actionsFor(e.code);
    if (!acts.length) return;
    e.preventDefault();
    if (down) { if (e.repeat || this.down.has(e.code)) return; this.down.add(e.code); }
    const time = eventTime(e);
    for (const a of acts) {
      const two = /^p([12])(fret|star)(\d?)$/.exec(a);
      if (two) { const player = Number(two[1]) - 1; if (two[2] === 'fret') this.#send({ type: 'fret', player, lane: Number(two[3]), down, time }); else if (down) this.#send({ type: 'star', player, time }); }
      else if (/^(fret|tap)\d$/.test(a)) this.#send({ type: 'fret', lane: Number(a.slice(-1)), down, time });
      else if (/^drum\d$/.test(a)) { const i = Number(a[4]); if (down) this.#send({ type: 'drum', kind: i === 0 || i === 3 ? 1 : 0, hand: i < 2 ? 0 : 1, time }); }
      else if (a === 'whammy') this.#send({ type: 'whammy', value: down ? 1 : 0, time });
      else if (down) this.#send({ type: /Star$/.test(a) ? 'star' : a, time });
    }
  }
  releaseKeys() { const time = performance.now(); for (const c of this.down) for (const a of this.actionsFor(c)) if (/^(fret|tap)\d$/.test(a)) this.#send({ type: 'fret', lane: Number(a.slice(-1)), down: false, time }); else if (/^p[12]fret/.test(a)) this.#send({ type: 'fret', player: Number(a[1]) - 1, lane: Number(a.slice(-1)), down: false, time }); this.down.clear(); this.#send({ type: 'whammy', value: 0, time }); }
}
/** Event timestamps share performance.now()'s clock; fall back if a browser disagrees. */
export function eventTime(e) { const now = performance.now(), t = e.timeStamp; return t > now - 250 && t <= now + 1 ? t : now; }

const NAMES = { Enter: 'Enter', NumpadEnter: 'Num Enter', ShiftRight: 'Right Shift', ShiftLeft: 'Left Shift', Space: 'Space', Escape: 'Esc', Quote: "'", Semicolon: ';', Comma: ',', Period: '.', Slash: '/', Backslash: '\\', BracketLeft: '[', BracketRight: ']', Minus: '-', Equal: '=', Backquote: '`', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', ControlRight: 'Right Ctrl', ControlLeft: 'Left Ctrl', Backspace: 'Backspace', Tab: 'Tab' };
export const keyName = (c) => NAMES[c] || c.replace(/^(Key|Digit)/, '').replace(/^Numpad/, 'Num ');
