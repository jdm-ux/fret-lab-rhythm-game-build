// App shell: navigation between the menu, the game and the results.
import { h, $, toast } from './ui/dom.js';
import { settings, setSetting, TOUCH, EMBEDDED } from './core/store.js';
import { audio } from './audio/engine.js';
import { Stage } from './render/stage.js';
import { Highway } from './render/highway.js';
import { Input } from './input/input.js';
import { connectedPads, mapFor } from './input/gamepad.js';
import { Game } from './ui/play.js';
import { setlistScreen, resultsScreen } from './ui/songs.js';
import { audioScreen } from './ui/myaudio.js';
import { youtubeScreen } from './ui/ytstudio.js';
import { settingsScreen } from './ui/settings.js';
import { notesScreen } from './ui/notes.js';
import { Duel, duelSetup, duelResults } from './ui/duel.js';
import { setupOffline, installButton } from './ui/install.js';
import { keepSteady } from './ui/steady.js';
import { attachTouch } from './input/touch.js';
import { beatAt } from './core/tempo.js';

await document.fonts?.ready.catch(() => {});
await Promise.all(['40px "Permanent Marker"', '700 30px "Barlow Condensed"'].map((f) => document.fonts.load(f).catch(() => {})));

const TABS = [['setlist', 'Setlist', setlistScreen], ['audio', 'My Audio', audioScreen], ['youtube', 'YouTube', youtubeScreen], ['notes', 'Notes', notesScreen], ['settings', 'Settings', settingsScreen]];

let still = null; // lets the playfield refit once play stops
export const app = {
  stage: new Stage($('#stage')), highway: new Highway($('#highway')), input: new Input(), game: null, cleanup: null, tab: null,

  /** Show a menu tab. `arg` is handed to the screen (for example a song to select). */
  go(tab, arg) {
    this.cleanup?.(); this.cleanup = null; this.tab = tab; this.input.handler = null;
    $('#play').hidden = true; document.body.className = 'in-menu';
    const body = h('div.body'), t = TABS.find((x) => x[0] === tab);
    $('#menu').hidden = false;
    $('#menu').replaceChildren(h('header', {}, h('h1', {}, 'Fret Lab'), h('nav', {}, TABS.map(([id, name]) => h('button', { 'aria-current': id === tab ? 'page' : undefined, onclick: () => this.go(id) }, name))), this.padBadge = h('button.pad', { hidden: true, onclick: () => this.go('settings', 'guitar') }), installButton()), body);
    this.cleanup = t[2](this, body, arg) || null; this.showPad(); scrollTo(0, 0);
  },
  /** Replace the menu body with a full page (results, editor, calibration). */
  page(build) {
    this.cleanup?.(); this.cleanup = null; this.input.handler = null; $('#play').hidden = true; document.body.className = 'in-menu'; $('#menu').hidden = false;
    const body = h('div.body.page'); $('#menu').replaceChildren(body); this.cleanup = build(body) || null; scrollTo(0, 0);
  },
  showPad() { const p = connectedPads()[0], b = this.padBadge; if (!b) return; b.hidden = !p; if (p) b.textContent = mapFor(p) ? 'Guitar ready' : 'Controller found: set it up'; },

  async play(o) {
    await audio.init();
    if (!audio.running) { toast('Sound is blocked. Click the page once and try again.'); return; }
    this.cleanup?.(); this.cleanup = null; $('#menu').hidden = true; $('#play').hidden = false; $('#play').classList.toggle('yt', o.song.kind === 'youtube'); document.body.className = 'in-game';
    const back = o.back || (() => this.go('setlist', o.song.id));
    const game = (this.game = new Game({ ...o, stage: this.stage, highway: this.highway, input: this.input, onStill: () => still?.(), onNoFail: () => setSetting('noFail', true),
      onExit: () => { this.game = null; back(); },
      onResults: (r, rec) => { this.game = null; this.page((el) => resultsScreen(this, el, { r, rec, o, back })); } }));
    await game.start();
    return game;
  },

  /** Two players. `o` is {song, buffer?, back}; the setup page adds the rest. */
  duelSetup(o) { this.page((el) => duelSetup(this, el, { song: o.song, back: o.back, launch: async (x) => this.duel({ ...o, ...x, buffer: o.getBuffer ? await o.getBuffer() : undefined }) })); },
  async duel(o) {
    await audio.init(); if (!audio.running) { toast('Sound is blocked. Click the page once and try again.'); return; }
    this.cleanup?.(); this.cleanup = null; $('#menu').hidden = true; $('#play').hidden = false; $('#play').classList.remove('yt'); document.body.className = 'in-game';
    const game = (this.game = new Duel({ ...o, app: this, stage: this.stage, input: this.input, onStill: () => still?.(), onExit: () => { this.game = null; this.duelSetup(o); },
      onResults: (r) => { this.game = null; this.page((el) => duelResults(this, el, { r, song: o.song, again: () => this.duel(o), back: o.back })); } }));
    await game.start(); return game;
  },
};

if (TOUCH) still = keepSteady($('#play'), () => app.game);

// idle backdrop behind the menus
let lastP = performance.now();
(function idle(p = performance.now()) {
  requestAnimationFrame(idle);
  if (app.game || document.hidden) { lastP = p; return; }
  const dt = (p - lastP) / 1000; if (dt < 0.03) return; lastP = p;
  const menuSong = app.preview; const beat = menuSong ? beatAt(menuSong.beats, menuSong.time()) : p / 800;
  app.stage.reduced = settings.reduced; app.stage.draw({ beat, energy: 0.35, spOn: false, dt, playing: !!menuSong });
  menuPad();
})();

// menus can be driven from the guitar: strum moves, green confirms, red goes back
const navState = {};
function menuPad() {
  if (app.input.handler || app.wizardOpen) return;
  const acts = []; app.input.pad.send = (a) => acts.push(a); app.input.pad.poll(); app.input.pad.send = (a) => app.input.handler?.(a);
  for (const a of acts) {
    const f = [...document.querySelectorAll('#menu button:not([disabled]), #menu input, #menu select')].filter((e) => e.offsetParent), i = f.indexOf(document.activeElement);
    if (a.type === 'strum') f[(i + a.dir + f.length) % f.length]?.focus();
    else if (a.type === 'fret' && a.down && a.lane === 0) document.activeElement?.click?.();
    else if (a.type === 'fret' && a.down && a.lane === 1) $('[data-back]')?.click();
  }
}

addEventListener('gamepadconnected', () => { app.showPad(); if (!app.game) toast('Controller connected.'); });
addEventListener('gamepaddisconnected', (e) => { app.input.pad.unplug(e.gamepad?.index); app.showPad(); if (app.game?.state === 'playing') app.game.pause('The guitar was disconnected'); });
audio.setVolume(settings.volume);

// The browser only lets sound start after a click or key press.
const wake = () => { audio.init(); removeEventListener('pointerdown', wake); removeEventListener('keydown', wake); };
addEventListener('pointerdown', wake); addEventListener('keydown', wake);

// Clicking inside YouTube's frame would swallow the keyboard; take focus back right away.
addEventListener('blur', () => setTimeout(() => { if (document.activeElement?.tagName === 'IFRAME') { document.activeElement.blur(); window.focus(); } }, 0));

window.FretLab = { app, audio, settings }; // handy in the console, used by the tests
document.documentElement.classList.toggle('touch', TOUCH);
attachTouch(app, $('#area'));
setupOffline();
// On a shared link, start by choosing a note design; after that, straight to the songs.
app.go(EMBEDDED && !settings.stylePicked ? 'notes' : 'setlist');
