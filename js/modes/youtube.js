// YouTube through the official IFrame player only. The player is always visible beside the
// highway; no audio or video is downloaded, captured or analysed.
import { settings } from '../core/store.js';
import { audio } from '../audio/engine.js';

export function parseVideoId(s) {
  s = (s || '').trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  let u; try { u = new URL(/^https?:/i.test(s) ? s : 'https://' + s); } catch { return null; }
  const h = u.hostname.toLowerCase().replace(/^(www|m|music)\./, '');
  let id = null;
  if (h === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
  else if (h === 'youtube.com' || h === 'youtube-nocookie.com') id = u.searchParams.get('v') || /^\/(?:embed|shorts|live|v)\/([\w-]+)/.exec(u.pathname)?.[1];
  return /^[\w-]{11}$/.test(id || '') ? id : null;
}

const ERRORS = {
  2: 'YouTube did not recognise that video link.',
  5: 'YouTube could not play this video in the embedded player.',
  100: 'This video was removed or is private.',
  101: 'The owner of this video does not allow it to be played on other sites, so Fret Lab cannot use it. Try another upload of the song.',
  150: 'The owner of this video does not allow it to be played on other sites, so Fret Lab cannot use it. Try another upload of the song.',
  153: 'YouTube refused the player because it could not see which page is asking. Open Fret Lab through http://localhost (not as a file) and allow referrers.',
};
export const youtubeError = (code) => ERRORS[code] || `YouTube reported an error (${code}).`;

let apiP;
export function loadApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  return (apiP ||= new Promise((ok, bad) => {
    const fail = (m) => { apiP = null; bad(new Error(m)); };
    window.onYouTubeIframeAPIReady = () => ok(window.YT);
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { s.remove(); fail('Could not reach YouTube. Check your connection, or whether an ad blocker is stopping youtube.com.'); };
    document.head.append(s);
    setTimeout(() => !window.YT?.Player && fail('YouTube is taking too long to load. Check your connection and try again.'), 12000);
  }));
}

/** Creates the player inside `box`. Resolves once it is ready; rejects with a readable message. */
export async function createPlayer(box, videoId, onError) {
  const YT = await loadApi();
  box.replaceChildren(); const slot = document.createElement('div'); box.append(slot);
  return new Promise((ok, bad) => {
    let ready = false;
    const p = new YT.Player(slot, {
      videoId, width: '100%', height: '100%',
      playerVars: { controls: 1, disablekb: 1, playsinline: 1, rel: 0, fs: 0, origin: location.origin },
      events: {
        onReady: () => { ready = true; ok(p); },
        onError: (e) => { const er = Object.assign(new Error(youtubeError(e.data)), { code: e.data }); ready ? onError?.(er) : bad(er); },
      },
    });
    setTimeout(() => !ready && bad(new Error('The YouTube player did not start. Try reloading the page.')), 15000);
  });
}

export const PLAYING = 1, PAUSED = 2, ENDED = 0;

/**
 * Follows the video's own clock. getCurrentTime() arrives in uneven steps, so we keep a
 * smoothed offset between it and performance.now() and read positions from that.
 * Whenever the video is not truly advancing (ads, buffering) the song clock freezes too.
 */
export class VideoClock {
  constructor(player) { this.p = player; this.off = null; this.last = -1; this.changed = 0; this.frozen = 0; this.stalled = true; this.why = 'starting'; this.rate = 1; this.ownDuration = 0; }
  reset(at) { this.off = null; this.last = -1; this.frozen = at; this.stalled = true; this.why = 'starting'; }
  tick(perf = performance.now()) {
    const p = this.p, st = p.getPlayerState?.(), raw = p.getCurrentTime?.() ?? 0, dur = p.getDuration?.() || 0;
    if (!this.ownDuration && dur && st === PLAYING && raw > 0) this.ownDuration = dur;
    // While an advert runs, the player can report the advert's length instead of the video's.
    const ad = this.expected && dur && Math.abs(dur - this.expected) > 2;
    if (raw !== this.last) { this.changed = perf; this.last = raw; this.fresh = true; } else this.fresh = false;
    const ok = st === PLAYING && !ad && perf - this.changed < 700;
    if (!ok) { if (!this.stalled) this.frozen = this.time(perf); this.stalled = true; this.why = ad ? 'ad' : st === 3 ? 'buffering' : st === PAUSED ? 'paused' : st === ENDED ? 'ended' : 'waiting'; this.off = null; return; }
    if (!this.fresh) return;
    const target = raw - (perf / 1000) * this.rate;
    if (this.off === null || Math.abs(target - this.off) > 0.22) this.off = target; else this.off += (target - this.off) * 0.07;
    this.stalled = false; this.why = '';
  }
  time(perf = performance.now()) { return this.off === null ? this.frozen : (perf / 1000) * this.rate + this.off; }
}

export class YouTubeTransport {
  constructor(song, { player, rate = 1, latency = 0, onUserPause }) {
    this.player = player; this.song = song; this.extra = latency; this.onUserPause = onUserPause; this.clock = new VideoClock(player); this.clock.expected = song.duration; this.playing = false;
    const rates = player.getAvailablePlaybackRates?.() || [1]; this.rate = rates.reduce((a, b) => (Math.abs(b - rate) < Math.abs(a - rate) ? b : a), 1); player.setPlaybackRate?.(this.rate); this.clock.rate = this.rate;
  }
  get latency() { return this.extra + (settings.useReported ? audio.reportedLatency : 0) + (this.song.ytOffset || 0); }
  start(from) {
    this.playing = true; this.startedFrom = from; this.pre = null;
    const at = Math.max(0, from); this.player.seekTo(at, true); this.clock.reset(at);
    if (from < 0) { this.player.pauseVideo(); this.pre = { t0: performance.now(), from }; } else this.#go();
  }
  #go() { this.pre = null; this.goAt = performance.now(); this.player.playVideo(); }
  get stalled() { return this.playing && !this.pre && this.clock.stalled && performance.now() - this.goAt > 900; }
  get stallReason() { return this.clock.why; }
  time(perf = performance.now()) {
    if (this.pre) return Math.min(0, this.pre.from + ((perf - this.pre.t0) / 1000) * this.rate);
    const t = this.clock.time(perf); return this.clock.off === null ? t : t - this.latency * this.rate;
  }
  tick(perf) {
    if (!this.playing) return;
    if (this.pre) { if (this.time(perf) >= 0) this.#go(); return; }
    this.clock.tick(perf);
    if (!this.clock.stalled) this.ever = true; // phones may refuse to start a video until it is tapped; that isn't a pause
    if (this.ever && this.clock.why === 'paused' && perf - this.goAt > 1500) this.onUserPause?.(); // paused with YouTube's own button
  }
  get ended() { return !this.pre && this.clock.why === 'ended'; }
  stop() { if (this.playing) { this.playing = false; this.player.pauseVideo?.(); } }
  setMute() {} setBend() {}
  dispose() { this.stop(); }
}
