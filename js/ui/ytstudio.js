// Music mode 3: paste a YouTube link, then get a chart automatically (tap the beat, or add your own
// audio file of the song) or record one by playing along.
import { h, $, toast, slider } from './dom.js';
import { library, settings, setSetting, spanOf, EMBEDDED, TOUCH } from '../core/store.js';
import { audio } from '../audio/engine.js';
import { parseVideoId, createPlayer, YouTubeTransport } from '../modes/youtube.js';
import { libraryView, newId, rebuild, analyzeBuffer } from './myaudio.js';
import { fitBeats, slipAtEnd, alignShift } from '../modes/auto.js';
import { beatGrid } from '../audio/analyze.js';
import { eventTime, keyName } from '../input/input.js';
import { Highway } from '../render/highway.js';
import { segmented } from './dom.js';

/** Load the player next to the highway, then start the game once it is ready. */
export async function openYouTubeSong(app, song, o, back) {
  await audio.init(); $('#menu').hidden = true; $('#play').hidden = false; $('#play').classList.add('yt'); document.body.className = 'in-game'; $('#hud').replaceChildren(h('div.wait', {}, 'Loading the video…')); app.highway.g.setTransform(1, 0, 0, 1, 0, 0); app.highway.g.clearRect(0, 0, 9999, 9999);
  let player; const leave = () => { try { player?.destroy(); } catch { /* gone */ } $('#ytbox').replaceChildren(); back(); };
  try {
    player = await createPlayer($('#ytbox'), song.videoId, (e) => { if (app.game) { app.game.destroy(); app.game = null; } leave(); toast(e.message); });
    return await app.play({ song, ...o, player, back: leave });
  } catch (e) { leave(); throw e; }
}

export function youtubeScreen(app, el, pick) {
  if (EMBEDDED) { el.append(h('section.panel', {}, h('h3', {}, 'YouTube needs your own copy of Fret Lab'), h('p', {}, 'This shared page isn’t allowed to show YouTube’s player. Run Fret Lab on your computer, or open it from your own web address, to play along with videos. The setlist and your own audio files work here.'))); return; }
  const url = h('input', { type: 'url', placeholder: 'https://www.youtube.com/watch?v=…', 'aria-label': 'YouTube link', onkeydown: (e) => e.key === 'Enter' && go() }), err = h('div');
  const go = () => { const id = parseVideoId(url.value); if (!id) { err.replaceChildren(h('p.err', { role: 'alert' }, 'That doesn’t look like a YouTube video link.')); return; } app.page((b) => studio(app, b, id)); };
  const holder = h('div', { style: { 'margin-top': '26px' } });
  el.append(h('section.panel', {}, h('h3', {}, 'Play along with a YouTube video'), h('div.row', {}, h('div', { style: { flex: '1', 'min-width': '260px' } }, url), h('button.btn.main', { onclick: go }, 'Open')), err,
    h('p.dim', {}, 'Fret Lab charts the whole video for you, in all four difficulties. YouTube’s player doesn’t let a page hear the music, so you tap the beat for it, or add your own audio file of the same song for a chart that follows the real notes.')), holder);
  libraryView(app, holder, { kind: 'youtube', pick, empty: 'Videos you chart will be listed here.' }).catch((e) => err.replaceChildren(h('p.err', {}, e.message)));
}

