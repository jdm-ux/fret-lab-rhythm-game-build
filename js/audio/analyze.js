// Onset, tempo and pitch analysis for your own audio. Plain functions on Float32Arrays;
// runs inside a worker in the app and directly under Node in the tests.

const N = 1024, HOP = 220;

function makeFFT(n) {
  const cos = new Float32Array(n / 2), sin = new Float32Array(n / 2), rev = new Uint16Array(n), bits = Math.log2(n);
  for (let i = 0; i < n / 2; i++) { cos[i] = Math.cos((2 * Math.PI * i) / n); sin[i] = Math.sin((2 * Math.PI * i) / n); }
  for (let i = 0; i < n; i++) { let r = 0; for (let b = 0; b < bits; b++) r |= ((i >> b) & 1) << (bits - 1 - b); rev[i] = r; }
  return (re, im) => {
    for (let i = 0; i < n; i++) { const j = rev[i]; if (j > i) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let size = 2; size <= n; size <<= 1) { const h = size >> 1, st = n / size; for (let i = 0; i < n; i += size) for (let k = 0; k < h; k++) { const c = cos[k * st], s = sin[k * st], a = i + k, b = a + h, xr = re[b] * c + im[b] * s, xi = im[b] * c - re[b] * s; re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi; } }
  };
}

function spectra(x, sr, progress) {
  const fft = makeFFT(N), frames = Math.max(0, Math.floor((x.length - N) / HOP) + 1), win = new Float32Array(N);
  for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / N);
  const hz = sr / N, bin = (f) => Math.min(N / 2, Math.max(1, Math.round(f / hz)));
  const edges = [30, 90, 160, 250, 360, 500, 680, 900, 1200, 1600, 2100, 2800, 3700, 5000, 7000, 10000].map(bin), B = edges.length - 1;
  const flux = new Float32Array(frames), low = new Float32Array(frames), energy = new Float32Array(frames), pitch = new Float32Array(frames);
  const re = new Float32Array(N), im = new Float32Array(N), mag = new Float32Array(N / 2 + 1), prev = new Float32Array(N / 2 + 1);
  for (let f = 0; f < frames; f++) {
    for (let i = 0; i < N; i++) { re[i] = x[f * HOP + i] * win[i]; im[i] = 0; }
    fft(re, im);
    let e = 0;
    for (let k = 1; k <= N / 2; k++) { const m = Math.hypot(re[k], im[k]); mag[k] = m; e += m * m; }
    energy[f] = Math.sqrt(e) / N;
    for (let b = 0; b < B; b++) { let d = 0; const a = edges[b], z = Math.max(a + 1, edges[b + 1]); for (let k = a; k < z; k++) { const v = Math.log1p(mag[k] * 2); const q = v - prev[k]; if (q > 0) d += q; } d /= z - a; flux[f] += d; if (b < 2) low[f] += d; }
    for (let k = 1; k <= N / 2; k++) prev[k] = Math.log1p(mag[k] * 2);
    // rough lead pitch: harmonic sum over 170-1500 Hz (only the contour matters)
    let best = 0, bk = 0; for (let k = bin(170); k < bin(1500); k++) { const v = Math.log1p(mag[k]) + 0.5 * Math.log1p(mag[2 * k] || 0) + 0.33 * Math.log1p(mag[3 * k] || 0); if (v > best && mag[k] >= mag[k - 1] && mag[k] >= mag[k + 1]) { best = v; bk = k; } }
    if (bk) { const a = mag[bk - 1], c = mag[bk + 1], b = mag[bk], off = (a - c) / (2 * (a - 2 * b + c) || 1); pitch[f] = 69 + 12 * Math.log2(((bk + off) * hz) / 440); }
    if (progress && f % 2000 === 0) progress(f / frames);
  }
  return { flux, low, energy, pitch, frames };
}

const frameTime = (i, sr) => (i * HOP + N * 0.5) / sr + 0.0085; // flux peaks slightly before the window centre reaches the attack

