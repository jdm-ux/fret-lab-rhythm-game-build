// Headless tests of songs, charts, judging and the autoplay bot.  node tests/engine.test.js
import assert from 'node:assert/strict';
import { SETLIST, getSong } from '../js/songs/arranger.js';
import { DIFFS, LANES, popcount, lanesOf } from '../js/core/chart.js';
import { Engine } from '../js/core/engine.js';
import { Bot } from '../js/core/bot.js';

let pass = 0;
const test = (name, fn) => { fn(); pass++; console.log('  ok  ' + name); };

function play(song, diff, mode, { rate = 1, fps = 60, jitter = 0 } = {}) {
  const notes = song.charts[diff];
  const eng = new Engine({ notes, diff, mode, rate });
  const bot = new Bot(notes, mode);
  const send = (e) => {
    if (e.type === 'strum') eng.strum(e.t);
    else eng.fret(e.lane, e.type === 'down', e.t);
  };
  for (let t = -1; t < song.end + 1 && !eng.failed; t += (rate / fps) * (1 + jitter * (Math.random() - 0.5))) {
    bot.advance(t, send); eng.update(t);
    if (eng.sp >= 0.5) eng.activateStar(t);
  }
  return eng;
}

console.log('Built-in setlist');
test('39 songs, each 60-120 seconds', () => {
  assert.equal(SETLIST.length, 39); assert.equal(new Set(SETLIST.map((s) => s.id)).size, 39);
  for (const s of SETLIST) { const d = getSong(s.id).duration; assert.ok(d >= 60 && d <= 120, `${s.id} ${d}`); }
});
test('every chart note is a real lead-guitar note at exactly the same time', () => {
  for (const s of SETLIST) {
    const c = getSong(s.id), lead = new Set(c.events.filter((e) => e.i === 'lead').map((e) => e.t));
    for (const d of DIFFS) for (const n of c.charts[d]) assert.ok(lead.has(n.t), `${s.id} ${d} ${n.t}`);
  }
});
test('lanes stay in range and density rises with difficulty', () => {
  for (const s of SETLIST) {
    const c = getSong(s.id);
    for (const d of DIFFS) for (const n of c.charts[d]) assert.ok(n.m > 0 && n.m < 1 << LANES[d]);
    const k = DIFFS.map((d) => c.charts[d].length);
    assert.ok(k[0] < k[1] && k[1] <= k[2] && k[2] <= k[3], `${s.id} ${k}`);
  }
});
test('Easy is relaxed: under 1.4 notes/s, no chords, no hammer-ons', () => {
  for (const s of SETLIST) { const c = getSong(s.id).charts.easy; assert.ok(c.length / getSong(s.id).duration < 1.4); assert.ok(c.every((n) => popcount(n.m) === 1 && !n.h)); }
});
test('sustains never overlap the next note', () => {
  for (const s of SETLIST) for (const d of DIFFS) { const c = getSong(s.id).charts[d]; c.forEach((n, i) => c[i + 1] && assert.ok(n.t + n.d < c[i + 1].t - 0.05, `${s.id} ${d} ${n.t}`)); }
});
test('lanes follow the melody (never the opposite way more than 15% of the time)', () => {
  for (const s of SETLIST) for (const d of DIFFS) {
    const c = getSong(s.id), pitch = new Map(c.notes.map((n) => [n.t, n.pitches[0]])), ch = c.charts[d];
    let same = 0, opp = 0, tot = 0;
    for (let i = 1; i < ch.length; i++) {
      const dp = Math.sign(pitch.get(ch[i].t) - pitch.get(ch[i - 1].t)), dl = Math.sign(Math.max(...lanesOf(ch[i].m)) - Math.max(...lanesOf(ch[i - 1].m)));
      if (!dp) continue;
      tot++; if (dp === dl) same++; else if (dl) opp++;
    }
    assert.ok(opp / tot < 0.15 && same / tot > 0.7, `${s.id} ${d}: same ${(same / tot).toFixed(2)} opposite ${(opp / tot).toFixed(2)}`);
  }
});

console.log('Autoplay bot');
for (const mode of ['strum', 'tap']) test(`100% on all 156 charts, ${mode} mode (at 20, 60 and 144 fps, and at 50% speed)`, () => {
  for (const s of SETLIST) for (const d of DIFFS) for (const o of [{ fps: 20, jitter: 1 }, { fps: 60 }, { fps: 144 }, { rate: 0.5 }]) {
    const e = play(getSong(s.id), d, mode, o);
    assert.equal(e.accuracy, 1, `${s.id} ${d} ${mode}`); assert.equal(e.counts.perfect, e.total); assert.equal(e.maxStreak, e.total); assert.equal(e.stars, 5);
  }
});

