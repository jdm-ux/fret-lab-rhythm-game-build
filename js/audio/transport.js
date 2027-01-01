// Transports play a song and say what time it is. Song time is always derived from one
// origin (start time on the audio clock), never accumulated, so it cannot drift.
import { audio } from './engine.js';
import { lastLE } from '../core/tempo.js';

const AHEAD = 0.7; // schedule this far in advance
const START_DELAY = 0.08;

class AudioTransport {
  constructor({ rate = 1, latency = 0 }) { this.rate = rate; this.extra = latency; this.playing = false; this.stalled = false; }
  /** Begin so that the listener hears song time `from` right away (negative = count-in). */
  start(from) {
    const ctx = audio.ctx;
    this.stop();
    audio.clock.sample();
    this.latency = audio.reportedLatency + this.extra;
    const at = ctx.currentTime + START_DELAY + (this.restartPad || 0);
    this.origin = at - from / this.rate;
    this.startedFrom = from; this.playing = true; this.restartPad = 0;
    audio.openGate(at);
    this.begin(from, at);
    this.pump();
  }
  ctxTimeOf(songT) { return this.origin + songT / this.rate; }
  /** Song time being heard at a given performance.now() value. */
  time(perf = performance.now()) { return Math.max(this.startedFrom - 1, (audio.clock.toCtx(perf) - this.latency - this.origin) * this.rate); }
  stop() {
    if (!this.playing) return;
    this.playing = false; audio.closeGate();
    this.end(audio.ctx.currentTime + 0.02); this.restartPad = 0.04;
  }
  tick(perf) { audio.clock.sample(perf); if (this.playing) this.pump(); }
  dispose() { this.stop(); }
}

export class SynthTransport extends AudioTransport {
  constructor(song, opt) { super(opt); this.song = song; this.times = song.events.map((e) => e.t); audio.synth.warm(song.events); }
  begin(from) { this.i = lastLE(this.times, from - 1e-4) + 1; audio.synth.setMute(false); audio.synth.setBend(0); this.sustained(from); }
  sustained(from) { // pick up held chords when starting mid-section
    for (let k = this.i - 1; k >= 0 && from - this.times[k] < 9; k--) { const e = this.song.events[k], left = e.t + e.d - from; if (e.i === 'org' && left > 0.15) audio.synth.play(e, this.ctxTimeOf(from), left / this.rate); }
  }
  pump() {
    const ctx = audio.ctx, ev = this.song.events, lim = ctx.currentTime + AHEAD;
    while (this.i < ev.length) {
      const e = ev[this.i], when = this.ctxTimeOf(e.t);
      if (when > lim) break;
      if (when > ctx.currentTime - 0.03) audio.synth.play(e, Math.max(when, ctx.currentTime), e.d / this.rate);
      this.i++;
    }
  }
  end(at) { audio.synth.stopAll(at); }
  setMute(on) { audio.synth.setMute(on); }
  setBend(x) { audio.synth.setBend(-220 * x); }
}

/** Plays a decoded audio file. `buffer` is already time-stretched when rate < 1. */
export class BufferTransport extends AudioTransport {
  constructor(song, opt) {
    super(opt); this.song = song; this.buffer = opt.buffer;
    const ctx = audio.ctx;
    this.tone = ctx.createBiquadFilter(); this.tone.type = 'lowpass'; this.tone.frequency.value = 20000;
    this.wob = ctx.createBiquadFilter(); this.wob.type = 'peaking'; this.wob.frequency.value = 900; this.wob.Q.value = 1.4; this.wob.gain.value = 0;
    this.vol = ctx.createGain(); this.vol.gain.value = 0.85;
    this.tone.connect(this.wob); this.wob.connect(this.vol); this.vol.connect(audio.gate);
    const bl = song.beats?.length > 1 && song.beats[0] < 2 ? song.beats[1] - song.beats[0] : 0.5;
    this.clicks = [4, 3, 2, 1].map((k) => (song.beats?.[0] ?? 0) - k * bl).filter((t) => t < -0.05);
  }
  begin(from, at) {
    const s = (this.src = audio.ctx.createBufferSource());
    s.buffer = this.buffer; s.connect(this.tone);
    if (from >= 0) s.start(at, from / this.rate); else s.start(this.ctxTimeOf(0));
    for (const c of this.clicks) if (c > from) audio.click(this.ctxTimeOf(c));
  }
  pump() {}
  end(at) { try { this.src?.stop(at); } catch { /* already stopped */ } this.src = null; }
  // A finished mix has no separate guitar track to mute, so a miss just dulls it for a moment.
  setMute(on) { const t = audio.ctx.currentTime; this.tone.frequency.setTargetAtTime(on ? 900 : 20000, t, on ? 0.02 : 0.03); }
  setBend(x) { const t = audio.ctx.currentTime; this.wob.gain.setTargetAtTime(x * 10, t, 0.02); this.wob.frequency.setTargetAtTime(500 + 1800 * x, t, 0.02); }
  dispose() { super.dispose(); setTimeout(() => this.vol.disconnect(), 100); }
}