function pickOnsets(S, sr) {
  const { flux, low, energy, pitch, frames } = S, fps = sr / HOP, w = Math.round(fps * 0.35), out = [];
  const env = new Float32Array(frames); let run = 0, cnt = 0, emax = 0;
  for (let i = 0; i < Math.min(w, frames); i++) { run += flux[i]; cnt++; }
  for (let i = 0; i < frames; i++) { const m = run / cnt; env[i] = Math.max(0, flux[i] - m * 1.15); emax = Math.max(emax, energy[i]); if (i + w < frames) { run += flux[i + w]; cnt++; } if (i - w >= 0) { run -= flux[i - w]; cnt--; } }
  const sorted = Float32Array.from(env).sort(), ref = sorted[Math.floor(frames * 0.98)] || 1, lref = Float32Array.from(low).sort()[Math.floor(frames * 0.98)] || 1;
  for (let i = 3; i < frames - 3; i++) {
    const v = env[i]; if (v < ref * 0.12 || energy[Math.min(frames - 1, i + 3)] < emax * 0.01) continue;
    let pk = true; for (let k = -3; k <= 3; k++) if (k && (env[i + k] > v || (env[i + k] === v && k < 0))) pk = false;
    if (!pk) continue;
    const a = env[i - 1], c = env[i + 1], off = (a - c) / (2 * (a - 2 * v + c) || 1), t = frameTime(i + Math.max(-0.5, Math.min(0.5, off)), sr);
    const ps = []; for (let k = 4; k < 13 && i + k < frames; k++) if (pitch[i + k]) ps.push(pitch[i + k]); ps.sort((p, q) => p - q);
    // sustained until energy has dropped to a third of its post-attack level
    let e0 = 0; for (let k = 3; k < 8 && i + k < frames; k++) e0 = Math.max(e0, energy[i + k]); let end = i + 8; while (end < frames && energy[end] > e0 * 0.33 && end - i < fps * 5) end++;
    const last = out[out.length - 1], s = Math.min(1, v / ref);
    if (last && t - last.t < 0.055) { if (s > last.strength) out.pop(); else continue; }
    out.push({ t, strength: s, low: Math.min(1, low[i] / lref), pitch: Math.round(ps[ps.length >> 1] || 60), len: (end - i) / fps });
  }
  return { onsets: out, env };
}

/** Best tempo and beat phase for an onset envelope. */
export function findTempo(env, sr, low, hint = 0) {
  const fps = sr / HOP, n = env.length; let mean = 0; for (const v of env) mean += v / n;
  const ac = (lag) => { const a = Math.floor(lag), f = lag - a; let s = 0; for (let i = 0; i + a + 1 < n; i++) s += env[i] * (env[i + a] * (1 - f) + env[i + a + 1] * f); return s / (n - a); };
  let best = 0, bpm = 120;
  if (hint) bpm = hint; else for (let q = 62; q <= 200; q += 0.5) { const L = (60 / q) * fps, sc = (ac(L) + 0.6 * ac(2 * L) + 0.4 * ac(4 * L) + 0.35 * ac(L / 2) - 2 * mean * mean) * Math.exp(-0.5 * (Math.log2(q / 118) / 0.75) ** 2); if (sc > best) { best = sc; bpm = q; } }
  // Fine search: how well do all onsets in the song line up with one steady pulse?
  const phase = (q, arr = env, a = 0, b = n) => { let r = 0, im = 0; const w = ((2 * Math.PI) * q) / 60 / fps; for (let i = a; i < b; i++) { if (!arr[i]) continue; r += arr[i] * Math.cos(w * i); im += arr[i] * Math.sin(w * i); } return [r, im]; };
  const score = (q) => Math.hypot(...phase(q)) + 0.5 * Math.hypot(...phase(q * 2)) + 0.25 * Math.hypot(...phase(q * 4));
  const secs = n / fps;
  for (let span = hint ? 1 : 3, step = Math.min(0.25, 12 / secs); step > 0.001; span = step * 1.5, step /= 6) { let bs = -1, bq = bpm; for (let q = bpm - span; q <= bpm + span; q += step) { const s = score(q); if (s > bs) { bs = s; bq = q; } } bpm = bq; }
  if (Math.abs(bpm - Math.round(bpm)) < Math.min(0.08, 4 / secs)) bpm = Math.round(bpm);
  // Beat phase: let eighths and quarters vote on positions instead of trusting one sinusoid.
  const T = (60 / bpm) * fps; let bo = 0, bs = -1;
  for (let o = 0; o < T; o += 0.5) { let s = 0; for (let p = o; p < n - 1; p += T) { const i = Math.round(p); s += env[i] + 0.5 * (env[i - 1] || 0) + 0.5 * (env[i + 1] || 0) + 1.2 * low[i]; } if (s > bs) { bs = s; bo = o; } }
  return { bpm, phaseFrames: bo, phase };
}

