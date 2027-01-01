// The band. Everything you hear is generated here from maths: plucked strings
// (Karplus-Strong) through a waveshaper "amp", drawbar organ, and noise/sine drums.
// Works with a live AudioContext or an OfflineAudioContext (used by the tests).

const mtof = (m) => 440 * 2 ** ((m - 69) / 12);

function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 2147483648 - 1; }; }

/** One plucked string. Returns the buffer and the playback rate that puts it exactly in tune. */
function pluck(ctx, midi, { secs, t60, bright, pick, seed }) {
  const sr = ctx.sampleRate, f = mtof(midi), b = bright, N = Math.max(8, Math.round(sr / f - b));
  const buf = ctx.createBuffer(1, Math.ceil(secs * sr), sr), y = buf.getChannelData(0), r = rng(seed * 7919 + midi * 104729);
  const exc = new Float32Array(N), pp = Math.max(1, Math.round(N * pick));
  let lp = 0;
  for (let i = 0; i < N; i++) { lp += (r() - lp) * 0.55; exc[i] = lp; }
  let mean = 0; for (const v of exc) mean += v / N;
  for (let i = 0; i < N; i++) y[i] = exc[i] - mean - 0.9 * (exc[(i - pp + N) % N] - mean);
  const g = 10 ** (-3 / (f * t60));
  for (let i = N; i < y.length; i++) y[i] = g * ((1 - b) * y[i - N] + b * y[i - N - 1 < 0 ? 0 : i - N - 1]);
  let pk = 0; for (let i = 0; i < Math.min(y.length, N * 4); i++) pk = Math.max(pk, Math.abs(y[i]));
  const k = 0.9 / (pk || 1), fade = Math.round(0.02 * sr);
  for (let i = 0; i < y.length; i++) y[i] *= k * Math.min(1, (y.length - i) / fade);
  return { buf, rate: f / (sr / (N + b)) };
}

function drumKit(ctx) {
  const sr = ctx.sampleRate, kit = {};
  const make = (name, secs, fn) => {
    const buf = ctx.createBuffer(1, Math.ceil(secs * sr), sr), y = buf.getChannelData(0), r = rng(name.charCodeAt(0) * 31 + name.length);
    const st = {}; for (let i = 0; i < y.length; i++) y[i] = fn(i / sr, r, st) * Math.min(1, (y.length - i) / (0.005 * sr));
    kit[name] = buf;
  };
  const sweep = (st, f) => { st.ph = (st.ph || 0) + (2 * Math.PI * f) / sr; return Math.sin(st.ph); };
  const hp = (st, x, a, k = 'h') => { st[k] = (st[k] || 0) + (x - (st[k] || 0)) * a; return x - st[k]; };
  make('k', 0.4, (t, r, st) => Math.tanh(1.8 * sweep(st, 48 + 130 * Math.exp(-t * 38)) * Math.exp(-t * 9)) + r() * 0.35 * Math.exp(-t * 300));
  make('s', 0.32, (t, r, st) => 0.55 * sweep(st, 185 + 60 * Math.exp(-t * 50)) * Math.exp(-t * 22) + hp(st, r(), 0.25) * 0.75 * (Math.exp(-t * 17) * 0.8 + Math.exp(-t * 90) * 0.5));
  const tom = (f) => (t, r, st) => sweep(st, f + f * 0.5 * Math.exp(-t * 20)) * Math.exp(-t * 8) * 0.95 + r() * 0.15 * Math.exp(-t * 120);
  make('t1', 0.45, tom(165)); make('t2', 0.5, tom(125)); make('t3', 0.6, tom(88));
  const metal = (t) => { let v = 0; for (const f of [2931, 3871, 4567, 5219, 6301, 7919]) v += Math.sin(2 * Math.PI * f * t + 2 * Math.sin(2 * Math.PI * f * 1.483 * t)); return v / 6; };
  make('h', 0.09, (t, r, st) => hp(st, r() * 0.7 + metal(t) * 0.5, 0.7) * Math.exp(-t * 60));
  make('r', 0.5, (t, r, st) => (metal(t) * 0.55 + hp(st, r(), 0.75) * 0.25) * (Math.exp(-t * 9) * 0.5 + Math.exp(-t * 80) * 0.6));
  make('c', 1.8, (t, r, st) => (hp(st, r(), 0.6) * 0.75 + metal(t) * 0.3) * (Math.exp(-t * 2.6) * 0.7 + Math.exp(-t * 30) * 0.3));
  make('p', 0.06, (t) => (Math.sin(2 * Math.PI * 1750 * t) + 0.5 * Math.sin(2 * Math.PI * 2630 * t)) * Math.exp(-t * 95) * 0.7); // sticks
  // drum mode: a deep skin and a wooden rim
  make('dc', 0.45, (t, r, st) => Math.tanh(1.5 * sweep(st, 84 + 120 * Math.exp(-t * 45))) * Math.exp(-t * 11) + r() * 0.4 * Math.exp(-t * 180));
  make('dr', 0.12, (t, r, st) => (sweep(st, 760 + 260 * Math.exp(-t * 120)) * 0.7 + Math.sin(2 * Math.PI * 1930 * t) * 0.25) * Math.exp(-t * 48) + hp(st, r(), 0.4) * 0.3 * Math.exp(-t * 200));
  make('clank', 0.13, (t, r, st) => (sweep(st, 140 - 200 * t) * 0.5 + hp(st, r(), 0.15) * 0.35) * Math.exp(-t * 34));
  return kit;
}

