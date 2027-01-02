// Two players on one screen: two highways, two judging engines, one song clock.
// Phones: sit face to face, the far half is turned around. Computers: share the keyboard.
import { dropLostFingers } from '../input/touch.js';
import { h, $, pct, starRow, segmented, toast } from './dom.js';
import { Adaptive, startLevel } from '../core/adaptive.js';
import { Engine } from '../core/engine.js';
import { Bot } from '../core/bot.js';
import { beatAt } from '../core/tempo.js';
import { settings, spanOf, TOUCH } from '../core/store.js';
import { DIFFS, DIFF_NAMES, LANES } from '../core/chart.js';
import { audio } from '../audio/engine.js';
import { SynthTransport, BufferTransport } from '../audio/transport.js';
import { Highway } from '../render/highway.js';
import { keyName, eventTime } from '../input/input.js';

const COUNT_IN = 3, RUN_UP = 1.8;
const GRADE = { perfect: ['PERFECT', '#fff6d8'], great: ['GREAT', '#a6f5bf'], good: ['GOOD', '#b3d8ff'] };
const SKILL = { easy: 0.86, medium: 0.9, hard: 0.93, expert: 0.95 };
const last = { diff: ['easy', 'easy'], rival: 'human', seats: 'facing' };

/** The computer rival: plays like a decent person, missing some notes and wobbling on the rest. */
function rivalNotes(notes, diff) { return notes.filter(() => Math.random() < SKILL[diff]).map((n) => ({ ...n, t: n.t + (Math.random() + Math.random() - 1) * 0.07 })).sort((a, b) => a.t - b.t); }

/** Share of each chart's top score, so different difficulties can meet fairly. */
export const shareOf = (e) => (e.maxScore ? e.score / e.maxScore : 0);

export function duelSetup(app, el, { song, launch, back }) {
  const has = (d) => d === 'adaptive' || song.charts[d]?.length > 0; for (const p of [0, 1]) if (!has(last.diff[p])) last.diff[p] = DIFFS.find(has);
  const how = h('div.keys'), seats = h('div'), seatOf = ['Player 1', 'Player 2'];
  const info = () => {
    const k = settings.keys, caps = (p) => [...Array(LANES[last.diff[p]])].map((_, l) => h('kbd', {}, keyName(k[`p${p + 1}fret${l}`][0])));
    how.replaceChildren(...(TOUCH ? [h('p', {}, last.rival === 'computer' ? 'Tap your pads as notes reach the line.' : 'Each of you taps the pads on your own half.')]
      : [0, 1].filter((p) => !p || last.rival === 'human').map((p) => h('p', {}, h('b', {}, `${seatOf[p]}: `), caps(p), !settings.autoStar && [' star power ', h('kbd', {}, keyName(k[`p${p + 1}star`][0]))]))));
    seats.hidden = !TOUCH || last.rival !== 'human'; second.firstChild.textContent = last.rival === 'human' ? 'Player 2' : 'Computer'; const a = second.querySelector('[data-v=adaptive]'); a.hidden = last.rival !== 'human';
  };
  const pickDiff = (p) => h('div.f', {}, h('span', {}, seatOf[p]), segmented([...DIFFS, 'adaptive'].filter(has).map((d) => [d, DIFF_NAMES[d]]), last.diff[p], (v) => { last.diff[p] = v; info(); }, `${seatOf[p]} difficulty`)), second = pickDiff(1);
  seats.append(h('div.f', {}, 'Where you sit', segmented([['facing', 'Face to face'], ['same', 'Same side']], last.seats, (v) => (last.seats = v), 'Where you sit')));
  const go = h('button.btn.main.go', { onclick: async () => { go.disabled = true; try { await launch({ diffs: [...last.diff], rival: last.rival, seats: TOUCH && last.rival === 'human' ? last.seats : 'same' }); } catch (e) { console.error(e); toast(e.message); } finally { go.disabled = false; } } }, 'Start the duel');
  el.append(h('section.panel.duelset', {}, h('div.ttl', {}, h('h2', {}, 'Two players'), h('p', {}, `${song.title}${song.by ? ` · ${song.by}` : ''}`)),
    segmented([['human', 'Two people'], ['computer', 'Me against the computer']], last.rival, (v) => { last.rival = v; if (v === 'computer' && last.diff[1] === 'adaptive') second.querySelector('button').click(); info(); }, 'Opponent'), pickDiff(0), second, seats, how,
    h('p.dim', {}, 'Nobody can fail. Each of you can pick a different difficulty: whoever gets closer to their chart’s top score wins.', !TOUCH && ' You can change the keys in Settings. Some keyboards drop keys when many are held, so a second keyboard helps.'),
    h('div.acts', {}, go, h('button.btn', { 'data-back': true, onclick: back }, 'Back to songs'))));
  info(); go.focus({ preventScroll: true });
}