function studio(app, el, videoId) {
  const pane = h('div.ytpane'), under = h('div.under'), side = h('div'), steps = h('ol.steps'), box = h('section.panel'); let player, tr, raf = 0, dead = false, mode = '', raw = [], open = new Map(), held = 0, taps = [], grid = { bpm: 120, offset: 0, drift: [] }, title = '', duration = 0;
  const cv = h('canvas', { style: { width: '100%', height: '330px', display: 'block' } }), hw = new Highway(cv); hw.setLanes(5); hw.configure({ symbols: settings.symbols, reduced: settings.reduced, lefty: settings.lefty });
  el.classList.add('wide');
  el.append(h('div.studiotop', {}, h('button.btn.sm', { 'data-back': true, onclick: () => app.go('youtube') }, 'Back'), steps), h('div.studio', {}, h('div', {}, pane, under, h('p.dim.adnote', {}, 'Adverts and buffering pause the recording automatically.')), side)); side.append(box);
  const STEPS = { '': ['Choose how', 'Tap the beat', 'Check and save'], beat: ['Choose how', 'Tap the beat', 'Check and save'], file: ['Choose your file', 'Tap the beat', 'Check and save'], rec: ['Record', 'Tap the beat', 'Snap and save'] };
  let kind = '', fit = null, file = null, check = null;
  const mark = (i) => steps.replaceChildren(...STEPS[kind].map((t, k) => h('li', { class: k === i ? 'on' : k < i ? 'ok' : '' }, t)));
  box.replaceChildren(h('p', {}, 'Loading the video…')); mark(0);
  const fail = (e) => { mode = ''; cancelAnimationFrame(raf); box.replaceChildren(h('p.err', { role: 'alert' }, e.message), h('p', {}, h('a', { href: `https://www.youtube.com/watch?v=${videoId}`, target: '_blank', rel: 'noopener' }, 'Open this video on YouTube'))); };
  const status = h('p', { role: 'status' });

  const stopAll = () => { mode = ''; cv.hidden = under.contains(cv); tr?.stop(); closeNotes(); app.input.pad.fast(false); app.input.handler = null; };
  const begin = (m, from = 0) => { tr?.stop(); tr = new YouTubeTransport({ duration, ytOffset: 0 }, { player, latency: settings.audioOffset }); tr.clock.expected = duration || undefined; tr.start(from); mode = m; app.input.handler = m === 'rec' ? record : m === 'tap' ? tapPad : null; app.input.pad.fast(m !== 'check'); document.activeElement?.blur(); };
  /* recording: in no-strum mode every press is a note; with strumming, the frets held at each strum are */
  const closeNotes = (t = tr?.time() ?? 0, mask = 31) => { for (const [k, n] of [...open]) if (n.m & mask) { n.d = Math.max(0.05, t - n.t); open.delete(k); } };
  const add = (m, t) => { const n = { t, d: 0.05, m }; raw.push(n); open.set(n, n); hw.onHit({ m }, 'great', false); status.textContent = `${raw.length} notes recorded`; };
  const record = (a) => {
    if (a.type === 'pause') { stepRecordDone(); return; } const t = tr.time(a.time); if (a.type === 'fret') held = a.down ? held | (1 << a.lane) : held & ~(1 << a.lane); if (tr.stalled || t <= 0) return;
    if (a.type === 'fret' && !a.down) closeNotes(t, 1 << a.lane); if (settings.input === 'tap' && a.type === 'fret' && a.down) add(1 << a.lane, t); if (a.type === 'strum' && held) { closeNotes(t); add(held, t); }
  };
  const tap = (perf) => {
    if (mode !== 'tap' || tr.stalled) return; const t = tr.time(perf); if (t <= 0) return;
    if (taps.length && taps.length < 8 && Math.abs(t - taps[taps.length - 1]) > 3) taps = []; // a false start
    taps.push(t); fit = fitBeats(taps); refreshTap();
  };
  const tapPad = (a) => { if (a.pad && (a.type === 'strum' || (a.type === 'fret' && a.down))) tap(a.time); };
  const keyTap = (e) => { if (mode !== 'tap' || e.repeat || /^(Tab|Escape)$/.test(e.code) || /^(INPUT)$/.test(e.target.tagName)) return; e.preventDefault(); tap(eventTime(e)); };
  addEventListener('keydown', keyTap, true);

  /* ---- how to make the chart ---- */
  const stepChoose = () => {
    stopAll(); kind = ''; file = null; taps = []; fit = null; raw = []; mark(0);
    const way = (id, name, text, main) => h('button.way', { 'data-way': id, class: main ? 'main' : '', onclick: () => { kind = id; ({ beat: stepTap, file: stepFile, rec: stepRecord })[id](); } }, h('b', {}, name), h('span', {}, text));
    box.replaceChildren(h('h3', {}, title || 'Make a chart'), h('div.ways', {},
      way('beat', 'Automatic, from the beat', 'Tap along for half a minute. Fret Lab writes riffs on that beat for the whole video. They fit the rhythm, not the exact melody.', true),
      way('file', 'Automatic, from my audio file', 'Have the song as an MP3, WAV or OGG? The chart follows its real notes, lined up with the video. The file stays on this device.'),
      !TOUCH && way('rec', 'Record it myself', 'Play along once and your own part becomes the chart.')));
  };
  const stepFile = () => {
    mark(0); const say = h('div'), input = h('input', { type: 'file', accept: 'audio/*,.mp3,.wav,.ogg', hidden: true, onchange: async () => {
      const f = input.files[0]; if (!f) return; const show = (t, p) => say.replaceChildren(h('p', {}, t), h('progress', { max: 1, value: p || 0 }));
      try {
        show('Reading the file…'); await audio.init(); let buf; try { buf = await audio.ctx.decodeAudioData(await f.arrayBuffer()); } catch { throw new Error(`Your browser could not read “${f.name}” as audio.`); }
        if (buf.duration < 5 || buf.duration > 1200) throw new Error('Songs can be from 5 seconds to 20 minutes long.');
        const a = await analyzeBuffer(buf, (p) => !dead && show('Finding the notes…', p)); if (dead || kind !== 'file') return; if (a.onsets.length < 8) throw new Error('Too few clear notes were found in that file.');
        file = { ...a, duration: buf.duration, name: f.name }; stepTap();
      } catch (e) { if (!dead) say.replaceChildren(h('p.err', { role: 'alert' }, e.message)); }
    } });
    box.replaceChildren(h('h3', {}, 'Choose your file'), h('p', {}, 'Use the same recording as the video: a live version or a remix won’t line up. The file is analyzed on this device and never uploaded.'), input, h('div.acts', {}, h('button.btn.main', { onclick: () => input.click() }, 'Choose a file'), h('button.btn', { onclick: stepChoose }, 'Back')), say);
  };

  const stepRecord = () => {
    mark(0); raw = []; const k = settings.keys;
    if (settings.input === 'drum') setSetting('input', 'tap'); // recording is done on the frets
    box.replaceChildren(h('h3', {}, title || 'Record your part'), h('p', {}, 'Press record and play along with the melody or riff. Rough timing is fine, it gets cleaned up afterwards.'), segmented([['strum', 'Frets + strum'], ['tap', 'No strum']], settings.input, (v) => { setSetting('input', v); stepRecord(); }, 'Play style'), h('p.keys', {}, settings.input === 'tap' ? ['Lanes: ', [0, 1, 2, 3, 4].map((i) => h('kbd', {}, keyName(k['tap' + i][0])))] : ['Frets: ', [0, 1, 2, 3, 4].map((i) => h('kbd', {}, keyName(k['fret' + i][0]))), ' strum: ', h('kbd', {}, keyName(k.strum[0]))]), h('div.acts', {}, h('button.btn.main', { onclick: recStart }, 'Record'), h('button.btn', { onclick: stepChoose }, 'Back')));
  };
  const recStart = async () => { cv.hidden = false; cv.style.height = '330px'; await audio.init(); raw = []; held = 0; duration = player.getDuration() || duration; status.textContent = 'Get ready…'; box.replaceChildren(h('h3', {}, 'Recording'), cv, status, h('div.acts', {}, h('button.btn.main', { onclick: stepRecordDone }, 'Stop'), h('button.btn', { onclick: () => { stopAll(); recStart(); } }, 'Start over'))); const r = cv.getBoundingClientRect(); hw.resize(r.width, 330); begin('rec'); };
  const stepRecordDone = () => { stopAll(); duration = player.getDuration() || duration; if (raw.length < 4) { toast('Record at least a few notes first.'); stepRecord(); return; } stepTap(); };

  /* ---- tapping the beat ---- */
  const live = h('p.bpm', { role: 'status' }), advice = h('p.advice'), need = () => (kind === 'file' ? 8 : 16);
  const refreshTap = () => {
    live.textContent = fit ? `${fit.bpm.toFixed(1)} BPM` : taps.length ? `${taps.length} taps` : '— BPM';
    const n = taps.length, slip = fit ? slipAtEnd(fit, duration) : 1, done = fit && n >= need() && (kind === 'file' || slip < 0.05);
    advice.textContent = !n ? '' : n < need() ? `${need() - n} more to go` : done ? 'Locked in. You can stop here.' : `Usable, but it could slip by about ${slip < 1 ? `${Math.round(slip * 100) * 10} ms` : 'a beat'} by the end. Keep tapping, or skip ahead and tap there too.`;
    advice.classList.toggle('ok', !!done);
  };
  const stepTap = () => {
    mark(1); taps = []; fit = null; refreshTap(); const start = h('button.btn', { onclick: () => { taps = []; fit = null; refreshTap(); begin('tap'); start.textContent = 'Start over'; } }, 'Start the video');
    const skip = h('button.btn', { onclick: () => { if (mode !== 'tap') { toast('Start the video first.'); return; } const t = tr.time(); if (t + 35 > duration) { toast('That is the end of the video already.'); return; } begin('tap', t + 30); } }, 'Skip 30 s ahead');
    box.replaceChildren(h('h3', {}, 'Tap the beat'), h('p', {}, `Start the video and tap ${TOUCH ? 'the pad' : 'any key or the pad'} on every beat. Make your first tap the “one” of a bar.`), live, advice, h('button.tap', { onpointerdown: (e) => tap(eventTime(e)) }, 'TAP'),
      h('div.acts', {}, start, skip, h('button.btn.main', { onclick: () => { if (!fit || taps.length < 8) { toast('Tap at least eight beats first.'); return; } stopAll(); grid = { bpm: fit.bpm, offset: fit.offset, drift: fit.drift }; stepSave(); } }, 'Use this tempo')));
  };

  /* ---- listen, nudge, save ---- */
  const stepSave = () => {
    mark(2); const auto = kind !== 'rec', rec = { title: title || 'YouTube song', artist: '', credit: '', div: 4, kind: 'youtube', videoId, duration, bpb: 4, grid: { ...grid }, ytOffset: 0, added: Date.now() };
    if (kind === 'file') { const s = alignShift(taps, { bpm: file.bpm, offset: file.offset, drift: file.drift }, duration); rec.onsets = file.onsets.map((o) => ({ ...o, t: o.t + s })).filter((o) => o.t > 0 && o.t < duration); rec.grid = { bpm: file.bpm, offset: file.offset + s, drift: file.drift }; }
    else if (kind === 'beat') rec.auto = { feel: 'steady', seed: videoId, from: fit.first < duration * 0.25 ? Math.max(0, fit.first) : 0, to: duration };
    else rec.raw = raw;
    const f = (k, l, ph) => { const i = h('input', { type: 'text', value: rec[k], placeholder: ph || '', maxlength: '300', oninput: () => (rec[k] = i.value) }); return h('label.f', {}, l, i); }, info = h('p', { role: 'status' });
    const build = () => { rebuild(rec); info.textContent = `${rec.charts.easy.length} notes on Easy, ${rec.charts.expert.length} on Expert, at ${rec.grid.bpm.toFixed(1)} BPM.`; if (check) { check = { notes: preview(), beats: beatGrid({ ...rec.grid, duration, bpb: rec.bpb }) }; } };
    const preview = () => rec.charts.expert.map((n) => ({ ...n, state: 0, held: 0 }));
    const move = (d) => { rec.grid.offset += d; if (rec.onsets && !rec.auto) for (const o of rec.onsets) o.t += d; if (rec.auto) rec.auto.from = Math.max(0, rec.auto.from + d); build(); };
    const nud = (label, d) => h('button.btn.sm', { onclick: () => move(d()) }, label), beat = () => 60 / rec.grid.bpm;
    const play = h('button.btn', { onclick: () => { if (mode === 'check') { stopAll(); play.textContent = 'Check it with the video'; return; } const r = (cv.hidden = false, cv.getBoundingClientRect()); hw.configure({ style: settings.noteStyle }); hw.resize(r.width, r.height); hw.reset(); check = {}; if (innerWidth <= 900) scrollTo({ top: 0 }); build(); begin('check', Math.max(0, (rec.charts.expert[0]?.t ?? 0) - 3)); play.textContent = 'Stop'; } }, 'Check it with the video');
    const num = (label, get, set) => { const i = h('input', { type: 'number', step: '0.5', min: '0', value: get().toFixed(1), onchange: () => { const v = Number(i.value); if (Number.isFinite(v)) { set(Math.max(0, Math.min(duration, v))); build(); } } }); return h('label.f', {}, label, i); };
    const bpm = h('input', { type: 'number', step: '0.1', min: '30', max: '300', value: grid.bpm.toFixed(2), onchange: () => { const b = Number(bpm.value); if (b >= 30 && b <= 300) { rec.grid = { ...rec.grid, bpm: b, drift: [] }; build(); } } });
    cv.hidden = true; cv.style.height = '250px'; under.replaceChildren(cv); build();
    box.replaceChildren(...[h('h3', {}, auto ? 'Check and save' : 'Snap and save'), info,
      kind === 'file' && Math.abs(file.duration - duration) > 2 && h('p.dim', {}, `Your file is ${Math.abs(Math.round(file.duration - duration))} s ${file.duration > duration ? 'longer' : 'shorter'} than the video, so there may be an intro to skip. Use the beat buttons to line them up.`),
      auto && h('div.acts', {}, play),
      auto && h('div.acts.nudge', {}, h('span', {}, 'Notes should come'), nud('1 beat sooner', () => -beat()), nud('sooner', () => -0.015), nud('later', () => 0.015), nud('1 beat later', beat)),
      kind === 'beat' && h('label.f', {}, 'How busy', segmented([['calm', 'Calm'], ['steady', 'Steady'], ['busy', 'Busy']], 'steady', (v) => { rec.auto.feel = v; build(); }, 'How busy')),
      kind === 'beat' && h('div.grid3', {}, num('Notes start (s)', () => rec.auto.from, (v) => (rec.auto.from = v)), num('Notes end (s)', () => rec.auto.to, (v) => (rec.auto.to = v)), h('button.btn.sm', { onclick: () => { rec.auto.seed = Math.random().toString(36).slice(2); build(); } }, 'Different riffs')),
      h('div.grid2', {}, f('title', 'Title'), f('artist', 'Artist')), f('credit', 'Credit (optional)', 'Shown with the song and on the results'),
      !auto && h('div.grid2', {}, h('label.f', {}, 'BPM', bpm), h('label.f', {}, 'Snap to', segmented([[2, 'Eighths'], [4, 'Sixteenths'], [3, 'Triplets']], 4, (v) => { rec.div = v; build(); }, 'Snap'))),
      h('div.acts', {}, h('button.btn.main', { onclick: async () => { stopAll(); if (!rec.charts.expert.length) { toast('No notes landed inside the song.'); return; } rec.id = newId('yt-'); await library.put(rec); app.go('youtube', rec.id); } }, auto ? 'Save and play' : 'Snap and save'), h('button.btn', { onclick: () => { stopAll(); stepTap(); } }, 'Tap again'), h('button.btn', { onclick: () => { stopAll(); kind === 'rec' ? stepRecord() : stepChoose(); } }, kind === 'rec' ? 'Record again' : 'Start over'))].filter(Boolean));
  };

  let last = performance.now();
  const loop = () => {
    raf = requestAnimationFrame(loop); const now = performance.now(), dt = (now - last) / 1000; last = now; if (!mode || !tr) return; tr.tick(now); const t = tr.time(now);
    if (mode === 'check') {
      for (const n of check.notes) { if (n.t > t) break; if (!n.state) { n.state = 1; n.held = n.t + n.d; if (t - n.t < 0.15) hw.onHit(n, 'great', false); } }
      hw.draw({ t, notes: check.notes, span: spanOf(settings.noteSpeed), held: 0, beats: check.beats, bpb: 4, spOn: false, whammy: 0, dt });
    }
    if (mode === 'rec') { for (const n of open.values()) n.d = Math.max(0.05, t - n.t); hw.draw({ t, notes: [], span: spanOf(settings.noteSpeed), held, beats: null, bpb: 4, spOn: false, whammy: 0, dt }); if (tr.stalled) status.textContent = 'Waiting for the video…'; else if (t < 0) status.textContent = `Starting in ${Math.ceil(-t)}…`; else if (/^(Wait|Start)/.test(status.textContent)) status.textContent = 'Recording. Play!'; if (tr.ended) stepRecordDone(); }
  };
  const vis = () => document.hidden && mode === 'rec' && (stepRecordDone(), toast('Recording stopped because you left the tab.')); document.addEventListener('visibilitychange', vis);
  createPlayer(pane, videoId, (e) => { stopAll(); fail(e); }).then((p) => { if (dead) { p.destroy(); return; } player = p; title = p.getVideoData?.().title || ''; duration = p.getDuration() || 0; stepChoose(); loop(); }).catch((e) => !dead && fail(e));
  return () => { dead = true; stopAll(); cancelAnimationFrame(raf); removeEventListener('keydown', keyTap, true); document.removeEventListener('visibilitychange', vis); try { player?.destroy(); } catch { /* gone */ } };
}
