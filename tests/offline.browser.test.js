// Installing and playing with the server switched off.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { open } from './lib.js';
const ok = (m) => console.log('  ok  ' + m), root = new URL('../', import.meta.url);
const walk = (d) => readdirSync(new URL(d + '/', root), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));
const listed = [...readFileSync(new URL('sw.js', root), 'utf8').match(/const FILES = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]), want = ['./', 'manifest.webmanifest', ...['css', 'fonts', 'icons', 'js'].flatMap(walk).filter((f) => !/LICENSE/.test(f))];
assert.deepEqual([...listed].sort(), [...want].sort()); ok(`sw.js lists all ${want.length} files the game needs`);
const PORT = 8561, o = await open({ port: PORT }), { page, ctx } = o;
const cdp = await ctx.newCDPSession(page), inst = await cdp.send('Page.getInstallabilityErrors'), errs = inst.installabilityErrors.map((e) => e.errorId).filter((e) => e !== 'in-incognito'); assert.deepEqual(errs, []); ok('Chrome finds nothing that would stop it from being installed');
await page.click('nav >> text=Settings'); await page.click('.side >> text=Install'); await page.waitForFunction(() => /without a connection/.test(document.querySelector('.panel [role=status]').textContent), null, { timeout: 15000 });
await page.reload(); await page.waitForFunction(() => window.FretLab && navigator.serviceWorker.controller);
// an update on the server is picked up on the next visit, not hidden by the saved copy
await page.evaluate(async () => { const c = await caches.open('fretlab-files'), u = new URL('css/style.css', location).href; await c.put(u, new Response('/* stale */', { headers: { 'content-type': 'text/css' } })); }); await page.reload(); await page.waitForFunction(() => window.FretLab); assert.ok((await page.evaluate(async () => (await (await fetch('css/style.css')).text()).length)) > 5000); ok('online, the newest files win over the saved copy');
await ctx.setOffline(true); await page.goto(`http://localhost:${PORT}/?from=home`); await page.waitForFunction(() => window.FretLab, null, { timeout: 15000 }); assert.ok(await page.evaluate(() => document.fonts.check('40px "Permanent Marker"'))); ok('opens with no connection, fonts included');
await page.click('.setlist button >> nth=5'); await page.click('text=Autoplay'); await page.click('.go'); await page.waitForFunction(() => FretLab.app.game?.engine.hits > 5, null, { timeout: 15000 }); assert.equal(await page.evaluate(() => FretLab.app.game.engine.counts.miss), 0); ok('plays a song offline');
await page.keyboard.press('Escape'); await page.click('text=Quit'); await page.click('nav >> text=My Audio'); await page.waitForSelector('.drop'); await page.evaluate(async () => { const { runWorker } = await import('./js/modes/custom.js'); const sr = 22050, x = new Float32Array(sr * 12); for (let b = 0; b < 23; b++) for (let k = 0; k < 2000; k++) x[Math.round(b * 0.5 * sr) + 500 + k] = Math.sin(k * 0.2) * Math.exp(-k / 500); window.an = await runWorker('analyze', { x, sr }); }); assert.ok(Math.abs((await page.evaluate(() => window.an.bpm)) - 120) < 1); ok('analyzing your own audio works offline');
assert.deepEqual(o.errors.filter((e) => !/Failed to fetch|ERR_/.test(e)), []); await o.close();
