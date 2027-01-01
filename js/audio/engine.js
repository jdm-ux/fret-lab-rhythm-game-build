// Owns the AudioContext, the volume chain, and the master clock.
import { Synth } from './synth.js';

/**
 * AudioContext.currentTime is the truth, but it advances in small steps (one hardware
 * buffer at a time). This tracks the offset between it and performance.now() so that
 * frames and key presses, which are stamped with performance time, land between steps.
 */
export class AudioClock {
  constructor(ctx) { this.ctx = ctx; this.off = null; this.n = 0; this.maxErr = 0; }
  sample(perf = performance.now()) {
    const raw = this.ctx.currentTime - perf / 1000;
    if (this.off === null || Math.abs(raw - this.off) > 0.06) { this.off = raw; this.n = 0; }
    this.n++;
    const k = Math.max(0.03, 1 / (this.n + 1));
    this.off += (raw - this.off) * k;
    this.maxErr = Math.max(this.maxErr * 0.999, Math.abs(raw - this.off));
  }
  toCtx(perf = performance.now()) { if (this.off === null) this.sample(); return perf / 1000 + this.off; }
}

class AudioEngine {
  constructor() { this.ctx = null; this.onInterrupted = null; }

  /** Must first run inside a click or key press, because of browser autoplay rules. */
  async init() {
    if (!this.ctx) {
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* older Safari */ } // keep playing with the iPhone's silent switch on
      const ctx = (this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }));
      this.master = ctx.createGain();
      const lim = ctx.createDynamicsCompressor();
      lim.threshold.value = -10; lim.ratio.value = 8; lim.knee.value = 8; lim.attack.value = 0.003; lim.release.value = 0.16;
      this.master.connect(lim); lim.connect(ctx.destination);
      this.music = ctx.createGain(); this.music.gain.value = 0.72; this.music.connect(this.master);
      this.gate = ctx.createGain(); this.gate.connect(this.music); // all song audio; closes on pause
      this.sfx = ctx.createGain(); this.sfx.connect(this.master);
      this.synth = new Synth(ctx, this.gate);
      this.clock = new AudioClock(ctx);
      this.#crowdBed();
      ctx.onstatechange = () => { if (ctx.state !== 'running') this.onInterrupted?.(); };
      this.setVolume(this.vol ?? 0.8);
    }
    if (this.ctx.state !== 'running') await Promise.race([this.ctx.resume(), new Promise((r) => setTimeout(r, 1500))]);
    this.clock.sample();
    return this.ctx;
  }
  get running() { return this.ctx?.state === 'running'; }
  setVolume(v) { this.vol = v; if (this.ctx) this.master.gain.setTargetAtTime(v * v, this.ctx.currentTime, 0.01); }

  /** What the browser reports as delay between currentTime and the speakers. */
  get reportedLatency() { const c = this.ctx; if (!c) return 0; const l = c.outputLatency || c.baseLatency || 0; return l > 0 && l < 0.5 ? l : 0; }

  openGate(at) { const g = this.gate.gain; g.cancelScheduledValues(0); g.setValueAtTime(0, at); g.linearRampToValueAtTime(1, at + 0.01); }
  closeGate() { const g = this.gate.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + 0.015); }

  click(when, hi = false) { this.synth.hit('p', when, hi ? 1.4 : 0.9, this.sfx); }
  /** The player's own drum, sounded the moment they hit it. */
  drum(kind, v = 1) { if (this.running) this.synth.hit(kind ? 'dr' : 'dc', this.ctx.currentTime, v, this.sfx); }
  clank() { if (this.running) this.synth.hit('clank', this.ctx.currentTime, 0.55, this.sfx); }

  /* crowd: filtered noise that swells; louder and brighter for cheers */
  #crowdBed() {
    const ctx = this.ctx, b = ctx.createBuffer(2, ctx.sampleRate * 3, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let v = 0; for (let i = 0; i < d.length; i++) { v += (Math.random() * 2 - 1 - v) * 0.35; d[i] = v * (0.75 + 0.25 * Math.sin(i / 2100 + c) * Math.sin(i / 7700)); } }
    const s = ctx.createBufferSource(); s.buffer = b; s.loop = true;
    const bp = (this.crowdTone = ctx.createBiquadFilter()); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.6;
    const g = (this.crowdGain = ctx.createGain()); g.gain.value = 0;
    s.connect(bp); bp.connect(g); g.connect(this.sfx); s.start();
  }
  crowd(kind, size = 1) {
    if (!this.running || !this.crowdOn) return;
    const t = this.ctx.currentTime, g = this.crowdGain.gain, f = this.crowdTone.frequency;
    g.cancelScheduledValues(t); f.cancelScheduledValues(t); g.setValueAtTime(g.value, t); f.setValueAtTime(f.value, t);
    if (kind === 'cheer') { g.linearRampToValueAtTime(0.5 * size, t + 0.25); g.setTargetAtTime(0, t + 0.5, 0.7); f.linearRampToValueAtTime(1500, t + 0.3); f.setTargetAtTime(900, t + 0.6, 0.6); }
    else { g.linearRampToValueAtTime(0.25 * size, t + 0.2); g.setTargetAtTime(0, t + 0.5, 0.4); f.linearRampToValueAtTime(330, t + 0.3); f.setTargetAtTime(900, t + 1.5, 0.5); }
  }
  swell() { // star power whoosh
    if (!this.running) return;
    const ctx = this.ctx, t = ctx.currentTime;
    [0, 7, 12, 19].forEach((st, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(220 * 2 ** (st / 12), t); o.frequency.exponentialRampToValueAtTime(440 * 2 ** (st / 12), t + 0.35); g.gain.setValueAtTime(0, t + i * 0.03); g.gain.linearRampToValueAtTime(0.13, t + 0.1 + i * 0.03); g.gain.exponentialRampToValueAtTime(0.001, t + 0.8); o.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + 0.85); });
  }
}
export const audio = new AudioEngine();
audio.crowdOn = true;