console.log('Judging');
const N = (t, m, x = {}) => ({ t, m, d: 0, h: 0, sp: -1, ...x });
const mk = (notes, o = {}) => { const log = []; return [new Engine({ notes, diff: 'expert', on: (k, d) => log.push([k, d]), ...o }), log]; };
test('timing grades', () => {
  for (const [dt, g] of [[0, 'perfect'], [-0.03, 'perfect'], [0.05, 'great'], [-0.09, 'good']]) {
    const [e] = mk([N(1, 1)]); e.fret(0, true, 0.5); e.strum(1 + dt); e.update(3); assert.equal(e.counts[g], 1, `${dt}`);
  }
  const [e] = mk([N(1, 1)]); e.fret(0, true, 0.5); e.strum(1.13); e.update(3); assert.equal(e.counts.miss, 1);
});
test('wrong fret misses; lower frets may stay down for single notes; chords are exact', () => {
  let [e] = mk([N(1, 2)]); e.fret(2, true, 0.5); e.strum(1); e.update(3); assert.equal(e.counts.miss, 1);
  [e] = mk([N(1, 4)]); e.fret(0, true, 0.5); e.fret(2, true, 0.6); e.strum(1); assert.equal(e.hits, 1);
  [e] = mk([N(1, 5)]); e.fret(0, true, 0.5); e.fret(1, true, 0.5); e.fret(2, true, 0.5); e.strum(1); e.update(3); assert.equal(e.hits, 0);
});
test('strumming slightly before the fret lands still counts', () => { const [e] = mk([N(1, 2)]); e.strum(0.98); e.fret(1, true, 1.02); assert.equal(e.hits, 1); });
test('hammer-on and pull-off need no strum, but need the previous note', () => {
  let [e] = mk([N(1, 1), N(1.12, 2, { h: 1 }), N(1.24, 1, { h: 1 })]);
  e.fret(0, true, 0.9); e.strum(1); e.fret(1, true, 1.12); e.fret(1, false, 1.24); assert.equal(e.hits, 3);
  [e] = mk([N(1, 1), N(1.12, 2, { h: 1 })]); e.fret(1, true, 1.12); e.update(3); assert.equal(e.hits, 0);
});
test('hammer-on fretted early still lands; strumming it too is not punished', () => {
  const [e] = mk([N(1, 1), N(1.3, 2, { h: 1 })]); e.fret(0, true, 0.9); e.strum(1); e.fret(1, true, 1.1); for (let t = 1.1; t < 1.35; t += 0.016) e.update(t);
  assert.equal(e.hits, 2); e.strum(1.35); e.update(2); assert.equal(e.streak, 2);
});
test('sustain scores while held, stops when released', () => {
  const run = (rel) => { const [e] = mk([N(1, 1, { d: 1 })]); e.fret(0, true, 0.9); e.strum(1); e.fret(0, false, rel); e.update(3); return e.score; };
  assert.ok(Math.abs(run(2.1) - 100) < 1e-6); assert.ok(run(1.5) < 80 && run(1.5) > 70);
});
test('multiplier reaches 4x and star power doubles the score', () => {
  const notes = Array.from({ length: 40 }, (_, i) => N(1 + i * 0.5, 1, { sp: i < 4 ? 0 : i < 8 ? 1 : -1 }));
  const [e] = mk(notes); e.fret(0, true, 0.5);
  notes.forEach((n, i) => { e.strum(n.t); if (i === 30) { assert.equal(e.mult, 4); const a = e.score; assert.ok(e.activateStar(n.t + 0.1)); e.strum(notes[31].t); assert.equal(e.score - a, 400); } });
});
test('overstrum breaks the combo on Medium+, never on Easy', () => {
  for (const [diff, want] of [['medium', 0], ['easy', 1]]) { const [e] = mk([N(1, 1), N(5, 1)], { diff }); e.fret(0, true, 0.5); e.strum(1); e.strum(2.5); e.update(3); assert.equal(e.streak, want); }
});
test('fails when the meter empties, unless no-fail or Easy', () => {
  const notes = Array.from({ length: 60 }, (_, i) => N(1 + i * 0.3, 1));
  for (const [o, want] of [[{}, true], [{ noFail: true }, false], [{ diff: 'easy' }, false]]) { const [e] = mk(notes, o); e.update(30); assert.equal(e.failed, want); }
});
test('tap mode: chords, and stray taps', () => {
  const [e] = mk([N(1, 5)], { mode: 'tap' }); e.fret(0, true, 0.98); e.fret(2, true, 1.03); assert.equal(e.hits, 1); e.fret(1, true, 2); assert.equal(e.streak, 0);
});
test('holding every fret and mashing strum does not pass Expert', () => {
  const c = getSong('toccata'); const e = new Engine({ notes: c.charts.expert, diff: 'expert' });
  for (let l = 0; l < 5; l++) e.fret(l, true, -1); for (let t = 0; t < c.end; t += 0.1) { e.update(t); e.strum(t); } assert.ok(e.accuracy < 0.3, `${e.accuracy}`);
});
console.log(`${pass} groups passed`);

