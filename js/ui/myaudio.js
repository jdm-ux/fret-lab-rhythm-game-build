// Music mode 2: your own files. Decoded, analysed and stored in this browser only.
import { h, $, toast, fmtTime, download, segmented, ms } from './dom.js';
import { library, settings, TOUCH } from '../core/store.js';
import { audio } from '../audio/engine.js';
import { runWorker, chartsFromOnsets, chartsFromRecording, toPlayable, exportJSON, importJSON } from '../modes/custom.js';
import { keepStorage } from './install.js';
import { composeOnsets } from '../modes/auto.js';
import { beatGrid } from '../audio/analyze.js';
import { songPanel } from './songs.js';
import { editorPage } from './editor.js';
import { openYouTubeSong } from './ytstudio.js';

const buffers = new Map(); // decoded audio for this visit, newest two only
export async function decoded(rec) {
  if (buffers.has(rec.id)) return buffers.get(rec.id);
  const blob = await library.audio(rec.id); if (!blob) throw new Error('The audio for this song is missing. Add the file again.');
  await audio.init(); const b = await audio.ctx.decodeAudioData(await blob.arrayBuffer()); buffers.set(rec.id, b); if (buffers.size > 2) buffers.delete(buffers.keys().next().value); return b;
}
async function slowed(buf, speed, on) {
  if (speed === 1) return buf; const ch = Array.from({ length: Math.min(2, buf.numberOfChannels) }, (_, i) => buf.getChannelData(i).slice()), out = await runWorker('stretch', { channels: ch, speed }, on, ch.map((c) => c.buffer));
  const b = audio.ctx.createBuffer(out.length, out[0].length, buf.sampleRate); out.forEach((c, i) => b.copyToChannel(c, i)); return b;
}
async function mono22k(buf) { const o = new OfflineAudioContext(1, Math.ceil(buf.duration * 22050), 22050), s = o.createBufferSource(); s.buffer = buf; s.connect(o.destination); s.start(); return (await o.startRendering()).getChannelData(0); }

export async function analyzeBuffer(buf, on) { const x = await mono22k(buf); return runWorker('analyze', { x, sr: 22050 }, on, [x.buffer]); }
export const newId = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/** List of saved songs plus the detail panel. Shared by My Audio and YouTube. */
export async function libraryView(app, el, { kind, pick, empty }) {
  const recs = (await library.list()).filter((r) => r.kind === kind).sort((a, b) => b.added - a.added), list = h('ul.lib'), detail = h('div');
  const select = (rec) => { for (const b of list.querySelectorAll('.pick')) b.setAttribute('aria-pressed', String(b.dataset.id === rec.id)); detail.replaceChildren(panelFor(app, rec, kind)); };
  for (const r of recs) list.append(h('li', {}, h('button.pick', { 'data-id': r.id, 'aria-pressed': 'false', onclick: () => select(r) }, h('b', {}, r.title), h('small', {}, [r.artist, fmtTime(r.duration), `${Math.round(r.grid.bpm * 10) / 10} BPM`].filter(Boolean).join(' · ')), r.credit && h('small', {}, r.credit))));
  el.append(recs.length ? h('div.cols', {}, h('section.panel', {}, h('h3', {}, 'Your songs'), list), detail) : h('p.dim', {}, empty));
  const first = recs.find((r) => r.id === pick) || recs[0]; if (first) select(first);
}