export class Duel {
  /** @param o {song, diffs, rival, seats, bots:[bool,bool], buffer, app, input, stage, onExit, onResults} */
  constructor(o) { Object.assign(this, o); this.mode = 'duel'; this.state = 'idle'; this.frames = 0; this.avg = 16; this.area = $('#area'); this.ctl = new AbortController(); this.fingers = new Map(); dropLostFingers(this.fingers, (id, time) => this.fingers.get(id)?.release(id, time), { signal: this.ctl.signal }); }

  async start() {
    await audio.init(); audio.crowdOn = settings.crowd;
    const { song } = this, latency = settings.audioOffset + (settings.useReported ? 0 : -audio.reportedLatency);
    this.tr = song.kind === 'synth' ? new SynthTransport(song, { rate: 1, latency }) : new BufferTransport(song, { rate: 1, latency, buffer: this.buffer });
    this.stage.reduced = settings.reduced; this.stage.reset();
    this.players = [0, 1].map((i) => this.#player(i));
    this.root = h('div.duel', { class: `${TOUCH ? 'hand' : ''} ${this.seats}` }, this.players[1].el, this.players[0].el, this.lead = h('div.lead', { 'aria-hidden': 'true' }, h('i')), this.pauseBtn = h('button.pausebtn.mid', { 'aria-label': 'Pause', onclick: () => this.pause() }, h('i'), h('i')));
    $('#hud').replaceChildren(); this.area.insertBefore(this.root, $('#overlay')); $('#highway').hidden = true; this.resize(); for (const p of this.players) p.hw.warm();
    this.input.duel = true; this.input.handler = (a) => this.onInput(a);
    const on = (t, ev, fn) => t.addEventListener(ev, fn, { signal: this.ctl.signal });
    on(document, 'visibilitychange', () => document.hidden && this.pause('Paused while you were away')); on(window, 'resize', () => this.resize());
    audio.onInterrupted = () => this.pause('The browser interrupted the sound');
    this.newRun(); this.last = performance.now(); this.raf = requestAnimationFrame((p) => this.frame(p));
  }

  #player(i) {
    const computer = i === 1 && this.rival === 'computer', cv = h('canvas'), hw = new Highway(cv), E = {}, k = (n, el) => (E[n] = el), facing = i === 1 && this.seats === 'facing';
    const star = () => this.onInput({ type: 'star', player: i, time: performance.now() });
    const el = h('section.half', { class: `p${i + 1}${facing ? ' flip' : ''}`, 'aria-label': computer ? 'Computer' : `Player ${i + 1}` }, cv,
      h('div.tag', {}, h('b', {}, computer ? 'Computer' : `Player ${i + 1}`), k('level', h('span', {}, DIFF_NAMES[this.diffs[i]]))),
      h('div.tally', {}, k('score', h('output', {}, '0')), h('div', {}, k('mult', h('b', {}, '1×')), k('streak', h('span', {}, '0')))),
      !computer && k('star', settings.autoStar ? h('div.starbtn.gauge', { role: 'img', 'aria-label': 'Star power gauge' }, h('i')) : h('button.starbtn', { 'aria-label': `Player ${i + 1} star power`, onpointerdown: (e) => { e.preventDefault(); e.stopPropagation(); star(); } }, h('i'))));
    hw.setLanes(LANES[this.diffs[i]]); hw.configure({ reduced: settings.reduced, symbols: settings.symbols, lefty: settings.lefty, style: settings.noteStyle, layout: TOUCH && !computer ? 'duel' : 'desk' });
    const p = { i, el, cv, hw, E, computer, held: 0, get flipped() { return facing && innerHeight > innerWidth; },  mutedUntil: -Infinity, whammy: 0, shown: {} };
    if (!computer) this.#fingers(p); return p;
  }