/* ---- automatic charts ---- */
const { fitBeats, slipAtEnd, alignShift, composeOnsets } = await import('../js/modes/auto.js');
const { chartsFromOnsets } = await import('../js/modes/custom.js');
console.log('Automatic charts');
const wob = (i, s) => (Math.sin(i * 12.9 + s) + Math.sin(i * 7.7 + s * 2)) * s; // repeatable human-ish jitter
test('tapped beats: tempo, a skip ahead, and a band that slows down', () => {
  const T = 60 / 127.4, a = Array.from({ length: 32 }, (_, i) => 3.2 + i * T + wob(i, 0.018)), b = Array.from({ length: 16 }, (_, i) => 3.2 + (i + 110) * T + wob(i, 0.02));
  const one = fitBeats(a), two = fitBeats([...a, ...b]); assert.ok(Math.abs(one.bpm - 127.4) < 0.5, one.bpm); assert.ok(Math.abs(two.bpm - 127.4) < 0.06, two.bpm);
  assert.ok(slipAtEnd(two, 200) < slipAtEnd(one, 200) / 4); const at = (k) => two.offset + (k * 60) / two.bpm; assert.ok(Math.abs(at(400) - (3.2 + 400 * T)) < 0.06, 'still on the beat three minutes in');
  let t = 1, band = []; for (let i = 0; i < 200; i++) { band.push(t); t += 0.5 + 0.02 * Math.sin(i / 30); } const f = fitBeats(band.map((x, i) => x + wob(i, 0.01))); const worst = Math.max(...band.map((x, k) => Math.abs(f.offset + (k * 60) / f.bpm + f.drift[k] - x))); assert.ok(worst < 0.03, `worst ${worst}`);
  assert.equal(fitBeats([1, 2]), null);
});
test('lining a file up with the video from taps', () => { const grid = { bpm: 100, offset: 0.4 }; for (const s of [-0.25, -0.1, 0, 0.13, 0.28]) { const taps = Array.from({ length: 12 }, (_, i) => 0.4 + s + (i + 8) * 0.6 + wob(i, 0.012)); assert.ok(Math.abs(alignShift(taps, grid, 100) - s) < 0.015); } });
test('composed charts: on the beat, playable, rising density, repeatable, within limits', () => {
  for (const feel of ['calm', 'steady', 'busy']) for (const bpm of [72, 120, 174]) for (const seed of ['a', 'b', 'c']) {
    const grid = { bpm, offset: 2, drift: [] }, opt = { grid, duration: 180, feel, seed, from: 10, to: 170 }, on = composeOnsets(opt), { charts } = chartsFromOnsets(on, { ...grid, duration: 180 }), where = `${feel} ${bpm} ${seed}`;
    assert.deepEqual(composeOnsets(opt), on); const k = DIFFS.map((d) => charts[d].length); assert.ok(k[0] > 30 && k[0] <= k[1] && k[1] <= k[2] && k[2] <= k[3], `${where} ${k}`);
    for (const d of DIFFS) for (const n of charts[d]) { const q = ((n.t - 2) * bpm) / 15; assert.ok(Math.abs(q - Math.round(q)) < 0.01 && n.t >= 9.9 && n.t <= 168.6, `${where} ${n.t}`); }
    for (const d of DIFFS) for (const mode of ['strum', 'tap']) { const e = play({ charts, end: 180, duration: 180 }, d, mode); assert.equal(e.accuracy, 1, `${where} ${d} ${mode}`); }
  }
});
console.log(`${pass} groups passed in all`);

