// Settings and scores in localStorage; your own songs (audio files included) in IndexedDB.
// Nothing in this file talks to the network.
const PREFIX = 'fretlab.';
const mem = {};
export function load(key, def) { try { const v = localStorage.getItem(PREFIX + key); return v === null ? def : JSON.parse(v); } catch { return mem[key] ?? def; } }
export function save(key, v) { mem[key] = v; try { localStorage.setItem(PREFIX + key, JSON.stringify(v)); } catch { /* private mode: keep for this visit */ } }

export const DEFAULT_KEYS = {
  fret0: ['Digit1'], fret1: ['Digit2'], fret2: ['Digit3'], fret3: ['Digit4'], fret4: ['Digit5'],
  strum: ['Enter', 'NumpadEnter'], star: ['ShiftRight'], whammy: ['Quote'],
  tap0: ['KeyA'], tap1: ['KeyS'], tap2: ['KeyD'], tap3: ['KeyF'], tap4: ['KeyG'],
  tapStar: ['Space'], pause: ['Escape'],
  drum0: ['KeyD'], drum1: ['KeyF'], drum2: ['KeyJ'], drum3: ['KeyK'], drumStar: ['Space'],
  // two players on one keyboard
  p1fret0: ['KeyA'], p1fret1: ['KeyS'], p1fret2: ['KeyD'], p1fret3: ['KeyF'], p1fret4: ['KeyG'], p1star: ['KeyW'],
  p2fret0: ['KeyH'], p2fret1: ['KeyJ'], p2fret2: ['KeyK'], p2fret3: ['KeyL'], p2fret4: ['Semicolon'], p2star: ['KeyO'],
};
const DEFAULTS = {
  input: 'strum', noteSpeed: 5, noFail: false, volume: 0.8, crowd: true, missSound: true, drumSound: true, autoStar: true,
  audioOffset: 0, videoOffset: 0, useReported: true, symbols: false, lefty: false,
  reduced: typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  noteStyle: 'blocks', stylePicked: false,
  diff: 'easy', adaptLevel: 'easy', keys: DEFAULT_KEYS, pads: {},
};
export const settings = { ...DEFAULTS, ...load('settings', {}) };
settings.keys = { ...DEFAULT_KEYS, ...settings.keys };
export function setSetting(k, v) { settings[k] = v; save('settings', settings); }

/** Phones and tablets: play by tapping the lanes. */
export const TOUCH = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;
/** Running inside another page (such as a shared link), where embeds and downloads are blocked. */
export const EMBEDDED = typeof window !== 'undefined' && window.top !== window;
if (TOUCH && settings.input !== 'drum') settings.input = 'tap';

/** Seconds of highway visible for note speed 1..10. */
export const spanOf = (speed) => 3.3 / (0.55 + speed * 0.19);

export const scoreKey = (songId, diff) => `${songId}|${diff}`;
/** Drums keep their own high scores beside the guitar ones. */
export const scoreDiff = (diff, mode = settings.input) => (mode === 'drum' ? `drum-${diff}` : diff);
export const getScores = () => load('scores', {});
export function saveScore(songId, diff, r) {
  const all = getScores(), k = scoreKey(songId, diff), old = all[k];
  const best = !old || r.score > old.score;
  all[k] = best ? { score: r.score, stars: Math.max(r.stars, old?.stars || 0), accuracy: r.accuracy, streak: r.maxStreak, fc: r.fullCombo || old?.fc || false, mode: r.mode, date: Date.now() } : { ...old, stars: Math.max(old.stars, r.stars), fc: old.fc || r.fullCombo };
  save('scores', all);
  return { best, previous: old?.score ?? null };
}

/* ---- IndexedDB song library ---- */
let dbp;
const open = () => (dbp ||= new Promise((ok, bad) => { const r = indexedDB.open('fretlab', 1); r.onupgradeneeded = () => { r.result.createObjectStore('songs', { keyPath: 'id' }); r.result.createObjectStore('audio'); }; r.onsuccess = () => ok(r.result); r.onerror = () => bad(r.error); }));
const tx = async (stores, mode, fn) => { const db = await open(); return new Promise((ok, bad) => { const t = db.transaction(stores, mode), q = fn(t); t.oncomplete = () => ok(q?.result); t.onerror = t.onabort = () => bad(t.error); }); };
export const library = {
  list: () => tx(['songs'], 'readonly', (t) => t.objectStore('songs').getAll()),
  get: (id) => tx(['songs'], 'readonly', (t) => t.objectStore('songs').get(id)),
  put: (song, blob) => tx(['songs', 'audio'], 'readwrite', (t) => { if (blob) t.objectStore('audio').put(blob, song.id); t.objectStore('songs').put(song); }),
  audio: (id) => tx(['audio'], 'readonly', (t) => t.objectStore('audio').get(id)),
  remove: (id) => tx(['songs', 'audio'], 'readwrite', (t) => { t.objectStore('songs').delete(id); t.objectStore('audio').delete(id); }),
};
