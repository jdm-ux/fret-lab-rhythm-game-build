// Synthetic songs with known answers.  node tests/analyze.test.js
import assert from 'node:assert/strict';
import { analyze, beatGrid, stretch } from '../js/audio/analyze.js';
import { chartsFromOnsets, chartsFromRecording, exportJSON, importJSON } from '../js/modes/custom.js';
import { DIFFS, LANES, popcount } from '../js/core/chart.js';
import { parseVideoId, VideoClock } from '../js/modes/youtube.js';

const sr = 22050; let seed = 1; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
function synth({ bpm, offset, secs, wander = 0 }) {
  const x = new Float32Array(sr * secs), hits = [], T = 60 / bpm, w = (b) => wander * Math.sin((2 * Math.PI * b) / 90);
  const tone = (t, f, d, a, noise = 0) => { const s = Math.round(t * sr); for (let i = 0; i < d * sr && s + i < x.length; i++) { const u = i / sr; x[s + i] += a * Math.min(1, (d - u) * 12) * Math.exp(-u * 7) * (Math.sin(2 * Math.PI * f * u) + 0.4 * Math.sin(4 * Math.PI * f * u)) + noise * rnd() * Math.exp(-u * 40); } };
  const scale = [392, 440, 494, 587, 659, 587, 494, 440];
  for (let b = 0; offset + b * T + 0.6 < secs; b++) {
    const t = offset + b * T + w(b); tone(t, b % 4 === 0 ? 55 : 70, 0.25, b % 4 === 0 ? 0.6 : 0.25, 0.15); tone(t, scale[b % 8], 0.4, 0.3); hits.push(t);
    if (b % 2) { tone(t + T / 2, scale[(b + 3) % 8], 0.3, 0.28, 0.05); hits.push(t + T / 2); }
  }
  for (let i = 0; i < x.length; i++) x[i] += rnd() * 0.004;
  return { x, hits };
}
console.log('Audio analysis');
for (const c of [{ bpm: 120, offset: 0.37, secs: 60 }, { bpm: 97.3, offset: 1.21, secs: 90 }, { bpm: 152, offset: 0.1, secs: 60 }, { bpm: 74, offset: 0.5, secs: 60 }]) {
  const { x, hits } = synth(c), a = analyze(x, sr);
  const ratio = a.bpm / c.bpm, r = [0.5, 1, 2].reduce((p, q) => (Math.abs(q - ratio) < Math.abs(p - ratio) ? q : p));
  assert.ok(Math.abs(ratio / r - 1) < 0.0008, `bpm ${c.bpm} -> ${a.bpm}`);
  const found = hits.filter((h) => a.onsets.some((o) => Math.abs(o.t - h) < 0.03)).length / hits.length;
  const errs = a.onsets.map((o) => hits.reduce((b, h) => (Math.abs(o.t - h) < Math.abs(b) ? o.t - h : b), 9)).filter((e) => Math.abs(e) < 0.03), bias = errs.reduce((p, q) => p + q, 0) / errs.length;
  assert.ok(found > 0.95, `recall ${found}`); assert.ok(Math.abs(bias) < 0.006, `bias ${bias}`);
  const beats = beatGrid({ ...a }), late = hits.slice(-20).map((h) => Math.min(...beats.map((b) => Math.abs((h - b) / (60 / a.bpm) * 4 - Math.round((h - b) / (60 / a.bpm) * 4)) * 15 / a.bpm)));
  assert.ok(Math.max(...late) < 0.015, `grid at end ${Math.max(...late)}`);
  console.log(`  ok  ${c.bpm} BPM -> ${a.bpm.toFixed(2)}, onsets found ${(found * 100).toFixed(0)}%, mean timing error ${(bias * 1000).toFixed(1)} ms, grid error at end ${(Math.max(...late) * 1000).toFixed(1)} ms`);
}
{
  const c = { bpm: 110, offset: 0.4, secs: 100, wander: 0.06 }, { x, hits } = synth(c), a = analyze(x, sr); assert.ok(!a.steady, 'drift not noticed');
  const { charts } = chartsFromOnsets(a.onsets, { ...a }), worst = Math.max(...charts.hard.map((n) => Math.min(...hits.map((h) => Math.abs(h - n.t))))), mean = charts.hard.reduce((p, n) => p + Math.min(...hits.map((h) => Math.abs(h - n.t))), 0) / charts.hard.length;
  assert.ok(mean < 0.015, `mean ${mean}`); console.log(`  ok  band that wanders ±60 ms: charted notes average ${(mean * 1000).toFixed(1)} ms from the sound (worst ${(worst * 1000).toFixed(0)})`);
}
{
  const { x } = synth({ bpm: 128, offset: 0.3, secs: 60 }), a = analyze(x, sr), { charts } = chartsFromOnsets(a.onsets, a), k = DIFFS.map((d) => charts[d].length);
  assert.ok(k[0] < k[1] && k[1] <= k[2] && k[2] <= k[3] && k[0] > 20, k.join()); for (const d of DIFFS) for (const n of charts[d]) assert.ok(n.m < 1 << LANES[d] && n.m > 0);
  console.log(`  ok  four difficulties from audio: ${k.join(' / ')} notes`);
  const rec = { kind: 'audio', title: 'T <b>', artist: 'A', credit: 'CC BY 4.0', duration: 60, bpb: 4, grid: { bpm: a.bpm, offset: a.offset, drift: [] }, charts }, back = importJSON(exportJSON(rec));
  for (const d of DIFFS) { assert.equal(back.charts[d].length, charts[d].length); back.charts[d].forEach((n, i) => { assert.ok(Math.abs(n.t - charts[d][i].t) < 1e-4); assert.equal(n.m, charts[d][i].m); assert.equal(n.h, charts[d][i].h); assert.equal(n.sp, charts[d][i].sp); }); } assert.equal(back.credit, 'CC BY 4.0');
  for (const bad of ['{', '{}', '{"format":"fretlab-chart","charts":{"easy":[["x"]]},"duration":9}']) assert.throws(() => importJSON(bad)); console.log('  ok  JSON save and load is lossless; broken files are refused');
}
{ // stretch keeps length, pitch and attack times
  const n = 44100 * 6, x = new Float32Array(n), times = [0.5, 1.5, 2.5, 3.5, 4.5]; for (const t of times) for (let i = 0; i < 20000; i++) x[t * 44100 + i] += Math.sin((2 * Math.PI * 440 * i) / 44100) * Math.exp(-i / 7000) * 0.7;
  for (const sp of [0.5, 0.75]) { const [y] = stretch([x], sp); let worst = 0; for (const t of times) { const c = Math.round((t / sp) * 44100); let i = c - 6000; while (Math.abs(y[i]) < 0.15 && i < c + 6000) i++; worst = Math.max(worst, Math.abs(i - c) / 44100); } let z = 0; const a = Math.round((1.5 / sp + 0.1) * 44100); for (let i = a; i < a + 4410; i++) if (y[i] <= 0 && y[i + 1] > 0) z++; assert.ok(Math.abs(z * 10 - 440) <= 12, `pitch ${z * 10}`); assert.ok(worst < 0.03, `attack ${worst}`); console.log(`  ok  ${sp * 100}% speed keeps pitch (${z * 10} Hz for 440), attacks within ${(worst * 1000).toFixed(0)} ms`); }
}
{
  const raw = []; for (let i = 0; i < 64; i++) raw.push({ t: 1 + i * 0.5 + rnd() * 0.04, d: i % 8 === 7 ? 0.9 : 0.1, m: 1 << i % 5 }); raw.push({ t: 1.02, d: 0.1, m: 4 });
  const { charts } = chartsFromRecording(raw, { bpm: 120, offset: 1, duration: 40 }); charts.expert.forEach((n) => assert.ok(Math.abs(n.t * 4 - Math.round(n.t * 4)) < 1e-6)); assert.equal(popcount(charts.expert[0].m), 2); assert.ok(charts.easy.length < 64); console.log('  ok  recorded take snaps to the tapped BPM, chords merge, easier charts thin out');
}
console.log('YouTube');
for (const [u, w] of [['https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3', 'dQw4w9WgXcQ'], ['youtu.be/dQw4w9WgXcQ?si=x', 'dQw4w9WgXcQ'], ['https://music.youtube.com/watch?v=dQw4w9WgXcQ', 'dQw4w9WgXcQ'], ['https://youtube.com/shorts/dQw4w9WgXcQ', 'dQw4w9WgXcQ'], ['https://evil.com/watch?v=dQw4w9WgXcQ', null], ['hello', null]]) assert.equal(parseVideoId(u), w);
console.log('  ok  link parsing');
{ // clock: steps of 250 ms with jittery delivery, a stall, then resume
  let real = 0, playing = true, rep = 0, due = 0; const p = { getPlayerState: () => (playing ? 1 : 3), getCurrentTime: () => rep, getDuration: () => 200 }, c = new VideoClock(p); c.expected = 200; let worst = 0, prev = -1;
  for (let ms = 1; ms < 20000; ms += 16.7) { if (ms > 9000 && ms < 11000) playing = false; else playing = true; if (playing) real += 0.0167; if (ms >= due) { rep = real; due = ms + 250 + rnd() * 30; } c.tick(ms); const t = c.time(ms); if (ms > 4000 && !(ms > 8900 && ms < 11600)) { worst = Math.max(worst, Math.abs(t - real)); assert.ok(t >= prev - 0.03, 'went backwards'); } if (ms > 9100 && ms < 10900) assert.ok(c.stalled); prev = t; }
  assert.ok(worst < 0.04, `${worst}`); console.log(`  ok  smoothed clock stays within ${(worst * 1000).toFixed(0)} ms of the video, freezes while buffering`);
}
