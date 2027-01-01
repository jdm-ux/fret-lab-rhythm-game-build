// Shared helper for browser tests. Needs Playwright: npx playwright install chromium (or a global install).
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { serve } from '../serve.js';
const require = createRequire(import.meta.url);
export async function open({ port, size = { width: 1280, height: 720 }, init, path = '/', scale = 1, touch = false } = {}) {
  let pw; try { pw = require('playwright'); } catch { pw = require(execSync('npm root -g').toString().trim() + '/playwright'); }
  const srv = await serve(port), browser = await pw.chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] });
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: scale, hasTouch: touch, isMobile: touch }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => m.type() === 'error' && !/ERR_|Failed to load/.test(m.text()) && errors.push(m.text()));
  if (init) await page.addInitScript(init);
  await page.goto(`http://localhost:${port}${path}`); await page.waitForFunction(() => window.FretLab);
  return { page, ctx, browser, errors, close: async () => { await browser.close(); srv.close(); } };
}