/* ---- drum mode ---- */
const { drumChart, DrumEngine, DrumBot } = await import('../js/core/drum.js');
const beatLenOf = (song) => (t) => { const b = song.beats; let i = 0; while (i < b.length - 2 && b[i + 1] <= t) i++; return b[i + 1] - b[i]; };
const drumRun = (song, diff, fps = 60, rate = 1) => { const e = new DrumEngine({ song, diff, rate, beatLen: beatLenOf(song) }), bot = new DrumBot(e, beatLenOf(song)); for (let t = -1; t < song.end; t += rate / fps) { bot.advance(t, (x) => e.drum(x.a.kind, x.a.hand, x.t)); e.update(t); } e.update(song.end + 1); return e; };
const songs = (await import('../js/songs/arranger.js')).SETLIST.map((s) => getSong(s.id));
test('automatic star power: a clean streak starts it, a miss empties it, and it ends by itself', () => {
  const notes = Array.from({ length: 200 }, (_, i) => ({ t: 1 + i * 0.25, d: 0, m: 1, h: 0, sp: -1 })), make = (diff, log = []) => [new Engine({ notes, diff, mode: 'tap', autoStar: true, noFail: true, on: (k) => log.push(k) }), log], hit = (e, i) => { e.fret(0, true, notes[i].t); e.fret(0, false, notes[i].t + 0.05); };
  for (const [diff, n] of [['easy', 15], ['medium', 20], ['hard', 30], ['expert', 40]]) { const [e, log] = make(diff); for (let i = 0; i < n - 1; i++) hit(e, i); assert.ok(!e.spOn, diff); hit(e, n - 1); assert.ok(e.spOn && log.includes('spStart'), diff); const t = notes[n - 1].t; e.update(t + 1.2); assert.ok(e.counts.miss > 0 && e.spOn, 'a miss does not end it'); e.update(t + 7.9); assert.ok(e.spOn); e.update(t + 8.1); assert.ok(!e.spOn); }
  for (const [diff, left] of [['hard', 0], ['easy', 10 / 15 / 2]]) { const [e] = make(diff); for (let i = 0; i < 10; i++) hit(e, i); e.update(notes[10].t + 0.2); assert.equal(e.counts.miss, 1); assert.ok(Math.abs(e.sp - left) < 1e-9, `${diff} ${e.sp}`); assert.ok(!e.activateStar(notes[10].t + 0.2)); }
});
const { Adaptive, startLevel } = await import('../js/core/adaptive.js');
/** A simulated player who hits each level's notes with a given chance. */
function adapt(song, skill, { start = 'easy', drum = false, seed = 7 } = {}) {
  let s = seed; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647), log = [], chart = (d) => (drum ? drumChart(song, d) : { notes: song.charts[d] });
  const e = drum ? new DrumEngine({ song, diff: start, noFail: true, autoStar: true }) : new Engine({ notes: song.charts[start], diff: start, mode: 'tap', noFail: true, autoStar: true }); let now = 0;
  const ad = new Adaptive(e, { song, level: start, chart, ahead: () => 2.4, on: (k, d) => log.push({ k, t: now, ...d }) }), done = new Set();
  for (let t = -3; t < song.end; t += 1 / 60) { now = t; for (let i = e.i0; i < e.notes.length && e.notes[i].t <= t; i++) { const n = e.notes[i]; if (n.state || done.has(n)) continue; done.add(n); if (rnd() > skill[n.lv]) continue; if (drum) e.drum(n.m - 1, 0, n.t); else for (const l of lanesOf(n.m)) { e.fret(l, true, n.t); e.fret(l, false, n.t + 0.03); } } const seen = e.notes.filter((n) => n.t < t + 2.3 && !n.state), moved = (e.update(t), ad.update(t)); if (moved) for (const n of seen) assert.ok(n.state || e.notes.includes(n), 'a note already in view changed'); }
  for (let i = 1; i < e.notes.length; i++) assert.ok(e.notes[i].t - e.notes[i - 1].t > 0.05 && e.notes[i - 1].t + e.notes[i - 1].d < e.notes[i].t, `${song.id} join at ${e.notes[i].t}`); assert.equal(e.hits + e.counts.miss, e.total); return { e, ad, log };
}
const all = (x) => ({ easy: x, medium: x, hard: x, expert: x });
test('adaptive: a flawless player climbs to Expert on every song, guitar and drums, and nothing in view ever changes', () => { for (const s of SETLIST) for (const drum of [false, true]) { const { ad, e } = adapt(getSong(s.id), all(1), { drum }); assert.equal(ad.summary().top, 'expert', `${s.id} ${drum} ${ad.summary().top}`); assert.equal(e.counts.miss, 0); assert.ok(e.stars >= 4, `${s.id} stars ${e.stars}`); } });
test('adaptive: a struggling player is brought down to Easy and stays there', () => { for (const s of SETLIST) { const { ad, log } = adapt(getSong(s.id), { easy: 0.8, medium: 0.4, hard: 0.2, expert: 0.1 }, { start: 'hard' }); assert.ok(['easy', 'medium'].includes(ad.level), `${s.id} ${ad.level}`); assert.ok(log.some((x) => x.k === 'level' && !x.up)); } });
test('adaptive: an in-between player settles instead of bouncing', () => { for (const s of SETLIST) for (const seed of [3, 11, 42]) { const { log, ad } = adapt(getSong(s.id), { easy: 0.99, medium: 0.96, hard: 0.6, expert: 0.25 }, { seed }); const n = log.filter((x) => x.k === 'level').length; assert.ok(n <= 7, `${s.id}: ${n} changes`); assert.ok(ad.summary().by.expert < 0.12, `${s.id} ${JSON.stringify(ad.summary().by)}`); } });
test('adaptive: the next song starts one step below where the last one ended', () => { const s = getSong('ode'); assert.deepEqual(['easy', 'medium', 'hard', 'expert', undefined].map((d) => startLevel(s, d)), ['easy', 'easy', 'medium', 'hard', 'easy']); assert.equal(startLevel({ charts: { easy: [], medium: [], hard: [1], expert: [1] } }, 'easy'), 'hard'); });
console.log('Drum mode');
test('every song and level: both kinds of hit, playable, bot 100% with every big hit and roll', () => {
  const rows = []; for (const s of songs) for (const d of DIFFS) {
    const c = drumChart(s, d), N = c.notes.length, rim = c.notes.filter((n) => n.m === 2).length / N, big = c.notes.filter((n) => n.big).length, where = `${s.id} ${d}`; let run = 1, longest = 1; for (let i = 1; i < N; i++) { run = c.notes[i].m === c.notes[i - 1].m ? run + 1 : 1; longest = Math.max(longest, run); }
    assert.equal(N, s.charts[d].length); assert.ok(rim > 0.1 && rim < 0.75, `${where} rim ${rim}`); assert.ok(longest <= 24, `${where}: ${longest} the same in a row`); assert.ok(big >= 1);
    for (const r of c.rolls) { assert.ok(r.end - r.t >= 0.5); assert.ok(c.notes.every((n) => n.t <= r.t - 0.2 || n.t >= r.end + 0.2), `${where}: a note inside a roll`); }
    for (const fps of [20, 144]) { const e = drumRun(s, d, fps); assert.equal(e.accuracy, 1, where); assert.equal(e.counts.perfect, N); assert.equal(e.bigHits, big, `${where} big`); assert.ok(!c.rolls.length || e.rollHits >= c.rolls.length * 3, `${where} rolls ${e.rollHits}`); }
    rows.push([d, rim, big, c.rolls.length, longest]);
  }
  for (const d of DIFFS) { const r = rows.filter((x) => x[0] === d), av = (k) => (r.reduce((a, x) => a + x[k], 0) / r.length).toFixed(2); console.log(`      ${d}: rim ${av(1)}, big ${av(2)}, rolls ${av(3)}, longest run ${Math.max(...r.map((x) => x[4]))}`); }
});
test('the wrong kind misses the note, empty hits are free, and mashing both sides fails Expert', () => {
  const song = songs[0], c = drumChart(song, 'medium'), e = new DrumEngine({ song, diff: 'medium', beatLen: () => 0.5 }), n = c.notes[0]; e.drum(0, 0, n.t - 1); assert.equal(e.counts.miss, 0); e.drum(2 - n.m, 0, n.t); assert.equal(e.counts.miss, 1); e.drum(n.m - 1, 0, n.t + 0.01); assert.equal(e.hits, 0);
  const s = songs.find((x) => x.id === 'caprice'), m = new DrumEngine({ song: s, diff: 'expert', beatLen: () => 0.5 }); for (let t = 0, i = 0; t < s.end && !m.failed; t += 0.045, i++) m.drum(i % 2, (i >> 1) % 2, t); assert.ok(m.failed || m.accuracy < 0.7, `mashing got ${m.accuracy}`);
});
console.log(`${pass} groups passed in all`);