function panelFor(app, rec, kind) {
  const song = toPlayable(rec), tab = kind === 'youtube' ? 'youtube' : 'audio', back = () => app.go(tab, rec.id);
  const save = async () => { await library.put(rec); app.go(tab, rec.id); };
  const launch = async (o) => {
    if (kind === 'youtube') return openYouTubeSong(app, song, o, back);
    const sp = o.practice?.speed ?? 1, buf = await decoded(rec); if (sp !== 1) toast('Slowing the song down without changing its pitch…'); return app.play({ song, ...o, buffer: await slowed(buf, sp), back });
  };
  const del = h('button.btn.sm', { onclick: async () => { if (del.dataset.sure) { await library.remove(rec.id); buffers.delete(rec.id); app.go(tab); } else { del.dataset.sure = 1; del.textContent = 'Really delete?'; setTimeout(() => { delete del.dataset.sure; del.textContent = 'Delete'; }, 3000); } } }, 'Delete');
  const details = detailsForm(rec, async (regen) => { if (regen) rebuild(rec); await save(); });
  const wrap = h('div'); details.hidden = true;
  wrap.append(songPanel(app, { song, launch, tools: [kind === 'audio' && h('button.btn.sm', { onclick: () => app.duelSetup({ song, back, getBuffer: () => decoded(rec) }) }, 'Two players'), h('button.btn.sm', { onclick: () => app.page((el) => editorPage(app, el, rec, back)) }, 'Edit notes'), h('button.btn.sm', { onclick: () => (details.hidden = !details.hidden) }, 'Details and timing'), h('button.btn.sm', { onclick: () => download(`${rec.title.replace(/[^\w -]+/g, '').trim() || 'chart'}.fretlab.json`, exportJSON(rec)) }, 'Save chart as JSON'), del] }), details);
  return wrap;
}

/** Rebuild all four charts from the stored analysis or recording with the current grid. */
export function rebuild(rec) {
  const opt = { div: rec.div || 4, bpb: rec.bpb };
  if (rec.auto) rec.onsets = composeOnsets({ grid: rec.grid, duration: rec.duration, bpb: rec.bpb, ...rec.auto });
  if (rec.onsets) rec.charts = chartsFromOnsets(rec.onsets, { ...rec.grid, duration: rec.duration }, opt).charts;
  else if (rec.raw) rec.charts = chartsFromRecording(rec.raw, { ...rec.grid, duration: rec.duration }, opt).charts;
}