const LEVEL = { k: 0.95, s: 0.72, h: 0.24, r: 0.26, c: 0.42, p: 0.5, t1: 0.7, t2: 0.72, t3: 0.78, dc: 0.95, dr: 0.7 };

export class Synth {
  constructor(ctx, out) {
    this.ctx = ctx; this.out = out; this.bank = new Map(); this.live = new Set();
    this.kit = drumKit(ctx);
    const G = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
    const F = (type, f, q, gain, to) => { const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; n.gain.value = gain; n.connect(to); return n; };

    // room
    const ir = ctx.createBuffer(2, ctx.sampleRate * 1.5, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c), r = rng(99 + c); let lp = 0; for (let i = 0; i < d.length; i++) { const t = i / d.length; lp += (r() - lp) * (0.6 - 0.45 * t); d[i] = lp * (1 - t) ** 3 * (i < 200 ? i / 200 : 1); } }
    const verb = ctx.createConvolver(); verb.buffer = ir; verb.connect(G(0.5, out));
    this.verb = verb;

    const amp = (drive, tone, to) => { // guitar amp + speaker cabinet
      const cab = F('highpass', 95, 0.7, 0, F('peaking', 2400, 0.9, 2, F('peaking', 480, 0.8, 4, F('lowpass', tone, 0.8, 0, F('lowpass', tone * 1.15, 0.7, 0, to)))));
      const ws = ctx.createWaveShaper(), n = 2049, c = new Float32Array(n);
      for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1; c[i] = Math.tanh(x * 3 + 0.12) - Math.tanh(0.12); }
      ws.curve = c; ws.oversample = '2x'; ws.connect(cab);
      return F('highpass', 130, 0.7, 0, F('peaking', 850, 0.7, 6, G(drive, ws)));
    };

    // lead guitar: amp -> mute -> echo/room
    this.leadMute = G(1); this.leadMute.connect(out); this.leadMute.connect(G(0.22, verb));
    const echo = ctx.createDelay(1); echo.delayTime.value = 0.34;
    const fb = G(0.28, echo); echo.connect(fb); echo.connect(G(0.2, out)); this.leadMute.connect(echo);
    this.leadLevel = G(0.17, this.leadMute);
    this.lead = amp(7, 4700, this.leadLevel);
    this.bend = ctx.createConstantSource(); this.bend.offset.value = 0; this.bend.start();
    this.vib = ctx.createOscillator(); this.vib.frequency.value = 5.6; this.vib.start();

    // two rhythm guitars, hard left and right, plucked from different strings
    this.gtr = [-0.75, 0.75].map((p) => { const pan = ctx.createStereoPanner(); pan.pan.value = p; pan.connect(out); pan.connect(G(0.06, verb)); return amp(2.6, 3900, G(0.2, pan)); });

    this.bass = F('lowpass', 1100, 0.8, 0, G(0.85, out));
    const org = G(0.27, out); org.connect(G(0.5, verb));
    const rot = G(0.9, org), lfo = ctx.createOscillator(); lfo.frequency.value = 5.9; lfo.connect(G(0.1, rot.gain)); lfo.start();
    this.org = F('lowpass', 3800, 0.6, 0, rot);
    const bars = [0, 0.8, 0.7, 0.55, 0.35, 0, 0.18, 0, 0.22]; // drawbar harmonics
    this.orgWave = ctx.createPeriodicWave(new Float32Array(bars.length), new Float32Array(bars));
    this.drums = G(0.72, out); this.drums.connect(G(0.14, verb));
    this.sfx = G(0.5, out);
  }

  #string(kind, m) {
    const key = kind + m;
    if (!this.bank.has(key)) {
      const o = { lead: { secs: 4.2, t60: 9, bright: 0.22, pick: 0.13, seed: 3 }, gL: { secs: 3, t60: 5, bright: 0.35, pick: 0.17, seed: 5 }, gR: { secs: 3, t60: 5, bright: 0.38, pick: 0.21, seed: 11 },
        mL: { secs: 0.35, t60: 0.5, bright: 0.5, pick: 0.1, seed: 5 }, mR: { secs: 0.35, t60: 0.5, bright: 0.5, pick: 0.12, seed: 11 }, bass: { secs: 3, t60: 5, bright: 0.42, pick: 0.2, seed: 17 } }[kind];
      this.bank.set(key, pluck(this.ctx, m, o));
    }
    return this.bank.get(key);
  }

  /** Build every string sample a song needs so nothing is computed mid-song. */
  warm(events) {
    for (const e of events) {
      if (e.i === 'lead') e.p.forEach((m) => this.#string('lead', m));
      else if (e.i === 'bass') this.#string('bass', e.p);
      else if (e.i === 'gtr') e.p.forEach((m) => { this.#string(e.mute ? 'mL' : 'gL', m); this.#string(e.mute ? 'mR' : 'gR', m); });
    }
  }

  #voice(buf, rate, when, dur, vol, to, { offset = 0, rel = 0.03, attack = 0 } = {}) {
    const ctx = this.ctx, s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = buf; s.playbackRate.value = rate; s.connect(g); g.connect(to);
    const end = when + dur;
    if (attack) { g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(vol, when + attack); } else g.gain.setValueAtTime(vol, when);
    g.gain.setValueAtTime(vol, Math.max(when + attack, end - 0.005)); g.gain.linearRampToValueAtTime(0, end + rel);
    s.start(when, offset); s.stop(end + rel + 0.01);
    this.#track(s, g);
    return s;
  }
  #track(src, ...nodes) { this.live.add(src); src.onended = () => { this.live.delete(src); src.disconnect(); nodes.forEach((n) => n.disconnect()); }; }

  /** Schedule one event to sound at context time `when`, lasting `dur` seconds. */
  play(e, when, dur) {
    const ctx = this.ctx;
    switch (e.i) {
      case 'lead': {
        const v = e.v * (e.p.length > 1 ? 0.72 : 1);
        for (const m of e.p) {
          const k = this.#string('lead', m);
          const s = this.#voice(k.buf, k.rate, when, Math.max(0.05, dur - 0.012), v, this.lead, { rel: 0.018, offset: e.slur ? 0.012 : 0, attack: e.slur ? 0.004 : 0 });
          if (!s.detune) continue;
          this.bend.connect(s.detune);
          if (dur > 0.45) { const d = ctx.createGain(); d.gain.setValueAtTime(0, when + 0.18); d.gain.linearRampToValueAtTime(14, when + 0.5); this.vib.connect(d); d.connect(s.detune); const was = s.onended; s.onended = () => { was(); this.vib.disconnect(d); d.disconnect(); this.bend.disconnect(s.detune); }; }
          else { const was = s.onended; s.onended = () => { was(); this.bend.disconnect(s.detune); }; }
        }
        break;
      }
      case 'gtr':
        for (let c = 0; c < 2; c++) for (const m of e.p) {
          const k = this.#string((e.mute ? 'm' : 'g') + 'LR'[c], m);
          this.#voice(k.buf, k.rate * (c ? 1.0012 : 0.9988), when + c * 0.006, e.mute ? Math.min(dur, 0.16) : dur * 0.97, e.v * 0.62, this.gtr[c]);
        }
        break;
      case 'bass': { const k = this.#string('bass', e.p); this.#voice(k.buf, k.rate, when, dur, e.v, this.bass); this.#osc('sine', mtof(e.p), when, dur, 0.28 * e.v, this.bass, 0.008, 0.04); break; }
      case 'org': for (const m of e.p) this.#osc(null, mtof(m), when, dur, e.v * 0.55, this.org, 0.012, 0.06); break;
      case 'drum': this.hit(e.k, when, e.v); break;
    }
  }
  #osc(type, f, when, dur, vol, to, a, r) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    if (type) o.type = type; else o.setPeriodicWave(this.orgWave);
    o.frequency.value = f; o.connect(g); g.connect(to);
    g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(vol, when + a);
    g.gain.setValueAtTime(vol, Math.max(when + a, when + dur - 0.01)); g.gain.linearRampToValueAtTime(0, when + dur + r);
    o.start(when); o.stop(when + dur + r + 0.01);
    this.#track(o, g);
  }
  hit(k, when, v = 1, to = this.drums) {
    const s = this.ctx.createBufferSource(), g = this.ctx.createGain();
    s.buffer = this.kit[k]; g.gain.value = v * (LEVEL[k] ?? 0.8); s.connect(g); g.connect(to); s.start(when);
    this.#track(s, g);
  }

  setMute(on) { const g = this.leadMute.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(on ? 0 : 1, t, on ? 0.012 : 0.004); }
  setBend(cents) { this.bend.offset.setTargetAtTime(cents, this.ctx.currentTime, 0.015); }
  stopAll(at) { for (const s of this.live) { try { s.stop(at); } catch { /* not started */ } } }
}
