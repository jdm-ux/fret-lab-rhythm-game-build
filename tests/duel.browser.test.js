// Two players at once: on one keyboard, and with four hands on one phone.
import assert from 'node:assert/strict';
import { open } from './lib.js';
const which = process.argv[2] || 'keys', hand = which !== 'keys' && which !== 'computer', port = { keys: 8541, facing: 8542, side: 8543, computer: 8544 }[which], ok = (m) => console.log('  ok  ' + m);
const o = await open({ port, touch: hand, size: which === 'side' ? { width: 750, height: 342 } : hand ? { width: 390, height: 664 } : { width: 1280, height: 720 } }), { page } = o;
const auto = which === 'facing' || which === 'computer'; await page.evaluate((auto) => { FretLab.settings.autoStar = auto; setInterval(() => { const g = FretLab.app.game; if ((g?.engine || g?.players?.[0].engine)?.spOn) window.sawStar = true; }, 50); }, auto);
await page.click('.setlist button >> nth=0'); await page.click('.two');
if (which === 'computer') await page.click('text=Me against the computer');
await page.click('[aria-label="Player 1 difficulty"] >> text=Medium'); await page.click('.go'); await page.waitForFunction(() => FretLab.app.game?.state === 'playing');
const info = await page.evaluate(() => FretLab.app.game.players.map((p) => { const r = p.el.getBoundingClientRect(), x = []; for (let l = 0; l < p.hw.lanes; l++) { const k = []; for (let i = 2; i < r.width - 2; i++) if (p.hw.laneAt(i) === l) k.push(i); const m = k[k.length >> 1]; x.push(p.flipped ? r.right - m : r.left + m); } return { x, y: p.flipped ? r.top + r.height * 0.1 : r.bottom - r.height * 0.1, notes: p.engine.notes.map((n) => ({ t: n.t, d: n.d, m: n.m })) }; }));
const KEYS = [['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG'], ['KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon']];
// Both parts are played inside the page, against the song clock, through real DOM events.
await page.evaluate(([info, KEYS, hand, two]) => {
  const ev = info.flatMap((p, i) => (i && !two ? [] : p.notes.filter((n) => n.t < 24).flatMap((n) => [0, 1, 2, 3, 4].filter((l) => n.m & (1 << l)).flatMap((l) => [[n.t, i, l, true], [n.t + Math.max(n.d, 0.1), i, l, false]])))).sort((a, b) => a[0] - b[0]); let k = 0, id = 10; const own = {};
  const fire = (i, l, dn) => { if (!hand) { dispatchEvent(new KeyboardEvent(dn ? 'keydown' : 'keyup', { code: KEYS[i][l], bubbles: true, cancelable: true })); return; }
    const key = `${i}${l}`, x = info[i].x[l], y = info[i].y; if (dn) own[key] = ++id; (dn ? document.elementFromPoint(x, y) : window).dispatchEvent(new PointerEvent(dn ? 'pointerdown' : 'pointerup', { pointerId: own[key], pointerType: 'touch', clientX: x, clientY: y, bubbles: true, cancelable: true })); };
  const loop = () => { const g = FretLab.app.game; if (!g || g.state === 'dead') return; if (g.state === 'playing') { const t = g.time(performance.now()); while (k < ev.length && ev[k][0] <= t) { const [, i, l, dn] = ev[k++]; fire(i, l, dn); } } setTimeout(loop, 2); }; loop();
}, [info, KEYS, hand, which !== 'computer']);
await page.waitForTimeout(9000);
// a pause in the middle must not cost anyone a note
if (hand) await page.tap('.duel .pausebtn'); else await page.keyboard.press('Escape');
assert.equal(await page.evaluate(() => FretLab.app.game.state), 'paused'); await page.click('.card >> text=Resume'); await page.waitForFunction(() => FretLab.app.game.lastT > 24.5, null, { timeout: 40000 });
const r = await page.evaluate(() => FretLab.app.game.players.map((p) => ({ ...p.engine.counts, lanes: p.hw.lanes, sp: p.engine.sp })));
assert.equal(r[0].miss, 0, JSON.stringify(r)); assert.ok(r[0].perfect + r[0].great + r[0].good > 15); assert.deepEqual([r[0].lanes, r[1].lanes], [4, 3]);
if (which !== 'computer') { assert.equal(r[1].miss, 0, JSON.stringify(r)); ok(`${which}: both play at once without a miss, pause included (P1 Medium ${r[0].perfect} perfect, P2 Easy ${r[1].perfect} perfect)`); } else { assert.ok(r[1].perfect + r[1].great + r[1].good > 5); ok(`the computer plays too: ${r[1].perfect + r[1].great + r[1].good} hits, ${r[1].miss} misses`); }
// star power belongs to the player who pressed it
if (auto) { assert.ok(await page.evaluate(() => window.sawStar)); ok('star power starts by itself'); } else { await page.evaluate(() => FretLab.app.game.players.forEach((p) => (p.engine.sp = 1))); if (hand) await page.tap('.p2 .starbtn'); else await page.keyboard.press('KeyO'); assert.deepEqual(await page.evaluate(() => FretLab.app.game.players.map((p) => p.engine.spOn)), [false, true]); ok('star power goes to the right player'); }
const muted = await page.evaluate(async () => { const g = FretLab.app.game, log = []; g.onEvent = () => {}; const real = g.tr.setMute.bind(g.tr); g.tr.setMute = (v) => { log.push(v); real(v); }; const T = () => g.time(performance.now()); g.players[0].mutedUntil = T() + 0.5; g.players[1].mutedUntil = -1e9; await new Promise((q) => setTimeout(q, 100)); const one = [...log]; g.players[1].mutedUntil = T() + 0.3; await new Promise((q) => setTimeout(q, 60)); return [one.includes(true), log.includes(true)]; }); if (which === 'keys') { assert.deepEqual(muted, [false, true]); ok('the lead guitar only drops out when both lose it'); }
await page.evaluate(() => FretLab.app.game.finish()); await page.waitForSelector('.versus'); assert.match(await page.innerText('.results h2'), /wins!/); assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await page.click('text=Rematch'); await page.waitForFunction(() => FretLab.app.game?.state === 'playing'); await page.keyboard.press('Escape'); await page.click('.card >> text=Quit'); await page.waitForSelector('.duelset'); await page.click('text=Back to songs'); await page.click('.go'); await page.waitForFunction(() => FretLab.app.game?.state === 'playing'); assert.ok(await page.evaluate(() => document.querySelector('#highway').offsetParent !== null && !document.querySelector('.duel'))); ok('results, rematch, quit, and a normal solo game afterwards');
assert.deepEqual(o.errors, []); await o.close();
