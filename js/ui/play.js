// Runs one performance: transport + judging engine + highway + stage + HUD.
import { h, $, pct, starRow } from './dom.js';
import { Engine } from '../core/engine.js';
import { Bot } from '../core/bot.js';
import { Adaptive, startLevel } from '../core/adaptive.js';
import { DrumEngine, DrumBot, drumChart } from '../core/drum.js';
import { beatAt } from '../core/tempo.js';
import { settings, setSetting, spanOf, saveScore, scoreDiff, TOUCH } from '../core/store.js';
import { DIFF_NAMES, LANES } from '../core/chart.js';
import { audio } from '../audio/engine.js';
import { SynthTransport, BufferTransport } from '../audio/transport.js';
import { YouTubeTransport } from '../modes/youtube.js';
import { Highway, COLORS } from '../render/highway.js';
import { DrumLane } from '../render/drumlane.js';
import { VENUES } from '../render/stage.js';
import { keyName } from '../input/input.js';

const GRADE = { perfect: ['PERFECT', '#fff6d8'], great: ['GREAT', '#a6f5bf'], good: ['GOOD', '#b3d8ff'] };
const COUNT_IN = 3, RUN_UP = 1.8;

export class Game {
  /** @param o {song, diff, auto, practice:{from,to,speed,loop}|null, buffer, player, stage, input, onExit, onResults, onRetry} */
  constructor(o) {
    Object.assign(this, o);
    this.mode = settings.input; this.rate = o.practice?.speed ?? 1;
    this.root = $('#play'); this.area = $('#area'); this.drums = this.mode === 'drum'; this.hw = this.drums ? new DrumLane($('#highway')) : o.highway;
    this.physical = 0; this.state = 'idle'; this.whammy = 0; this.frames = 0; this.slow = 0; this.avg = 16;
    this.beatLen = (t) => { const b = this.song.beats, i = Math.max(0, Math.min(b.length - 2, Math.floor(beatAt(b, t)))); return b[i + 1] - b[i]; };
    this.stats = { maxDraw: 0, n: 0, maxClock: 0 };
  }

  async start() {
    const { song } = this;
    await audio.init();
    audio.crowdOn = settings.crowd;
    const latency = settings.audioOffset + (settings.useReported ? 0 : -audio.reportedLatency), opt = { rate: this.rate, latency, buffer: this.buffer };
    if (song.kind === 'synth') this.tr = new SynthTransport(song, opt);
    else if (song.kind === 'youtube') { this.tr = new YouTubeTransport(song, { player: this.player, rate: this.rate, latency: settings.audioOffset, onUserPause: () => this.state === 'playing' && this.pause('Paused in the YouTube player') }); this.rate = this.tr.rate; }
    else this.tr = new BufferTransport(song, opt);
    this.from = this.practice ? this.practice.from : -Infinity; this.to = this.practice ? this.practice.to : Infinity;
    this.hw.setLanes(LANES[this.diff]); this.hw.configure({ reduced: settings.reduced, symbols: settings.symbols, lefty: settings.lefty, style: settings.noteStyle, layout: TOUCH && this.mode !== 'strum' ? 'touch' : 'desk', yt: song.kind === 'youtube', wide: song.kind === 'youtube' && innerWidth > innerHeight }); this.hw.reset();
    this.root.classList.toggle('drum', this.drums); if (this.drums && !TOUCH) this.hw.keys = [0, 1, 2, 3].map((i) => keyName(settings.keys['drum' + i][0]));
    this.stage.reduced = settings.reduced; this.stage.reset();
    this.#hud(); this.resize(); this.hw.warm();
    this.input.handler = (a) => this.onInput(a); this.input.pad.fast(true);
    audio.onInterrupted = () => this.state === 'playing' && this.pause('The browser interrupted the sound');
    this.onVis = () => document.hidden && this.state === 'playing' && this.pause('Paused while you were away'); document.addEventListener('visibilitychange', this.onVis);
    this.onSize = () => this.resize(); addEventListener('resize', this.onSize);
    this.newRun();
    this.last = performance.now(); this.raf = requestAnimationFrame((p) => this.frame(p));
  }

