// Real key events through the real page: both play styles, pause/resume, tab switching, sync.
import assert from 'node:assert/strict';
import { open } from './lib.js';
const which = process.argv[2] || 'strum', port = { strum: 8501, tap: 8502, pause: 8503, remap: 8504 }[which];
const o = await open({ port }), { page } = o;
const ok = (m) => console.log('  ok  ' + m);

// A robot finger: real KeyboardEvents, fired by timers near each note, never touching game internals.
const robot = (spread) => page.evaluate((spread) => {
  const g = FretLab.app.game, K = FretLab.settings.keys, tap = FretLab.settings.input === 'tap', send = (t, c) => dispatchEvent(new KeyboardEvent(t, { code: c, bubbles: true, cancelable: true }));
  const lanes = (m) => [0, 1, 2, 3, 4].filter((l) => m & (1 << l)); let i = 0, held = new Set(); window.robotErr = [];
  const loop = () => {
    const game = FretLab.app.game; if (!game || window.robotStop) return; const ns = game.engine.notes, t = game.time(performance.now());
    for (const c of [...held]) { const q = [...window.rel || []].find((r) => r.c === c && t >= r.t); if (q) { send('keyup', c); held.delete(c); window.rel.splice(window.rel.indexOf(q), 1); } }
    while (i < ns.length && ns[i].state) i++;
    const n = ns[i]; if (game.state === 'playing' && n && t >= n.t + (((i * 7919) % 100) / 100 - 0.5) * 2 * spread && t >= game.resumeAt) {
      const want = lanes(n.m).map((l) => K[(tap ? 'tap' : 'fret') + l][0]); for (const c of [...held]) if (tap || !want.includes(c)) { send('keyup', c); held.delete(c); } for (const c of want) if (!held.has(c)) { send('keydown', c); held.add(c); }
      if (!tap && !(n.h && game.engine.streak)) { send('keydown', K.strum[0]); send('keyup', K.strum[0]); }
      window.rel = want.map((c) => ({ c, t: n.t + Math.max(n.d, 0.05) + 0.02 })); if (!n.state) window.robotErr.push([n.t, t]); i++;
    }
    setTimeout(loop, 2);
  }; loop();
}, spread);

if (which === 'remap') {
  await page.click('nav >> text=Settings'); await page.click('.side >> text=Keyboard'); const cell = (n) => page.locator(`[aria-label="Change key for ${n}"]`).first();
  assert.ok(!/\[object/.test(await page.innerText('main, body'))); assert.equal(await page.locator('.keymap button').count(), 32);
  await cell('Green fret').click(); await page.keyboard.press('F1'); assert.equal(await cell('Green fret').innerText(), 'F1');
  await cell('Red fret').click(); await page.keyboard.press('F1'); assert.equal(await cell('Red fret').innerText(), 'F1'); assert.equal(await cell('Green fret').innerText(), '2'); ok('remapping works, and a key already in use swaps');
  await cell('Player 2 green').click(); await page.keyboard.press('F2'); assert.equal(await cell('Player 2 green').innerText(), 'F2'); await cell('Player 1 red').click(); await page.keyboard.press('F2'); assert.deepEqual([await cell('Player 1 red').innerText(), await cell('Player 2 green').innerText()], ['F2', 'S']); ok('two-player keys remap too, and never clash with each other');
  await page.reload(); await page.waitForFunction(() => window.FretLab); assert.equal(await page.evaluate(() => FretLab.settings.keys.fret1[0]), 'F1'); ok('new keys survive a reload');
  await page.click('nav >> text=Settings'); await page.click('.side >> text=Keyboard'); await page.click('text=Reset to defaults'); assert.equal(await cell('Green fret').innerText(), '1'); ok('reset to defaults');
  for (const k of ['1', '2', '3', 'Enter']) await page.keyboard.down(k); for (const k of ['1', '2', '3', 'Enter']) await page.keyboard.up(k); assert.ok(await page.locator('.combos .ok, .combos .on').count() >= 1); ok('key test marks 1+2+3 as working');
} else if (which !== 'pause') {
  await page.click(`.seg button[data-v=${which}]`); await page.click('.seg button[data-v=medium]');
  await page.click('text=Practice'); await page.selectOption('.practice select >> nth=1', '2'); await page.click('text=Loop the section'); await page.locator('.practice input[type=range]').fill('100');
  await page.click('.go'); await robot(0.03);
  await page.waitForSelector('.results', { timeout: 90000 }); const txt = await page.innerText('.results');
  assert.match(txt, /Missed\s*0/, txt); assert.match(txt, /Accuracy\s*100%/); ok(`${which} mode: real key events hit every note of Ode to Joy, sections 1-3`);
} else {
  await page.evaluate(() => { FretLab.settings.input = 'strum'; }); await page.click('.seg button[data-v=easy]'); await page.click('.go'); await robot(0.02);
  const g = (f) => page.evaluate(f); const sync = () => g(async () => { // clock vs. raw audio time, over 40 frames
    const G = FretLab.app.game, tr = G.tr, c = FretLab.audio.ctx, e = []; for (let i = 0; i < 40; i++) { await new Promise(requestAnimationFrame); e.push(tr.time() - (c.currentTime - tr.latency - tr.origin)); } e.sort((a, b) => a - b); return { med: e[20] * 1000, lo: e[0] * 1000, hi: e[39] * 1000 }; });
  await page.waitForTimeout(8000); const s0 = await sync();
  for (const how of ['Escape', 'tab']) {
    if (how === 'Escape') await page.keyboard.press('Escape'); else await g(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
    const a = await g(() => ({ s: FretLab.app.game.state, at: FretLab.app.game.pausedAt, left: FretLab.audio.synth.live.size })); assert.equal(a.s, 'paused'); await page.waitForTimeout(1700);
    const b = await g(() => ({ miss: FretLab.app.game.engine.counts.miss, gate: FretLab.audio.gate.gain.value, live: FretLab.audio.synth.live.size })); assert.equal(b.miss, 0); assert.ok(b.gate < 0.001 && b.live === 0, `sound still running ${JSON.stringify(b)}`);
    if (how === 'tab') await g(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); });
    if (how === 'Escape') await page.keyboard.press('Escape'); else await page.click('text=Resume'); await page.waitForTimeout(400); const c = await g(() => FretLab.app.game.time(performance.now())); assert.ok(c < a.at && c > a.at - 1.9, `resumed at ${c}, paused at ${a.at}`);
    await page.waitForTimeout(5000); const s = await sync(); assert.ok(Math.abs(s.med - s0.med) < 6, JSON.stringify([s0, s])); ok(`${how === 'tab' ? 'switching tabs' : 'pause'}: silent while stopped, resumes ${(a.at - c).toFixed(1)} s back, clock offset ${s.med.toFixed(1)} ms (was ${s0.med.toFixed(1)})`);
  }
  await page.waitForTimeout(4000); const e = await g(() => ({ ...FretLab.app.game.engine.counts, streak: FretLab.app.game.engine.streak })); assert.equal(e.miss, 0, JSON.stringify(e)); ok(`no note lost across both interruptions (${e.streak} streak)`);
}
assert.deepEqual(o.errors, []); await o.close();
