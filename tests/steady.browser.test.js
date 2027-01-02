// The playfield never moves under your fingers, and the setlist lines up from top to bottom.
import assert from 'node:assert/strict';
import { open } from './lib.js';
const fails = [], check = (ok, m) => { console.log(`  ${ok ? 'ok ' : 'BAD'} ${m}`); if (!ok) fails.push(m); };
const o = await open({ port: 8607, touch: true, size: { width: 390, height: 664 } }), { page } = o;
const edges = () => page.$$eval('.paper h2, .kinds, .setlist li:not([hidden]) button', (x) => x.map((e) => e.getBoundingClientRect().left)), spread = (a) => Math.max(...a) - Math.min(...a);
for (const k of ['all', 'classical', 'new']) { await page.click(`.kinds [data-kind=${k}]`); const e = await edges(); check(spread(e) < 12 && Math.min(...e) >= 12, `setlist "${k}": left edges within ${spread(e).toFixed(0)} px, ${Math.min(...e).toFixed(0)} px from the side`); }
await page.click('.kinds [data-kind=all]');
const where = () => page.evaluate(() => { const g = FretLab.app.game, hw = g.hw || g.players[0].hw, r = document.querySelector('#play').getBoundingClientRect(); return [r.top, r.height, Math.round(hw.y0), scrollY].map(Math.round).join(); });
const bars = async (what) => { // the browser's address bar hides and shows again, mid-song
  const a = await where(), seen = new Set([a]); for (const height of [745, 664, 745]) { await page.setViewportSize({ width: 390, height }); await page.waitForTimeout(250); seen.add(await where()); } check(seen.size === 1, `${what}: playfield stays put while the address bar comes and goes (${[...seen].join(' / ')})`); };
const dragStopped = () => page.evaluate(() => { const el = document.querySelector('#area'), t = new Touch({ identifier: 1, target: el, clientX: 100, clientY: 600 }), e = new TouchEvent('touchmove', { touches: [t], changedTouches: [t], bubbles: true, cancelable: true }); el.dispatchEvent(e); return e.defaultPrevented; });
await page.click('.setlist button[data-id=habanera]'); await page.click('text=Autoplay'); await page.click('.go'); await page.waitForFunction(() => FretLab.app.game?.lastT > 1); await bars('one player'); check(await dragStopped(), 'sliding a finger on a held note cannot drag the page');
await page.setViewportSize({ width: 745, height: 390 }); await page.waitForTimeout(250); check((await where()).startsWith('0,390'), 'turning the phone still refits the playfield'); await page.setViewportSize({ width: 390, height: 664 }); await page.waitForTimeout(200);
await page.setViewportSize({ width: 390, height: 745 }); await page.waitForTimeout(150); await page.evaluate(() => FretLab.app.game.pause()); await page.waitForTimeout(150); check((await where()).startsWith('0,745'), 'pausing refits it to the space there is now');
await page.setViewportSize({ width: 390, height: 664 }); await page.click('text=Back to songs').catch(() => page.click('.card button:last-child')); await page.click('.setlist button[data-id=habanera]'); await page.click('text=Two players'); await page.click('.go'); await page.waitForFunction(() => FretLab.app.game?.state === 'playing' && FretLab.app.game.lastT > 1, null, { timeout: 15000 }).catch(() => page.waitForTimeout(5000)); await bars('two players');
assert.deepEqual(o.errors, []); await o.close(); assert.deepEqual(fails, []);