  newRun() {
    const E = this.drums ? DrumEngine : Engine, adapt = this.diff === 'adaptive', level = adapt ? startLevel(this.song, settings.adaptLevel) : this.diff;
    this.engine = new E({ song: this.song, notes: this.song.charts[level], diff: level, mode: this.mode, noFail: adapt || settings.noFail || !!this.practice || this.auto, beatLen: this.beatLen, autoStar: settings.autoStar, rate: this.rate, from: this.from, to: this.to, on: (k, d) => this.onEvent(k, d) });
    this.makeBot = () => (this.drums ? new DrumBot(this.engine, this.beatLen) : new Bot(this.engine.notes, this.mode)); this.bot = this.auto ? this.makeBot() : null;
    this.adapt = !adapt ? null : new Adaptive(this.engine, { song: this.song, level, to: this.to, ahead: () => spanOf(settings.noteSpeed) * this.rate * 1.05 + 0.1, chart: (d) => (this.drums ? drumChart(this.song, d) : { notes: this.song.charts[d] }), on: (k, d) => this.onAdapt(k, d) }); this.showLevel(level);
    this.resumeAt = -Infinity; this.muteUntil = -Infinity; this.level = 0; this.dropAt = 0; this.stage.setLevel(0);
    const n = this.engine.total; this.need = [Math.min(30, Math.max(8, Math.round(n * 0.12))), Math.min(80, Math.max(20, Math.round(n * 0.3)))];
    const from = this.practice ? Math.max(-COUNT_IN, this.practice.from - 2 * this.rate) : -COUNT_IN;
    this.tr.start(from); this.state = 'playing'; this.syncHeld(0, from);
    this.hideOverlay();
  }

  resize() { if (TOUCH) this.hw.opt.wide = this.song.kind === 'youtube' && innerWidth > innerHeight; const r = this.area.getBoundingClientRect(); this.hw.resize(r.width, r.height); }
  /** Song time as heard, at a performance.now() moment. */
  time(perf) { return this.tr.time(perf); }

  onInput(a) {
    if (a.type === 'pause') { if (this.state === 'playing') this.pause(); else if (this.state === 'paused') this.resume(); return; }
    if (this.drums && (a.type === 'strum' || a.type === 'fret')) { if (a.type === 'fret' && !a.down) return; a = { type: 'drum', kind: a.lane > 1 ? 1 : 0, hand: (a.lane ?? 0) % 2, time: a.time }; } // a guitar: first two frets center, the rest rim
    if (a.type === 'fret') this.physical = a.down ? this.physical | (1 << a.lane) : this.physical & ~(1 << a.lane);
    if (this.state !== 'playing') return;
    if (this.auto) return;
    const t = this.time(a.time);
    if (t < this.resumeAt - this.engine.win.good) return; // run-up after a pause: nothing counts yet
    this.act(a, t);
  }
  act(a, t) {
    const e = this.engine;
    if (a.type === 'drum') { this.hw.strike(a.kind, a.hand); if (settings.drumSound) audio.drum(a.kind); e.drum(a.kind, a.hand, t); }
    else if (a.type === 'fret') e.fret(a.lane, a.down, t);
    else if (a.type === 'strum') e.strum(t);
    else if (a.type === 'star') e.activateStar(t);
    else if (a.type === 'whammy') { this.whammy = a.value; }
  }
  syncHeld(mask, t) { if (this.drums) return; for (let l = 0; l < 5; l++) { const on = (mask >> l) & 1; if (on !== ((this.engine.held >> l) & 1)) this.engine.fret(l, !!on, t); } }

  onEvent(kind, d) {
    const e = this.engine, hw = this.hw;
    switch (kind) {
      case 'hit': {
        hw.onHit(d.note, d.grade, e.spOn); const [txt, col] = GRADE[d.grade], off = Math.round(d.dt * 1000);
        hw.onGrade(txt, col, d.grade !== 'perfect' ? `${Math.abs(off)} ms ${off < 0 ? 'early' : 'late'}` : '');
        this.tr.setMute(false); this.muteUntil = -Infinity; break;
      }
      case 'miss': hw.onMiss(); hw.onGrade('MISS', '#ff8f84', ''); this.#mute(); break;
      case 'roll': hw.onRoll(d.n); break;
      case 'bigHit': hw.onHit(d.note, 'perfect', e.spOn); hw.onGrade('BOTH HANDS!', '#ffe2a0', ''); break;
      case 'overstrum': this.#mute(); if (settings.missSound) audio.clank(); break;
      case 'sustainDrop': this.#mute(); break;
      case 'comboBreak': if (d.lost >= 25) { this.stage.groan(); audio.crowd('groan', 0.8); } break;
      case 'phrase': audio.crowd('cheer', 0.35); this.stage.hype(0.5); break;
      case 'spReady': this.el.sp.classList.add('ready'); break;
      case 'spStart': audio.swell(); audio.crowd('cheer', 1); this.stage.hype(1); if (this.level === 2) this.stage.blast(); break;
      case 'fail': this.fail(); break;
    }
  }
  #mute() { if (this.drums) return; this.tr.setMute(true); this.muteUntil = this.time(performance.now()) + 0.9 * this.rate; }

