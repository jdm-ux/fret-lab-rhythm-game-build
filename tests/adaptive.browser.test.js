// Adaptive difficulty in the real game, and finding a song in the longer setlist.
import assert from 'node:assert/strict';
import { open } from './lib.js';
const which = process.argv[2] || 'phone', touch = which === 'phone', ok = (m) => console.log(`  ok  ${which}: ${m}`);
const o = await open({ port: { phone: 8601, desk: 8602, drums: 8603 }[which], touch, size: touch ? { width: 390, height: 664 } : { width: 1100, height: 700 } }), { page } = o;
if (which === 'phone') {
  const shown = () => page.$$eval('.setlist li:not([hidden]) button', (b) => b.map((x) => x.dataset.id)); assert.equal((await shown()).length, 69);
  await page.tap('.kinds [data-kind=new]'); assert.deepEqual((await shown()).sort(), ['allofme', 'dream', 'indigo', 'lazy', 'minnie', 'timegoes']);
  await page.tap('.kinds [data-kind=all]'); await page.fill('.find', 'angel vill'); assert.deepEqual(await shown(), ['choclo']); await page.fill('.find', 'zzz'); assert.ok(await page.isVisible('.none')); await page.fill('.find', ''); assert.equal((await shown()).length, 69);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); ok('search and filters find songs, accents or not');
}
await page.click('.setlist button[data-id=turkey]'); if (which === 'drums') await page.click('.seg button[data-v=drum]'); await page.click('.seg button[data-v=adaptive]'); await page.click('text=Autoplay'); await page.click('.go');
await page.waitForFunction(() => FretLab.app.game?.state === 'playing'); const at = () => page.evaluate(() => ({ lv: FretLab.app.game.adapt.level, miss: FretLab.app.game.engine.counts.miss, lanes: FretLab.app.game.hw.lanes, label: document.querySelector('.now').innerText }));
assert.equal((await at()).lv, 'easy'); for (const lv of ['medium', 'hard']) { await page.waitForFunction((l) => FretLab.app.game.adapt.level === l, lv, { timeout: 50000 }); const a = await at(); assert.equal(a.miss, 0); assert.match(a.label, new RegExp(`${lv}, adaptive`, 'i')); }
if (which !== 'drums') assert.equal((await at()).lanes, 5); ok('a clean run steps up live, easy to medium to hard, without a dropped note');
await page.evaluate(() => { FretLab.app.game.bot = { advance() {}, seek() {} }; FretLab.app.game.makeBot = () => FretLab.app.game.bot; }); await page.waitForFunction(() => ['easy', 'medium'].includes(FretLab.app.game.adapt.level), null, { timeout: 25000 }); assert.equal(await page.evaluate(() => FretLab.app.game.state), 'playing'); ok('stop playing and it eases back, and never fails you');
await page.evaluate(() => FretLab.app.game.finish()); await page.waitForSelector('.results'); assert.match(await page.innerText('.results'), /Reached (Hard|Expert)/); ok('results say how far you got'); assert.deepEqual(o.errors, []); await o.close();
