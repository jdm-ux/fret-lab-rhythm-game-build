// A held note stays drawn from start to finish, with or without other notes in view.
import assert from 'node:assert/strict';
import { open } from './lib.js';
const o = await open({ port: 8606, size: { width: 800, height: 600 } }), { page } = o;
const r = await page.evaluate(async () => {
  const { Highway } = await import('/js/render/highway.js'), out = [];
  for (const layout of ['desk', 'touch', 'duel']) for (const [name, others] of [['alone', []], ['next note far away', [{ t: 9.5, d: 0, m: 1 }]], ['many notes before and after', [...[1, 2, 2.5, 3, 3.5].map((t) => ({ t, d: 0, m: 1 })), { t: 9.2, d: 0, m: 1 }, { t: 20, d: 0, m: 1 }, { t: 21, d: 0, m: 1 }, { t: 22, d: 0, m: 1 }]], ['quick notes under it', [5, 5.3, 5.6, 5.9, 6.2, 6.5, 6.8, 7.1, 7.4, 7.7].map((t) => ({ t, d: 0, m: 1 }))]]) {
    const c = document.createElement('canvas'), hw = new Highway(c); hw.configure({ reduced: true, symbols: false, lefty: false, style: 'blocks', layout }); hw.setLanes(3); hw.resize(600, 600);
    const long = { t: 4, d: 4, m: 4, h: 0, sp: -1, state: 1, holding: true, held: 4 }, notes = [...others.map((n) => ({ h: 0, sp: -1, held: 0, ...n, state: n.t < 5 ? 1 : 0 })), long].sort((a, b) => a.t - b.t), gone = [];
    const pixels = (t, on) => { hw.draw({ t, notes: on ? notes : notes.filter((n) => n !== long), span: 2.2, held: 0, beats: [], bpb: 4, spOn: false, whammy: 0, dt: 0.016, tap: true }); return hw.g.getImageData(0, 0, c.width, c.height).data; };
    for (let t = 4.1; t < 7.9; t += 0.1) { const a = pixels(t, true).slice(), b = pixels(t, false); let diff = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 60) diff++; if (diff < 30) gone.push(+t.toFixed(1)); }
    out.push([layout, name, gone]);
  }
  return out;
});
const bad = r.filter((x) => x[2].length); for (const [l, n, g] of bad) console.log(`  missing  ${l}, ${n}: gone from ${g[0]} to ${g.at(-1)} s (held 4 to 8 s)`);
assert.equal(bad.length, 0); assert.deepEqual(o.errors, []); console.log('  ok  long bars stay visible the whole time they are held, in every layout'); await o.close();