  /* each half owns its own fingers, so four hands can play at once */
  #fingers(p) {
    const own = this.fingers, opt = { signal: this.ctl.signal }, send = (a) => this.onInput({ ...a, player: p.i }), busy = (l) => [...own.values()].some((f) => f.p === p && f.lane === l);
    p.el.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' || e.target.closest('button')) return; const r = p.el.getBoundingClientRect(), x = p.flipped ? r.right - e.clientX : e.clientX - r.left, y = p.flipped ? r.bottom - e.clientY : e.clientY - r.top;
      if (y < r.height * 0.35) return; e.preventDefault(); const lane = p.hw.laneAt(x), time = eventTime(e); if (busy(lane)) send({ type: 'fret', lane, down: false, time }); own.set(e.pointerId, { p, lane, y: e.clientY, release }); send({ type: 'fret', lane, down: true, time });
    }, opt);
    const release = (id, time) => { const f = own.get(id); if (!f) return; own.delete(id); if (!busy(f.lane)) send({ type: 'fret', lane: f.lane, down: false, time }); send({ type: 'whammy', value: 0, time }); };
    const up = (e) => { if (own.get(e.pointerId)?.p === p) release(e.pointerId, eventTime(e)); };
    addEventListener('pointerup', up, opt); addEventListener('pointercancel', up, opt);
    addEventListener('pointermove', (e) => { const f = own.get(e.pointerId); if (f?.p === p) { const d = Math.abs(e.clientY - f.y); send({ type: 'whammy', value: d < 12 ? 0 : Math.min(1, (d - 12) / 60), time: eventTime(e) }); } }, opt);
    p.el.addEventListener('contextmenu', (e) => e.preventDefault(), opt);
  }

  newRun() {
    const b = this.song.beats, beatLen = (t) => { const i = Math.max(0, Math.min(b.length - 2, Math.floor(beatAt(b, t)))); return b[i + 1] - b[i]; };
    for (const p of this.players) {
      const adapt = this.diffs[p.i] === 'adaptive', level = adapt ? startLevel(this.song, 'easy') : this.diffs[p.i], notes = this.song.charts[level]; p.hw.reset(); p.mutedUntil = -Infinity; p.whammy = 0;
      p.engine = new Engine({ notes, diff: level, mode: 'tap', noFail: true, autoStar: settings.autoStar, beatLen, on: (k, d) => this.onEvent(p, k, d) });
      p.bot = this.bots?.[p.i] ? new Bot(p.engine.notes, 'tap') : p.computer ? new Bot(rivalNotes(notes, this.diffs[p.i]), 'tap') : null;
      const show = (d) => (p.E.level.textContent = adapt ? `${DIFF_NAMES[d]}, adaptive` : DIFF_NAMES[d]); show(level);
      p.adapt = !adapt ? null : new Adaptive(p.engine, { song: this.song, level, ahead: () => spanOf(settings.noteSpeed) * 1.05 + 0.1, chart: (d) => ({ notes: this.song.charts[d] }), on: (k, d) => { if (k === 'plan') p.hw.onGrade(DIFF_NAMES[d.level].toUpperCase(), '#8fe9ff', d.up ? 'stepping up' : 'easing back'); else show(d.level); } });
    }
    this.resumeAt = -Infinity; this.muted = false; this.level = 0; this.stage.setLevel(0); this.tr.start(-COUNT_IN); this.state = 'playing'; this.hideOverlay();
  }

  resize() { for (const p of this.players) p.hw.resize(p.cv.clientWidth, p.cv.clientHeight); }
  time(perf) { return this.tr.time(perf); }

  onInput(a) {
    if (a.type === 'pause') { if (this.state === 'playing') this.pause(); else if (this.state === 'paused') this.resume(); return; }
    const p = this.players[a.player]; if (!p) return; // guitars and shared keys do nothing here
    if (a.type === 'fret') p.held = a.down ? p.held | (1 << a.lane) : p.held & ~(1 << a.lane);
    if (this.state !== 'playing' || p.bot) return; const t = this.time(a.time); if (t < this.resumeAt - p.engine.win.good) return; this.act(p, a, t);
  }
  act(p, a, t) { if (a.type === 'fret') p.engine.fret(a.lane, a.down, t); else if (a.type === 'star') p.engine.activateStar(t); else if (a.type === 'whammy') p.whammy = a.value; }

  onEvent(p, kind, d) {
    if (kind === 'hit') { const [txt, col] = GRADE[d.grade]; p.hw.onHit(d.note, d.grade, p.engine.spOn); p.hw.onGrade(txt, col, ''); p.mutedUntil = -Infinity; }
    else if (kind === 'miss') { p.hw.onMiss(); p.hw.onGrade('MISS', '#ff8f84', ''); this.#mute(p); }
    else if (kind === 'overstrum' || kind === 'sustainDrop') this.#mute(p);
    else if (kind === 'spStart') { audio.swell(); this.stage.hype(1); }
    else if (kind === 'phrase') this.stage.hype(0.4);
  }
  #mute(p) { p.mutedUntil = this.time(performance.now()) + 0.9; }

  frame(perf) {
    if (this.state === 'dead') return; this.raf = requestAnimationFrame((q) => this.frame(q));
    const now = performance.now(), dt = Math.min(0.25, (now - this.last) / 1000); this.last = now; if (Math.abs(perf - now) > 50) perf = now;
    this.avg += (dt * 1000 - this.avg) * 0.05; this.frames++; let t = this.lastT ?? 0;
    if (this.state === 'playing') {
      this.tr.tick(now); t = this.lastT = this.time(perf);
      if (this.resumeAt > -Infinity && t >= this.resumeAt) { for (const p of this.players) if (!p.bot) for (let l = 0; l < 5; l++) { const on = (p.held >> l) & 1; if (on !== ((p.engine.held >> l) & 1)) p.engine.fret(l, !!on, this.resumeAt); } this.resumeAt = -Infinity; }
      if (this.resumeAt === -Infinity) for (const p of this.players) {
        const e = p.engine; if (p.bot) { p.bot.advance(t, (x) => e.fret(x.lane, x.type === 'down', x.t)); if (e.sp >= 0.5 && e.nextNote) e.activateStar(t); }
        e.whammy = p.whammy; e.update(t); if (p.adapt?.update(t) && p.bot) { p.bot = new Bot(e.notes, 'tap'); p.bot.seek(t); }
      }
      // the lead guitar belongs to both: it only drops out when you have both lost it
      const off = this.players.every((p) => p.mutedUntil > t); if (off !== this.muted) { this.muted = off; this.tr.setMute(off); }
      const bend = Math.max(...this.players.map((p) => (p.engine.sustains.length ? p.whammy : 0))); if (bend !== this.bend) { this.bend = bend; this.tr.setBend(bend); }
      const k = Math.max(...this.players.map((p) => p.engine.streak)), want = k >= 60 ? 2 : k >= 25 ? 1 : 0; if (want !== this.level) { if (want > this.level) audio.crowd('cheer', 0.7); this.level = want; this.stage.setLevel(want); }
      if (t >= this.song.end) { this.finish(); return; }
    }
    this.#draw(t, dt);
  }

  #draw(t, dt) {
    const s = this.song, vt = t + settings.videoOffset, beat = beatAt(s.beats, vt), every = this.avg > 21 ? 3 : 1, spOn = this.players.some((p) => p.engine.spOn);
    if (this.frames % every === 0) this.stage.draw({ beat, energy: 0.7, spOn, dt: dt * every, playing: this.state === 'playing' });
    for (const p of this.players) {
      const e = p.engine, E = p.E, set = (k, v, fn) => { if (p.shown[k] !== v) { p.shown[k] = v; fn(v); } };
      p.hw.draw({ t: vt, notes: e.notes, span: spanOf(settings.noteSpeed), held: this.resumeAt === -Infinity ? e.held : p.held, beats: s.beats, bpb: s.bpb, spOn: e.spOn, whammy: p.whammy, dt, tap: true });
      set('score', Math.round(e.score), (v) => (E.score.textContent = v.toLocaleString('en-US'))); set('streak', e.streak, (v) => (E.streak.textContent = `${v} streak`));
      set('mult', `${e.totalMult}${e.spOn}`, () => { E.mult.textContent = `${e.totalMult}×`; E.mult.dataset.m = Math.min(4, e.mult); E.mult.classList.toggle('sp', e.spOn); });
      if (E.star) set('sp', `${Math.round(e.sp * 100)}${e.spOn}`, () => { E.star.style.setProperty('--v', `${e.sp * 100}%`); E.star.classList.toggle('ready', e.spOn || (e.sp >= 0.5 && !e.autoStar)); });
    }
    const [a, b] = this.players.map((p) => shareOf(p.engine)), pull = a + b ? (a - b) / (a + b) : 0, v = Math.round(Math.max(-1, Math.min(1, pull * 2)) * 50); if (v !== this.pull) { this.pull = v; this.lead.style.setProperty('--pull', String(v)); }
  }

  pause(why = '') {
    if (this.state !== 'playing') return; this.pausedAt = Math.max(this.time(performance.now()), this.resumeAt); this.tr.stop(); this.state = 'paused'; this.onStill?.(); this.resize(); this.tr.setBend(0);
    this.overlay('Paused', why, [['Resume', () => this.resume(), true], ['Restart', () => { this.tr.stop(); this.stage.reset(); this.newRun(); }], ['Quit', () => { this.destroy(); this.onExit(); }]]);
  }
  async resume() {
    if (this.state !== 'paused') return; this.state = 'resuming'; await audio.init(); if (this.state !== 'resuming') return; this.hideOverlay();
    const from = Math.max(-COUNT_IN, this.pausedAt - RUN_UP); this.resumeAt = this.pausedAt; for (const p of this.players) p.engine.rewindTo(from); this.tr.start(from); this.state = 'playing';
  }
  overlay(title, text, buttons) { const o = $('#overlay'); o.replaceChildren(h('div.card', { role: 'dialog', 'aria-label': title }, h('h2', {}, title), text && h('p', {}, text), h('div.stack', {}, buttons.map(([n, fn, main]) => h('button', { class: main ? 'btn main' : 'btn', onclick: fn }, n))))); o.hidden = false; $('button', o).focus({ preventScroll: true }); }
  hideOverlay() { const o = $('#overlay'); o.hidden = true; o.replaceChildren(); document.activeElement?.blur?.(); }

  finish() {
    this.state = 'done'; const r = this.players.map((p) => ({ ...p.engine.summary(), share: shareOf(p.engine), diff: this.diffs[p.i], name: p.computer ? 'Computer' : `Player ${p.i + 1}` }));
    audio.crowd('cheer', 1); this.destroy(); this.onResults(r);
  }
  destroy() { this.state = 'dead'; this.onStill?.(); cancelAnimationFrame(this.raf); this.tr?.dispose(); this.ctl.abort(); this.input.duel = false; this.input.handler = null; audio.onInterrupted = null; this.root?.remove(); $('#highway').hidden = false; this.hideOverlay(); }
}

