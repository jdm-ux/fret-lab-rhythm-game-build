// A simulated player with known delays must get those delays back.
import assert from 'node:assert/strict';
import { open } from './lib.js';
const o = await open({ port: 8541 }), { page } = o; await page.click('nav >> text=Settings'); await page.click('.side >> text=Calibration');
for (const [btn, key, want, label] of [['1. Test hearing', 'audioOffset', 0.085, 'Audio'], ['2. Test seeing', 'videoOffset', 0.042, 'Video']]) {
  await page.evaluate(() => { delete FretLab.app.calibrationOrigin; }); await page.click(`text=${btn}`); await page.waitForFunction(() => FretLab.app.calibrationOrigin); await page.evaluate(([want, audioTest]) => { const P = 0.6; let b = 0, t0 = null; const A = FretLab.audio, real = A.clock; const origin = FretLab.app.calibrationOrigin; const loop = () => { const t = real.toCtx() - origin - (audioTest ? A.reportedLatency : 0) - want - Math.sin(b * 5.1) * 0.012; if (t >= b * P) { dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyX', bubbles: true, cancelable: true })); b++; } if (b < 24) setTimeout(loop, 1); }; loop(); }, [want, key === 'audioOffset']);
  await page.waitForFunction((l) => document.querySelector('.panel p').textContent.includes(l + ' offset saved'), label, { timeout: 20000 }); const got = await page.evaluate((k) => FretLab.settings[k], key); assert.ok(Math.abs(got - want) < 0.015, `${key} ${got} vs ${want}`); console.log(`  ok  ${label.toLowerCase()} delay of ${want * 1000} ms measured as ${(got * 1000).toFixed(0)} ms`); await page.waitForTimeout(1500);
}
assert.deepEqual(o.errors, []); await o.close();
