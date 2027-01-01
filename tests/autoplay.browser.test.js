// The whole setlist, in real time, in the real game, played by the bot.
// Also records the live guitar signal on the audio thread and compares note attacks with
// the chart at the start and at the end of each song, to catch drift.
//   node tests/autoplay.browser.test.js [difficulty|all] [songId,songId|all]
import assert from 'node:assert/strict';
import { open } from './lib.js';
const diffs = (process.argv[2] || 'all') === 'all' ? ['easy', 'medium', 'hard', 'expert'] : process.argv[2].split(','), only = process.argv[3], PAR = Number(process.env.PAR || 4);
const o = await open({ port: 8550 + (diffs[0].charCodeAt(0) % 20), size: { width: 480, height: 300 } }); const ids = (await o.page.evaluate(async () => (await import('/js/songs/arranger.js')).SETLIST.map((s) => s.id))).filter((i) => !only || only === 'all' || only.split(',').includes(i));
const jobs = ids.flatMap((id) => diffs.map((d) => [id, d])), bad = []; const url = o.page.url();
async function run(page, id, diff) {
  await page.goto(url); await page.waitForFunction(() => window.FretLab); await page.mouse.click(5, 5);
  const res = page.evaluate(async ([id, diff]) => {
    const { app, audio } = FretLab, { getSong } = await import('/js/songs/arranger.js'); await audio.init(); const ctx = audio.ctx;
    await ctx.audioWorklet.addModule(URL.createObjectURL(new Blob([`registerProcessor('tap',class extends AudioWorkletProcessor{constructor(){super();this.b=[];this.f=0}process(i){let p=0;const c=i[0][0];if(c)for(const v of c)p=Math.max(p,Math.abs(v));if(!this.b.length)this.f=currentFrame;this.b.push(p);if(this.b.length>=256){this.port.postMessage([this.f,this.b]);this.b=[]}return true}})`], { type: 'text/javascript' })));
    const tap = new AudioWorkletNode(ctx, 'tap', { numberOfOutputs: 0 }), env = new Map(); tap.port.onmessage = ({ data: [f, b] }) => b.forEach((v, i) => env.set(f / 128 + i, v)); audio.synth.lead.connect(tap);
    const song = getSong(id); let clockErr = 0, tr, late = 0; const t0 = performance.now();
    const r = await new Promise(async (done) => { const g = await app.play({ song, diff, auto: true, practice: null }); const od = g.onResults; g.onResults = (r, rec) => { od.call(g, r, rec); done(r); }; tr = g.tr; const chk = () => { if (app.game !== g) return; const e = Math.abs(audio.clock.toCtx() - ctx.currentTime); if (performance.now() - t0 > 2000) clockErr = Math.max(clockErr, e); setTimeout(chk, 50); }; chk(); });
    await new Promise((q) => setTimeout(q, 300));
    const lag = (a, b) => { const ns = song.notes.filter((n) => n.t >= a && n.t < b).map((n) => (tr.ctxTimeOf(n.t) * ctx.sampleRate) / 128); let best = -1, bl = 0; for (let L = -16; L <= 16; L++) { let s = 0; for (const x of ns) { const k = Math.round(x) + L; s += Math.max(0, (env.get(k + 1) || 0) - (env.get(k - 1) || 0)); } if (s > best) { best = s; bl = L; } } return (bl * 128000) / ctx.sampleRate; };
    return { ...r, start: lag(0, song.duration * 0.25), end: lag(song.duration * 0.75, song.duration), clockErr: clockErr * 1000, secs: song.duration };
  }, [id, diff]);
  const r = await res, line = `${id} ${diff}`.padEnd(22) + `${(r.accuracy * 100).toFixed(1)}%  perfect ${r.counts.perfect}/${r.total}  ${r.stars}★  audio-vs-chart ${r.start.toFixed(1)} ms at start, ${r.end.toFixed(1)} ms at end (${r.secs.toFixed(0)} s)`;
  const good = r.accuracy === 1 && r.fullCombo && Math.abs(r.end - r.start) <= 6 && Math.abs(r.end) <= 12; if (!good) bad.push(line); console.log(`  ${good ? 'ok ' : 'BAD'} ${line}`);
}
await Promise.all(Array.from({ length: PAR }, async () => { const ctx = await o.browser.newContext({ viewport: { width: 480, height: 300 } }), page = await ctx.newPage(); page.on('pageerror', (e) => o.errors.push(e.message)); while (jobs.length) await run(page, ...jobs.shift()); await ctx.close(); }));
assert.deepEqual(bad, []); assert.deepEqual(o.errors, []); console.log('  ok  all runs 100%, no drift'); await o.close();