  frame(perf) {
    if (this.state === 'dead') return;
    this.raf = requestAnimationFrame((p) => this.frame(p));
    const now = performance.now(), dt = Math.min(0.25, (now - this.last) / 1000); this.last = now;
    if (Math.abs(perf - now) > 50) perf = now;
    this.avg += (dt * 1000 - this.avg) * 0.05; this.frames++;
    if (!this.input.pad.timer) this.input.pad.poll();
    let t = this.lastT ?? 0;
    const e = this.engine;
    if (this.state === 'playing') {
      this.tr.tick(now); t = this.time(perf); this.lastT = t;
      this.#stalled(this.tr.stalled);
      if (this.resumeAt > -Infinity && t >= this.resumeAt) { if (!this.auto) this.syncHeld(this.physical, this.resumeAt); this.resumeAt = -Infinity; }
      if (!this.tr.stalled && this.resumeAt === -Infinity) {
        if (this.bot) { this.bot.advance(t, (x) => this.act(x.a || { type: x.type === 'strum' ? 'strum' : 'fret', lane: x.lane, down: x.type === 'down' }, x.t)); if (e.sp >= 0.5 && e.nextNote) e.activateStar(t); }
        e.whammy = this.whammy = this.bot ? (e.sustains.length ? 0.5 + 0.5 * Math.sin(t * 12) : 0) : this.whammy;
        e.update(t); if (this.adapt?.update(t) && this.bot) { this.bot = this.makeBot(); this.bot.seek(t); }
      }
      if (this.muteUntil > -Infinity && t > this.muteUntil) { this.muteUntil = -Infinity; this.tr.setMute(false); }
      const bendNow = e.sustains.length ? this.whammy : 0; if (bendNow !== this.bend) { this.bend = bendNow; this.tr.setBend(bendNow); }
      this.#venue(now);
      if (this.state === 'playing') this.#checkEnd(t);
    }
    this.#draw(t, dt);
  }

