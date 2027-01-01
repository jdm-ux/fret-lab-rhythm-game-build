// Songs made from your own audio or from a YouTube recording: building, snapping, JSON.
import { buildCharts, markHopos, markPhrases, phrasesFromBeats, DIFFS, LANES, RULES, assignLanes } from '../core/chart.js';
import { beatAt, timeOfBeat } from '../core/tempo.js';
import { beatGrid } from '../audio/analyze.js';

export function runWorker(job, args, onProgress, transfer = []) {
  return new Promise((ok, bad) => {
    const w = new Worker(new URL('../audio/worker.js', import.meta.url), { type: 'module' });
    w.onmessage = ({ data }) => { if (data.progress !== undefined) onProgress?.(data.progress); else { w.terminate(); data.error ? bad(new Error(data.error)) : ok(data.done); } };
    w.onerror = (e) => { w.terminate(); bad(new Error(e.message || 'Worker failed')); };
    w.postMessage({ job, args }, transfer);
  });
}

/** Snap detected onsets to the beat grid and merge anything that lands on the same spot. */
export function snapOnsets(onsets, beats, div = 4) {
  const map = new Map();
  for (const o of onsets) {
    const b = Math.round(beatAt(beats, o.t) * div) / div; if (b < 0) continue;
    const k = Math.round(b * 48), off = Math.abs(beatAt(beats, o.t) - b), s = o.strength * (1 - off * div * 0.6), old = map.get(k);
    if (!old || s > old.strength) map.set(k, { beat: b, strength: s, pitch: o.pitch, len: o.len });
  }
  const list = [...map.values()].sort((a, b) => a.beat - b.beat);
  // Weak in-between 16ths are usually noise: keep them only when they stand out.
  return list.filter((n) => { const f = ((n.beat % 1) + 1) % 1, half = Math.abs(f - 0.5) < 0.01, on = f < 0.01 || f > 0.99; return on ? n.strength > 0.1 : half ? n.strength > 0.16 : n.strength > 0.3; });
}

export function chartsFromOnsets(onsets, grid, { div = 4, bpb = 4 } = {}) {
  const beats = beatGrid({ ...grid, bpb }), snapped = snapOnsets(onsets, beats, div);
  const strong = snapped.map((n) => n.strength).sort((a, b) => b - a)[Math.floor(snapped.length * 0.14)] ?? 1;
  const notes = snapped.map((n, i) => {
    const t = timeOfBeat(beats, n.beat), nb = snapped[i + 1]?.beat ?? n.beat + 4, gap = timeOfBeat(beats, nb) - t, dur = Math.min(n.len, gap);
    return { t, dur: dur > gap * 0.8 ? gap : dur, beat: n.beat, durBeats: Math.min(nb - n.beat, (dur * grid.bpm) / 60), pitches: [n.pitch], accent: n.strength >= strong && Math.abs(n.beat - Math.round(n.beat)) < 0.01, strength: n.strength, section: Math.floor(n.beat / (bpb * 8)) };
  }).filter((n) => n.t >= 0.3);
  return { beats, charts: buildCharts(notes, { bpb, phrases: phrasesFromBeats(beats, bpb) }) };
}

/** A recorded performance becomes Expert; the easier charts are thinned from it. */
export function chartsFromRecording(raw, grid, { div = 4, bpb = 4, snap = true } = {}) {
  const beats = beatGrid({ ...grid, bpb }), q = (t) => (snap ? Math.round(beatAt(beats, t) * div) / div : beatAt(beats, t)), by = new Map();
  for (const r of raw) { const b = q(r.t), k = Math.round(b * 48), e = Math.max(b, q(r.t + r.d)), o = by.get(k); if (o) { o.m |= r.m; o.end = Math.max(o.end, e); } else by.set(k, { beat: b, m: r.m, end: e }); }
  const list = [...by.values()].sort((a, b) => a.beat - b.beat).filter((n) => n.beat >= 0);
  const expert = list.map((n, i) => { const t = timeOfBeat(beats, n.beat), nx = list[i + 1] ? timeOfBeat(beats, list[i + 1].beat) : t + 9, d = Math.min(timeOfBeat(beats, n.end) - t, nx - t - 0.12); return { t, d: d >= 0.4 ? d : 0, m: n.m, h: 0, sp: -1 }; });
  const phrases = phrasesFromBeats(beats, bpb); markHopos(expert, RULES.expert.hopo); markPhrases(expert, phrases);
  // treat lanes as pitches so the easier charts keep the shape you played
  const top = (m) => 31 - Math.clz32(m);
  const notes = expert.map((n, i) => ({ t: n.t, dur: n.d || 0.1, beat: list[i].beat, durBeats: n.d ? (n.d * grid.bpm) / 60 : 0.2, pitches: n.m & (n.m - 1) ? [60 + top(n.m) * 3, 48] : [60 + top(n.m) * 3], accent: false, section: Math.floor(list[i].beat / 32) }));
  const charts = buildCharts(notes, { bpb, phrases }); charts.expert = expert;
  return { beats, charts };
}