export function duelResults(app, el, { r, song, again, back }) {
  const tie = Math.abs(r[0].share - r[1].share) < 1e-6, win = tie ? -1 : r[0].share > r[1].share ? 0 : 1, row = (k, f) => h('tr', {}, h('th', { scope: 'row' }, k), r.map((x) => h('td', {}, f(x))));
  el.append(h('section.paper.results', {}, h('h2', {}, tie ? 'A dead heat!' : `${r[win].name} wins!`), h('p.song', {}, song.title, h('small', {}, song.by || '')), song.credit && h('p.credit', {}, song.credit),
    h('table.versus', {}, h('thead', {}, h('tr', {}, h('td'), r.map((x, i) => h('th', { scope: 'col', class: i === win ? 'win' : '' }, x.name, h('small', {}, DIFF_NAMES[x.diff]))))),
      h('tbody', {}, row('Stars', (x) => starRow(x.stars)), row('Score', (x) => x.score.toLocaleString('en-US')), row('Of top score', (x) => pct(x.share)), row('Notes hit', (x) => pct(x.accuracy)), row('Longest streak', (x) => x.maxStreak))),
    r[0].diff !== r[1].diff && h('p.hint', {}, 'You played different charts, so the share of the top score decides it.'),
    h('div.acts', {}, h('button.btn.main', { onclick: again }, 'Rematch'), h('button.btn', { 'data-back': true, onclick: back }, 'Back to songs')))); el.querySelector('.btn.main').focus({ preventScroll: true });
}