/** Full analysis. x: mono samples near 22 kHz. */
export function analyze(x, sr, { progress, bpmHint = 0 } = {}) {
  const S = spectra(x, sr, progress), { onsets, env } = pickOnsets(S, sr);
  const duration = x.length / sr;
  if (onsets.length < 4) return { bpm: 120, offset: 0, onsets, duration, drift: [], steady: true, confidence: 0 };
  const { bpm, phaseFrames, phase } = findTempo(env, sr, S.low, bpmHint);
  const T = 60 / bpm, fps = sr / HOP;
  // refine the phase with the onsets themselves (weighted circular mean around the coarse answer)
  let off = frameTime(phaseFrames, sr), c = 0, s = 0;
  for (const o of onsets) { const d = (((o.t - off) / T) % 1 + 1.5) % 1 - 0.5; if (Math.abs(d) < 0.12) { c += o.strength; s += d * T * o.strength; } }
  if (c) off += s / c;
  // downbeat: strongest low end every four beats
  let bd = 0, bv = -1; for (let k = 0; k < 4; k++) { let v = 0, m = 0; for (let b = k; off + b * T < duration - 0.05; b += 4) { const i = Math.round((off + b * T - frameTime(0, sr)) * fps); for (let q = -2; q <= 2; q++) v += (S.low[i + q] || 0) + 0.3 * (env[i + q] || 0); m++; } if (v / m > bv) { bv = v / m; bd = k; } }
  let offset = off + bd * T; while (offset - 4 * T > -0.02) offset -= 4 * T;
  // drift: does the beat wander away from a steady grid? (live bands do)
  const beats = Math.floor((duration - offset) / T), drift = new Float32Array(beats + 1); let w0 = 0, prevD = 0;
  const pts = [];
  for (let b = 0; b <= beats; b += 4) {
    let r = 0, im = 0, tot = 0; for (const o of onsets) { const p = (o.t - offset) / T; if (Math.abs(p - b) > 8) continue; const g = o.strength * (1 - Math.abs(p - b) / 9); r += g * Math.cos(4 * Math.PI * p); im += g * Math.sin(4 * Math.PI * p); tot += g; } // twice per beat, so offbeats help
    const conf = tot ? Math.hypot(r, im) / tot : 0; let d = Math.atan2(im, r) / (4 * Math.PI); while (d - prevD > 0.25) d -= 0.5; while (d - prevD < -0.25) d += 0.5;
    if (conf > 0.4 && Math.abs(d - prevD) < 0.14) { prevD = d; w0++; } pts.push(prevD * T);
  }
  const sm = pts.map((_, i) => { const a = pts.slice(Math.max(0, i - 1), i + 2); return a.reduce((p, q) => p + q, 0) / a.length; });
  for (let b = 0; b <= beats; b++) { const i = Math.min(sm.length - 1, b >> 2), f = (b % 4) / 4; drift[b] = sm[i] + ((sm[i + 1] ?? sm[i]) - sm[i]) * f; }
  const worst = Math.max(...drift.map(Math.abs)), steady = worst < 0.018 || w0 < 4;
  let fit = 0, tot = 0; for (const o of onsets) { const b = (o.t - offset) / T, dv = steady ? 0 : drift[Math.max(0, Math.min(beats, Math.round(b)))], q = (b - dv / T) * 4; fit += o.strength * (1 - 4 * Math.abs(q - Math.round(q)) * 0.5); tot += o.strength; }
  return { bpm, offset, onsets, duration, drift: steady ? [] : [...drift], steady, confidence: Math.max(0, Math.min(1, (fit / tot - 0.5) * 2)) };
}

/** Beat times covering the whole song. Beat index 0 is the first downbeat grid point at or before 0. */
export function beatGrid({ bpm, offset, duration, drift = [], bpb = 4 }) {
  const T = 60 / bpm, out = []; let first = offset; while (first > 0.001) first -= bpb * T; const pre = Math.round((offset - first) / T);
  for (let i = 0; first + i * T < duration + 2 * T; i++) { const k = i - pre, d = drift.length ? drift[Math.max(0, Math.min(drift.length - 1, k))] : 0; out.push(first + i * T + d); }
  return out;
}

/** Pitch-preserving slow-down (WSOLA) for practice mode. speed 0.5..1 */
export function stretch(channels, speed, progress) {
  const F = 2048, H = F >> 1, SEEK = 480, n = channels[0].length, len = Math.ceil(n / speed) + F, out = channels.map(() => new Float32Array(len));
  const win = new Float32Array(F); for (let i = 0; i < F; i++) win[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / F);
  const mono = new Float32Array(n); for (const c of channels) for (let i = 0; i < n; i++) mono[i] += c[i];
  let prev = 0;
  for (let o = 0, k = 0; o + F < len; o += H, k++) {
    const want = Math.round(o * speed); let best = want;
    if (k) { // find the nearby slice that best continues what we just wrote
      const ref = prev + H; let bs = -Infinity;
      for (let d = -SEEK; d <= SEEK; d += 8) { const p = want + d; if (p < 0 || p + H >= n || ref + H >= n) continue; let s = 0, e = 1e-9; for (let i = 0; i < H; i += 8) { s += mono[p + i] * mono[ref + i]; e += mono[p + i] * mono[p + i]; } s /= Math.sqrt(e); if (s > bs) { bs = s; best = p; } }
      const c = best; for (let p = c - 7; p <= c + 7; p++) { if (p < 0 || p + H >= n || ref + H >= n) continue; let s = 0, e = 1e-9; for (let i = 0; i < H; i += 4) { s += mono[p + i] * mono[ref + i]; e += mono[p + i] * mono[p + i]; } s /= Math.sqrt(e); if (s > bs) { bs = s; best = p; } }
    }
    for (let c = 0; c < channels.length; c++) { const x = channels[c], y = out[c]; for (let i = 0; i < F; i++) { const v = x[best + i]; if (v !== undefined) y[o + i] += v * (k === 0 && i < H ? 1 : win[i]); } }
    prev = best; if (progress && k % 400 === 0) progress(o / len);
  }
  return out;
}