export const sectionsOf = (beats, duration, bpb) => { const out = [], len = bpb * 8; for (let b = 0; b < beats.length - 1 && beats[b] < duration - 2; b += len) out.push({ name: `Bars ${b / bpb + 1}–${b / bpb + 8}`, t0: Math.max(0, beats[b]), t1: Math.min(duration, beats[Math.min(beats.length - 1, b + len)]) }); return out; };

/** Library record -> the shape the game plays. */
export function toPlayable(rec) {
  const beats = beatGrid({ ...rec.grid, duration: rec.duration, bpb: rec.bpb });
  return { id: rec.id, title: rec.title, by: rec.artist, credit: rec.credit, kind: rec.kind, videoId: rec.videoId, ytOffset: rec.ytOffset || 0, bpb: rec.bpb, beats, charts: rec.charts, sections: sectionsOf(beats, rec.duration, rec.bpb), duration: rec.duration, end: rec.duration + (rec.kind === 'youtube' ? 0 : 0.8) };
}

/* ---- JSON ---- */
const r3 = (x) => Math.round(x * 10000) / 10000;
export function exportJSON(rec) {
  const charts = {}; for (const d of DIFFS) charts[d] = (rec.charts[d] || []).map((n) => [r3(n.t), r3(n.d), n.m, n.h ? 1 : 0, n.sp]);
  return JSON.stringify({ format: 'fretlab-chart', version: 1, kind: rec.kind, title: rec.title, artist: rec.artist, credit: rec.credit, videoId: rec.videoId, fileName: rec.fileName, duration: r3(rec.duration), bpb: rec.bpb, grid: { bpm: rec.grid.bpm, offset: r3(rec.grid.offset), drift: (rec.grid.drift || []).map(r3) }, ytOffset: rec.ytOffset || 0, noteFields: ['time', 'sustain', 'laneBits', 'hammerOn', 'starPhrase'], charts });
}
/** Parse and sanity-check a chart file. Files may come from anywhere, so trust nothing. */
export function importJSON(text) {
  let j; try { j = JSON.parse(text); } catch { throw new Error('That file is not valid JSON.'); }
  if (j?.format !== 'fretlab-chart' || !j.charts || typeof j.charts !== 'object') throw new Error('That JSON file is not a Fret Lab chart.');
  const num = (v, lo, hi, def) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : def), str = (v) => (typeof v === 'string' ? v.slice(0, 300) : '');
  const duration = num(j.duration, 1, 7200, 0); if (!duration) throw new Error('The chart has no song length.');
  const charts = {};
  for (const d of DIFFS) {
    const max = (1 << LANES[d]) - 1, seen = new Set();
    charts[d] = (Array.isArray(j.charts[d]) ? j.charts[d] : []).slice(0, 20000).filter((n) => Array.isArray(n) && Number.isFinite(n[0]) && n[0] >= 0 && n[0] <= duration && Number.isInteger(n[2]) && (n[2] & max)).map((n) => ({ t: n[0], d: num(n[1], 0, 60, 0), m: n[2] & max, h: n[3] ? 1 : 0, sp: Number.isInteger(n[4]) ? n[4] : -1 })).sort((a, b) => a.t - b.t).filter((n) => { const k = Math.round(n.t * 1000); if (seen.has(k)) return false; seen.add(k); return true; });
  }
  if (!DIFFS.some((d) => charts[d].length)) throw new Error('The chart contains no playable notes.');
  const kind = j.kind === 'youtube' ? 'youtube' : 'audio', videoId = /^[\w-]{11}$/.test(j.videoId) ? j.videoId : undefined;
  if (kind === 'youtube' && !videoId) throw new Error('The chart is for YouTube but has no valid video ID.');
  return { kind, title: str(j.title) || 'Untitled', artist: str(j.artist), credit: str(j.credit), videoId, fileName: str(j.fileName), duration, bpb: [2, 3, 4, 6].includes(j.bpb) ? j.bpb : 4, grid: { bpm: num(j.grid?.bpm, 30, 300, 120), offset: num(j.grid?.offset, -10, 600, 0), drift: Array.isArray(j.grid?.drift) ? j.grid.drift.slice(0, 20000).map((v) => num(v, -5, 5, 0)) : [] }, ytOffset: num(j.ytOffset, -2, 2, 0), charts };
}
export { assignLanes };