/** Title, credit, BPM and offset. onSave(regenerate) */
export function detailsForm(rec, onSave, { player } = {}) {
  const txt = (k, label, ph) => { const i = h('input', { type: 'text', value: rec[k] || '', placeholder: ph, maxlength: '300', onchange: () => (rec[k] = i.value.trim()) }); return h('label.f', {}, label, i); };
  const bpm = h('input', { type: 'number', step: '0.01', min: '30', max: '300', value: String(+rec.grid.bpm.toFixed(3)), 'aria-label': 'BPM' }), off = h('input', { type: 'number', step: '1', value: String(Math.round(rec.grid.offset * 1000)), 'aria-label': 'First beat in ms' });
  const from = { bpm: rec.grid.bpm, offset: rec.grid.offset }; let stop = null;
  const sync = () => { const b = Number(bpm.value), o = Number(off.value) / 1000; if (b >= 30 && b <= 300 && Math.abs(b - rec.grid.bpm) > 1e-3) { rec.grid = { bpm: b, offset: rec.grid.offset, drift: [] }; } if (Number.isFinite(o)) rec.grid.offset = o; };
  const mul = (k) => { bpm.value = String(+(Number(bpm.value) * k).toFixed(3)); sync(); };
  const nudge = (d) => { off.value = String(Number(off.value) + d); sync(); if (stop) { stop(); listen(); } };
  const btn = h('button.btn.sm', { onclick: () => (stop ? stop() : listen()) }, 'Listen with clicks');
  const listen = async () => { // plays 15 s with a metronome on the grid, to check BPM and offset by ear
    sync(); const buf = await decoded(rec), ctx = audio.ctx, s = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = 0.55; s.buffer = buf; s.connect(g); g.connect(audio.sfx); const at = ctx.currentTime + 0.1, a = Math.min(rec.duration * 0.3, 30), beats = beatGrid({ ...rec.grid, duration: rec.duration, bpb: rec.bpb }); s.start(at, a, 15);
    const clicks = ctx.createGain(); clicks.connect(audio.sfx); beats.forEach((t, i) => t >= a && t < a + 15 && audio.synth.hit('p', at + t - a, i % rec.bpb ? 0.8 : 1.3, clicks)); btn.textContent = 'Stop'; stop = () => { s.onended = null; try { s.stop(); } catch { /* ended */ } clicks.disconnect(); btn.textContent = 'Listen with clicks'; stop = null; }; s.onended = () => stop?.();
  };
  let taps = []; const tapB = h('button.btn.sm', { onclick: (e) => { const now = e.timeStamp / 1000; if (taps.length && now - taps[taps.length - 1] > 2.5) taps = []; taps.push(now); if (taps.length > 3) { const r = fitTaps(taps); bpm.value = r.bpm.toFixed(1); sync(); } } }, 'Tap tempo');
  for (const i of [bpm, off]) i.addEventListener('change', sync);
  const el = h('section.panel', {}, h('h3', {}, 'Details and timing'), h('div.grid2', {}, txt('title', 'Title', 'Song title'), txt('artist', 'Artist', '')), txt('credit', 'Credit (optional, shown with the song and on the results)', 'e.g. “Song” by Artist, CC BY 4.0, example.org'),
    h('div.bar', {}, h('label.f', {}, 'BPM', bpm), h('button.btn.sm', { onclick: () => mul(0.5) }, 'Half'), h('button.btn.sm', { onclick: () => mul(2) }, 'Double'), rec.kind === 'audio' && tapB, h('label.f', {}, 'First beat (ms)', off), h('button.btn.sm', { onclick: () => nudge(-10) }, '−10'), h('button.btn.sm', { onclick: () => nudge(10) }, '+10')),
    h('label.f', {}, 'Snap notes to', segmented([[2, 'Eighths'], [4, 'Sixteenths'], [3, 'Triplets']], rec.div || 4, (v) => (rec.div = v), 'Snap')),
    rec.kind === 'youtube' && h('label.f', {}, `Video sync for this song (ms). Raise it if notes come early.`, (() => { const i = h('input', { type: 'number', step: '5', value: String(Math.round((rec.ytOffset || 0) * 1000)), onchange: () => (rec.ytOffset = Math.max(-2, Math.min(2, Number(i.value) / 1000 || 0))) }); return i; })()),
    h('div.acts', {}, h('button.btn', { onclick: () => { stop?.(); sync(); onSave(false); } }, 'Save'), (rec.onsets || rec.raw) && h('button.btn', { onclick: () => { stop?.(); sync(); onSave(true); } }, 'Save and rebuild all charts'), rec.kind === 'audio' && btn),
    (rec.onsets || rec.raw) && h('p.dim', {}, 'Rebuilding uses the new BPM and first beat, and replaces any notes you edited by hand.'));
  return el;
}

/** Least-squares tempo from tap times (seconds). Returns bpm and the time of the first beat. */
export function fitTaps(t) {
  const n = t.length, gaps = t.slice(1).map((x, i) => x - t[i]).sort((a, b) => a - b), med = gaps[gaps.length >> 1]; let k = 0; const idx = t.map((x, i) => (i ? (k += Math.max(1, Math.round((x - t[i - 1]) / med))) : 0));
  const mi = idx.reduce((a, b) => a + b) / n, mt = t.reduce((a, b) => a + b) / n; let num = 0, den = 0; idx.forEach((i, q) => { num += (i - mi) * (t[q] - mt); den += (i - mi) ** 2; }); const T = num / den; return { bpm: 60 / T, offset: mt - T * mi };
}

