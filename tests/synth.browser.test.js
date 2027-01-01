// Is the synthesizer in tune, and do its notes start exactly when the chart says?
import assert from 'node:assert/strict';
import { open } from './lib.js';
const o = await open({ port: 8541 });
const r = await o.page.evaluate(async () => (await import('/tests/synth-measure.js')).audioTests(['ode', 'korobeiniki', 'toccata']));
const cents = Math.max(...r.tuning.map((t) => Math.abs(t[2]))), lag = r.onsets.map((t) => t[2]), spread = Math.max(...lag) - Math.min(...lag);
assert.ok(cents <= 4, JSON.stringify(r.tuning)); assert.ok(Math.max(...lag) < 6 && spread < 1.5, JSON.stringify(r.onsets));
console.log(`  ok  lead and bass within ${cents} cents\n  ok  notes sound ${Math.min(...lag).toFixed(1)}-${Math.max(...lag).toFixed(1)} ms after their chart time, the same at the start and end of a song`);
assert.deepEqual(o.errors, []); await o.close();
