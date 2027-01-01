// Runs inside the page, loaded by synth.browser.test.js. Renders the real synth offline and measures it.
export async function audioTests(ids) {
  const { Synth } = await import('/js/audio/synth.js');
  const { getSong } = await import('/js/songs/arranger.js');
  const sr = 44100, out = { tuning: [], onsets: [] };

  // tuning: single lead and bass notes vs. equal temperament, via autocorrelation
  for (const [i, m] of [['lead', 40], ['lead', 57], ['lead', 69], ['lead', 81], ['lead', 88], ['bass', 33], ['bass', 45]]) {
    const o = new OfflineAudioContext(1, sr, sr), sy = new Synth(o, o.destination); sy.bend.offset.value = 0;
    sy.play({ i, p: i === 'lead' ? [m] : m, v: 0.8 }, 0.05, 0.4);
    const d = (await o.startRendering()).getChannelData(0).subarray(sr * 0.12, sr * 0.42);
    const f0 = 440 * 2 ** ((m - 69) / 12), P = sr / f0, K = 8; let best = -1, bl = 0;
    const ac = (lag) => { let s = 0; const a = Math.floor(lag), f = lag - a; for (let q = 0; q < d.length - a - 2; q++) s += d[q] * (d[q + a] * (1 - f) + d[q + a + 1] * f); return s; };
    for (let c = -40; c <= 40; c += 1) { const v = ac(P * K * 2 ** (c / 1200)); if (v > best) { best = v; bl = c; } }
    out.tuning.push([i, m, -bl]);
  }

  // onsets: find the rise of the last lead notes of each song and compare to the chart
  for (const id of ids) {
    const s = getSong(id), notes = s.events.filter((e) => e.i === 'lead');
    const iso = notes.filter((e, i) => i && e.t - (notes[i - 1].t + notes[i - 1].d) > -0.01 && e.p.length); // last ones
    const probe = [...iso.slice(2, 5), ...iso.slice(-3)];
    for (const e of probe) {
      const t0 = e.t - 0.5, o = new OfflineAudioContext(1, sr, sr), sy = new Synth(o, o.destination);
      sy.play({ ...e, slur: false }, 0.5, 0.3);
      const d = (await o.startRendering()).getChannelData(0); let q = 0; while (q < d.length && Math.abs(d[q]) < 0.01) q++;
      out.onsets.push([id, e.t, +((t0 + q / sr - e.t) * 1000).toFixed(2)]);
    }
  }
  return out;
}