export function audioScreen(app, el, pick) {
  const status = h('div'), file = h('input', { type: 'file', accept: 'audio/*,.mp3,.wav,.ogg,.json', multiple: false, hidden: true, onchange: () => file.files[0] && take([...file.files]) });
  const drop = h('section.drop', {}, h('h2', {}, TOUCH ? 'Add a song' : 'Drop a song here'), h('p', {}, 'MP3, WAV or OGG. It stays on this device: nothing is uploaded.'), h('button.btn.main', { onclick: () => file.click() }, 'Choose a file'), h('p.dim', {}, 'You can also add a chart saved as JSON.'), file, status);
  const over = (e) => { e.preventDefault(); drop.classList.add('over'); }, leave = (e) => { if (!e.relatedTarget) drop.classList.remove('over'); }, dropped = (e) => { e.preventDefault(); drop.classList.remove('over'); take([...e.dataTransfer.files]); };
  addEventListener('dragover', over); addEventListener('dragleave', leave); addEventListener('drop', dropped);
  let busy = false, pendingChart = null;
  const say = (t, p) => status.replaceChildren(h('p', {}, t), p !== undefined ? h('progress', { max: 1, value: p }) : ''), fail = (t) => status.replaceChildren(h('p.err', { role: 'alert' }, t));
  const take = async (files) => {
    if (busy || !files.length) return; busy = true;
    try {
      const js = files.find((f) => /\.json$/i.test(f.name)), au = files.find((f) => f !== js);
      if (js) pendingChart = importJSON(await js.text());
      if (pendingChart?.kind === 'youtube') { const rec = { ...pendingChart, id: newId('yt-'), added: Date.now() }; await library.put(rec); app.go('youtube', rec.id); return; }
      if (js && !au) { const same = (await library.list()).find((r) => r.kind === 'audio' && r.fileName && r.fileName === pendingChart.fileName && Math.abs(r.duration - pendingChart.duration) < 0.5); if (same) { Object.assign(same, { charts: pendingChart.charts, grid: pendingChart.grid, title: pendingChart.title, artist: pendingChart.artist, credit: pendingChart.credit, bpb: pendingChart.bpb }); await library.put(same); pendingChart = null; toast('Chart loaded onto your saved song.'); app.go('audio', same.id); return; } say(`Chart “${pendingChart.title}” is ready. Now add its audio file${pendingChart.fileName ? ` (${pendingChart.fileName})` : ''}.`); return; }
      if (!au) return; if (au.size > 300e6) throw new Error('That file is over 300 MB. Try a shorter or compressed version.');
      say('Reading the file…', 0); await audio.init(); let buf; try { buf = await audio.ctx.decodeAudioData(await au.arrayBuffer()); } catch { throw new Error(`Your browser could not read “${au.name}” as audio. Try converting it to MP3 or WAV.`); }
      if (buf.duration < 5) throw new Error('That is under five seconds long, too short to chart.'); if (buf.duration > 1200) throw new Error('Songs can be up to 20 minutes long.');
      const rec = { id: newId('au-'), kind: 'audio', fileName: au.name, title: au.name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' '), artist: '', credit: '', duration: buf.duration, bpb: 4, div: 4, added: Date.now() };
      say('Finding the beat…', 0); const a = await analyzeBuffer(buf, (p) => say('Finding the beat…', p)); rec.grid = { bpm: a.bpm, offset: a.offset, drift: a.drift }; rec.onsets = a.onsets;
      if (pendingChart) { if (Math.abs(pendingChart.duration - buf.duration) > 1.5) toast('This audio is a different length from the chart, so notes may not line up.'); Object.assign(rec, { charts: pendingChart.charts, grid: pendingChart.grid, title: pendingChart.title, artist: pendingChart.artist, credit: pendingChart.credit, bpb: pendingChart.bpb }); pendingChart = null; } else rebuild(rec);
      if (rec.charts.expert.length < 8) throw new Error('Too few clear notes were found to build a chart. Music with a clear beat works best.');
      await library.put(rec, au); keepStorage(); buffers.set(rec.id, buf); toast(`Charted at ${Math.round(a.bpm * 10) / 10} BPM${a.steady ? '' : ', following the band’s tempo changes'}${a.confidence < 0.35 ? '. The beat was hard to find, so check the BPM' : ''}.`); app.go('audio', rec.id);
    } catch (e) { console.warn(e); fail(e.name === 'QuotaExceededError' ? 'This browser is out of storage space. Delete a song and try again.' : e.message); } finally { busy = false; }
  };
  app.takeFiles = take; // used by the tests
  const holder = h('div', { style: { 'margin-top': '26px' } }); el.append(drop, holder); libraryView(app, holder, { kind: 'audio', pick, empty: 'Songs you add will be listed here.' }).catch((e) => fail(`Could not open your song library: ${e.message}`));
  return () => { removeEventListener('dragover', over); removeEventListener('dragleave', leave); removeEventListener('drop', dropped); };
}