  #draw(t, dt) {
    const e = this.engine, s = this.song, vt = t + settings.videoOffset * this.rate, beat = beatAt(s.beats, vt);
    // On slow machines keep the highway at full rate and refresh the backdrop less often.
    const every = this.avg > 21 ? 3 : 1;
    if (this.frames % every === 0) this.stage.draw({ beat, energy: e.rock, spOn: e.spOn, dt: dt * every, playing: this.state === 'playing' });
    this.hw.draw({ t: vt, notes: e.notes, rolls: e.rolls, span: spanOf(settings.noteSpeed) * this.rate, held: this.auto || this.resumeAt === -Infinity ? e.held : this.physical, beats: s.beats, bpb: s.bpb, spOn: e.spOn, whammy: this.whammy, dt, tap: this.mode === 'tap' });
    this.#updateHud(t);
  }

  #venue(now) {
    const k = this.engine.streak, want = k >= this.need[1] ? 2 : k >= this.need[0] ? 1 : 0;
    if (want > this.level) { this.level = want; this.stage.setLevel(want); this.dropAt = 0; audio.crowd('cheer', want === 2 ? 1 : 0.7); this.#flashVenue(VENUES[want]); }
    else if (want < this.level) { this.dropAt ||= now + 3500; if (now > this.dropAt) { this.level--; this.stage.setLevel(this.level); this.dropAt = 0; } } else this.dropAt = 0;
  }
  onAdapt(kind, { level, up }) { if (kind === 'plan') this.#flashVenue(`${up ? 'Stepping up to' : 'Easing back to'} ${DIFF_NAMES[level]}`, true); else { this.showLevel(level); if (up) audio.crowd('cheer', 0.5); } }
  showLevel(level) { if (this.adapt) this.el.level.textContent = `${DIFF_NAMES[level]}, adaptive`; }
  #flashVenue(name, small = false) { this.el.venue.classList.toggle('small', small);  const v = this.el.venue; v.textContent = name; v.classList.remove('on'); void v.offsetWidth; v.classList.add('on'); }

  #stalled(on) {
    if (on === this.wasStalled) return; this.wasStalled = on; const b = this.el.wait;
    if (on) b.textContent = this.tr.stallReason === 'buffering' ? 'Video is buffering. Notes will wait.' : this.tr.stallReason === 'ad' ? 'Advert playing. Notes will wait.' : `Waiting for the video. Notes will start when it does.${TOUCH ? ' If nothing happens, tap the video.' : ''}`;
    b.hidden = !on;
  }

  #checkEnd(t) {
    const e = this.engine, p = this.practice;
    if (p) {
      if (t < Math.min(p.to + 0.35 * this.rate, this.song.end)) return;
      if (p.loop) { const a = e.accuracy; this.loops = (this.loops || 0) + 1; this.tr.stop(); this.newRun(); this.el.loop.textContent = `Loop ${this.loops}: ${pct(a)}`; return; }
      this.finish(); return;
    }
    if (t >= this.song.end || (this.tr.ended && e.i0 > 0) || (this.song.kind === 'youtube' && t >= this.song.duration - 0.25)) this.finish();
  }

  pause(why = '') {
    if (this.state !== 'playing') return;
    this.pausedAt = this.time(performance.now()); if (this.resumeAt > this.pausedAt) this.pausedAt = this.resumeAt;
    this.tr.stop(); this.state = 'paused'; this.onStill?.(); this.resize(); this.tr.setBend?.(0); this.#stalled(false);
    this.overlay('Paused', why, [['Resume', () => this.resume(), true], ['Restart', () => this.restart()], ['Quit', () => this.quit()]], this.practice ? null : this.engine.hits ? `${pct(this.engine.hits / Math.max(1, this.engine.hits + this.engine.counts.miss))} so far` : null);
  }
  async resume() {
    if (this.state !== 'paused') return;
    this.state = 'resuming'; await audio.init(); if (this.state !== 'resuming') return;
    this.hideOverlay();
    // Roll back a little so you hear where you are; already judged notes stay judged.
    const from = Math.max(-COUNT_IN, this.pausedAt - RUN_UP * this.rate);
    this.resumeAt = this.pausedAt; this.engine.rewindTo(from); this.tr.start(from); this.state = 'playing';
  }
  restart() { this.tr.stop(); this.hw.reset(); this.stage.reset(); this.loops = 0; this.el.loop.textContent = ''; this.newRun(); }
  fail() {
    this.failAt = this.time(performance.now()); this.tr.stop(); this.state = 'failed'; this.stage.groan(); audio.crowd('groan', 1);
    const done = Math.round((Math.max(0, this.failAt) / this.song.duration) * 100);
    this.overlay('Show over', `You made it ${done}% of the way.`, [['Try again', () => this.restart(), true], ['Try again with no-fail on', () => { settings.noFail = true; this.onNoFail?.(); this.restart(); }], ['Quit', () => this.quit()]]);
  }
  finish() {
    this.state = 'done'; const r = { ...this.engine.summary(), mode: this.mode, adapt: this.adapt?.summary() }; let rec = null;
    if (r.adapt && !this.auto && !this.practice) setSetting('adaptLevel', r.adapt.last);
    if (!this.auto && !this.practice && r.total) rec = saveScore(this.song.id, scoreDiff(this.diff), r);
    audio.crowd('cheer', 0.4 + r.accuracy * 0.6);
    this.destroy(); this.onResults(r, rec);
  }
  quit() { this.destroy(); this.onExit(); }
  destroy() {
    this.onStill?.();
    this.state = 'dead'; cancelAnimationFrame(this.raf); this.root.classList.remove('drum'); this.tr?.dispose(); this.input.handler = null; this.input.pad.fast(false); audio.onInterrupted = null;
    document.removeEventListener('visibilitychange', this.onVis); removeEventListener('resize', this.onSize); this.hideOverlay();
  }

  /* ---- overlay & HUD ---- */
  overlay(title, text, buttons, extra) {
    const o = $('#overlay'); o.replaceChildren(h('div.card', { role: 'dialog', 'aria-label': title }, h('h2', {}, title), text && h('p', {}, text), extra && h('p.dim', {}, extra), h('div.stack', {}, buttons.map(([t, fn, main]) => h('button', { class: main ? 'btn main' : 'btn', onclick: fn }, t))))); o.hidden = false; $('button', o)?.focus({ preventScroll: true });
  }
  hideOverlay() { const o = $('#overlay'); o.hidden = true; o.replaceChildren(); document.activeElement?.blur?.(); }

  #hud() {
    const s = this.song, starKey = settings.keys[{ tap: 'tapStar', drum: 'drumStar' }[this.mode] || 'star'][0], E = (this.el = {});
    const k = (n, el) => (E[n] = el);
    $('#hud').replaceChildren(
      h('div.top', {}, h('div.prog', {}, k('prog', h('i'))), h('div.now', {}, h('b', {}, s.title), h('span', {}, [k('level', h('i', {}, DIFF_NAMES[this.diff])), s.by, this.drums && 'Drums', this.auto && 'Autoplay', this.rate !== 1 && `${Math.round(this.rate * 100)}% speed`].filter(Boolean).flatMap((x, i) => (i ? [' · ', x] : [x]))), s.credit && h('span.credit', {}, s.credit)), k('section', h('div.section')), k('loop', h('div.loop'))),
      h('div.left', {}, h('div.plate', {}, h('label', {}, 'Score'), k('score', h('output', {}, '0')), k('stars', starRow(0))), h('div.combo', {}, k('mult', h('b', {}, '1×')), h('div', {}, k('dots', h('div.dots', {}, Array.from({ length: 10 }, () => h('i')))), k('streak', h('span', {}, '0 streak'))))),
      h('div.right', {}, h('div.meter', { role: 'img', 'aria-label': 'Rock meter' }, h('div.scale'), k('needle', h('div.needle')), h('span', {}, 'ROCK')), k('sp', h('div.tube', {}, k('spFill', h('i')), !settings.autoStar && h('em')) ), k('spHint', h('div.sphint', {}, settings.autoStar ? 'Star power!' : `${keyName(starKey)} or tilt: star power`))),
      ...(TOUCH ? [
      h('button.pausebtn', { 'aria-label': 'Pause', onclick: () => this.pause() }, h('i'), h('i')),
      k('starBtn', settings.autoStar ? h('div.starbtn.gauge', { role: 'img', 'aria-label': 'Star power gauge' }, h('i')) : h('button.starbtn', { 'aria-label': 'Star power', onpointerdown: (e) => { e.preventDefault(); this.onInput({ type: 'star', time: performance.now() }); } }, h('i'))),
      ] : []),
      k('venue', h('div.venue')), k('wait', h('div.wait', { hidden: true })),
    );
    this.shown = {};
  }
  #set(k, v, fn) { if (this.shown[k] !== v) { this.shown[k] = v; fn(v); } }
  #updateHud(t) {
    const e = this.engine, E = this.el;
    this.#set('score', Math.round(e.score), (v) => (E.score.textContent = v.toLocaleString('en-US')));
    this.#set('stars', e.stars, (v) => [...E.stars.children].forEach((c, i) => c.classList.toggle('on', i < v)));
    this.#set('mult', e.totalMult, (v) => { E.mult.textContent = `${v}×`; E.mult.dataset.m = Math.min(4, e.mult); E.mult.classList.toggle('sp', e.spOn); });
    this.#set('streak', e.streak, (v) => { E.streak.textContent = `${v} streak`; const k = v >= 30 ? 10 : v % 10; [...E.dots.children].forEach((c, i) => c.classList.toggle('on', i < k)); });
    this.#set('rock', Math.round(e.rock * 100), (v) => { E.needle.style.transform = `rotate(${-48 + v * 0.96}deg)`; E.needle.parentElement.classList.toggle('low', v < 22); });
    this.#set('sp', Math.round(e.sp * 200), (v) => { E.spFill.style.height = `${v / 2}%`; E.starBtn?.style.setProperty('--v', `${v / 2}%`); });
    const ready = e.sp >= 0.5 && !e.spOn && !e.autoStar;
    this.#set('spc', `${e.spOn}${ready}`, () => { E.sp.classList.toggle('on', e.spOn); E.sp.classList.toggle('ready', ready); E.spHint.classList.toggle('on', e.autoStar ? e.spOn : ready); E.starBtn?.classList.toggle('ready', ready || e.spOn); });
    this.#set('prog', Math.round((Math.max(0, t) / this.song.duration) * 500), (v) => (E.prog.style.transform = `scaleX(${Math.min(1, v / 500)})`));
    const s = this.song.sections.find((x) => t >= x.t0 && t < x.t1); this.#set('sec', s?.name ?? (t < 0 ? 'Get ready' : ''), (v) => (E.section.textContent = v));
  }
}
export { COLORS };
