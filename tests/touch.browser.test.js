// Phones: real touch events on the lanes, in portrait, in landscape and inside a sandboxed frame.
import assert from 'node:assert/strict';
import { open } from './lib.js';
const which = process.argv[2] || 'portrait', port = { portrait: 8571, landscape: 8572, embedded: 8573 }[which], ok = (m) => console.log('  ok  ' + m);
const o = await open({ port }), ctx = await o.browser.newContext({ viewport: which === 'landscape' ? { width: 750, height: 342 } : { width: 390, height: 664 }, hasTouch: true, isMobile: true }), page = await ctx.newPage(), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
let f = page;
if (which === 'embedded') {
  await page.route('**/frame.html', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><meta name=viewport content="width=device-width"><body style="margin:0"><iframe sandbox="allow-scripts allow-same-origin" allow="autoplay" src="/" style="border:0;width:100vw;height:100vh;display:block"></iframe>' }));
  await page.goto(`http://localhost:${port}/frame.html`); await page.waitForSelector('iframe'); f = page.frames()[1];
} else await page.goto(`http://localhost:${port}/`);
await f.waitForFunction(() => window.FretLab);
if (which === 'embedded') {
  assert.equal(await f.locator('.look').count(), 4); await f.locator('.look[data-id=shapes]').tap(); assert.equal(await f.evaluate(() => FretLab.settings.noteStyle), 'shapes'); ok('opens on the note designs; choosing one sticks');
  await f.locator('nav >> text=YouTube').tap(); assert.match(await f.innerText('.panel'), /own copy of Fret Lab/); ok('YouTube explains itself instead of failing'); await f.locator('nav >> text=Setlist').tap();
}
const auto = which === 'portrait'; await f.evaluate((auto) => { FretLab.settings.autoStar = auto; setInterval(() => { const g = FretLab.app.game; if ((g?.engine || g?.players?.[0].engine)?.spOn) window.sawStar = true; }, 50); }, auto);
// Setlist stays usable by thumb
assert.ok(await f.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await f.locator('.setlist button >> nth=0').tap(); await f.locator('.seg button[data-v=medium]').tap(); await f.locator('.go').tap(); await f.waitForFunction(() => FretLab.app.game?.state === 'playing');
assert.equal(await f.evaluate(() => FretLab.app.game.mode), 'tap');
const cdp = await ctx.newCDPSession(page), fingers = new Map(), pts = () => [...fingers].map(([id, p]) => ({ id, ...p }));
const info = await f.evaluate(() => { const g = FretLab.app.game, r = document.querySelector('#area').getBoundingClientRect(), hw = g.hw; const x = []; for (let l = 0; l < hw.lanes; l++) { let a = 1e9, b = -1; for (let i = 1; i < r.width; i++) if (hw.laneAt(i) === l) { a = Math.min(a, i); b = i; } x.push((Math.max(a, hw.w / 2 - hw.half) + Math.min(b, hw.w / 2 + hw.half)) / 2); } return { x, y: r.height * 0.9, notes: g.engine.notes.map((n) => ({ t: n.t, m: n.m, d: n.d })) }; });
const time = () => f.evaluate(() => FretLab.app.game.time(performance.now()));
const down = async (ls) => { for (const l of [ls].flat()) fingers.set(l, { x: info.x[l], y: info.y }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pts() }); };
const up = async (l) => { fingers.delete(l); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: pts() }); };
const ev = info.notes.slice(0, 40).flatMap((n) => { const ls = [0, 1, 2, 3, 4].filter((l) => n.m & (1 << l)); return [[n.t, down, ls], ...ls.map((l) => [n.t + Math.max(n.d - 0.02, 0.07), up, l])]; }).sort((a, b) => a[0] - b[0]);
await down(0); await up(0); // during the count-in: the browser's first synthetic touch is slow
let now = await time(), at = performance.now(); let bent = 0;
for (const [t, fn, l] of ev) { now = await time(); at = performance.now(); const w = (t - now) * 1000 - 6; if (w > 0) await new Promise((r) => setTimeout(r, w - (performance.now() - at))); await fn(l);
  if (!bent && fn === down && fingers.size === 1 && info.notes.find((n) => n.t === t).d > 0.4) { fingers.get(l[0]).y -= 50; await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pts() }); bent = await f.evaluate(() => FretLab.app.game.whammy); } }
const r = await f.evaluate(() => ({ ...FretLab.app.game.engine.counts, streak: FretLab.app.game.engine.maxStreak }));
assert.equal(r.miss, 0, JSON.stringify([r, await f.evaluate(() => FretLab.app.game.engine.notes.filter((n) => n.state === 2).map((n) => n.t))])); assert.ok(r.perfect + r.great + r.good >= 40, JSON.stringify(r)); assert.ok(bent > 0.3, `whammy ${bent}`); ok(`${which}: 40 notes tapped and held by touch, none missed (${r.perfect} perfect, ${r.great} great, ${r.good} good); sliding a held finger bends the note`);
if (auto) { assert.ok(await f.evaluate(() => window.sawStar && getComputedStyle(document.querySelector('.starbtn')).pointerEvents === 'none')); ok('star power started by itself from the streak, and the gauge never blocks a tap'); }
else { await f.evaluate(() => { FretLab.app.game.engine.sp = 1; }); await f.locator('.starbtn').tap(); assert.ok(await f.evaluate(() => FretLab.app.game.engine.spOn)); ok('with automatic star power off, the star button works'); }
await f.locator('.pausebtn').tap(); assert.equal(await f.evaluate(() => FretLab.app.game.state), 'paused'); const fit = await f.evaluate(() => { const c = document.querySelector('.card').getBoundingClientRect(); return c.top >= 0 && c.bottom <= innerHeight && c.left >= 0 && c.right <= innerWidth; }); assert.ok(fit); await f.locator('text=Quit').tap(); await f.waitForSelector('.setlist'); ok('pause menu fits the screen');
assert.deepEqual(errors, []); await o.close();
