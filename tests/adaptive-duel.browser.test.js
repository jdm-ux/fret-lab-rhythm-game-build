// Two players, both adaptive: each half follows its own player.
import assert from 'node:assert/strict';
import { open } from './lib.js';
const o = await open({ port: 8604, touch: true, size: { width: 390, height: 664 } }), { page } = o;
await page.click('.setlist button[data-id=turkey]'); await page.click('text=Two players'); await page.click('text=Me against the computer'); assert.equal(await page.locator('[data-v=adaptive]:visible').count(), 1); await page.click('text=Two people');
for (const i of [0, 1]) await page.locator('[data-v=adaptive]').nth(i).click(); await page.click('.go'); await page.waitForFunction(() => FretLab.app.game?.state === 'playing');
await page.evaluate(async () => { const { Bot } = await import('/js/core/bot.js'), g = FretLab.app.game, p = g.players[0]; p.bot = new Bot(p.engine.notes, 'tap'); g.players[1].bot = { advance() {}, seek() {} }; });
await page.waitForFunction(() => FretLab.app.game.players[0].adapt.level === 'hard', null, { timeout: 60000 });
const r = await page.evaluate(() => FretLab.app.game.players.map((p) => [p.adapt.level, p.engine.counts.miss, p.E.level.textContent, p.hw.lanes])); assert.deepEqual(r[0], ['hard', 0, 'Hard, adaptive', 5]); assert.equal(r[1][0], 'easy'); assert.ok(r[1][1] > 5); assert.deepEqual(o.errors, []);
console.log('  ok  two players: one climbs to Hard while the other stays on Easy'); await o.close();
