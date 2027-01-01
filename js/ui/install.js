// Offline copy and "add to Home Screen".
import { h, toast } from './dom.js';
import { EMBEDDED, TOUCH } from '../core/store.js';

let prompt = null, ready = false; const listeners = new Set(), tell = () => listeners.forEach((f) => f());
export const installed = () => matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches && !document.fullscreenElement || navigator.standalone === true;
const secure = () => !EMBEDDED && 'serviceWorker' in navigator && window.isSecureContext;

export function setupOffline() {
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); prompt = e; tell(); });
  addEventListener('appinstalled', () => { prompt = null; toast('Fret Lab is installed.'); tell(); });
  if (!secure()) return;
  navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Offline copy not available:', e.message));
  navigator.serviceWorker.ready.then(() => { ready = true; tell(); });
}
/** Ask the browser not to clear your songs when space runs low. */
export const keepStorage = () => navigator.storage?.persist?.().catch(() => {});

async function install() { const p = prompt; if (!p) return; prompt = null; p.prompt(); await p.userChoice; tell(); }

/** Header button, shown only while the browser offers a one-tap install. */
export function installButton() { const b = h('button.pad.inst', { onclick: install }, 'Install'), sync = () => { b.hidden = !prompt; if (!b.isConnected && seen) listeners.delete(sync); seen ||= b.isConnected; }; let seen = false; listeners.add(sync); sync(); return b; }

export function installPage(app, el) {
  const state = h('p', { role: 'status' }), act = h('div.acts'), how = h('div.howto'), ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const list = (...s) => h('ol', {}, s.map((x) => h('li', {}, x)));
  const draw = () => {
    act.replaceChildren(...(prompt ? [h('button.btn.main', { onclick: install }, TOUCH ? 'Add to Home Screen' : 'Install Fret Lab')] : []));
    if (EMBEDDED) { state.textContent = 'This shared page can’t be installed or saved for offline play. That works once Fret Lab runs from your own web address, such as GitHub Pages, or on your computer.'; return; }
    state.textContent = !secure() ? 'Offline play needs a secure address (https) or localhost, so it isn’t available here.' : installed() ? `Installed.${ready ? ' It works without a connection.' : ''}` : ready ? 'Saved on this device. Fret Lab now opens without a connection.' : 'Saving a copy for offline play…';
    how.replaceChildren(...(installed() || prompt || !secure() ? [] : ios ? [h('b', {}, 'Add it to your Home Screen'), list('Open this page in Safari.', 'Tap the Share button.', 'Choose “Add to Home Screen”, then “Add”.'), h('p.dim', {}, 'The Home Screen app keeps its own songs and scores, separate from Safari. Add your audio files there.')]
      : TOUCH ? [h('b', {}, 'Add it to your Home Screen'), list('Open your browser’s menu (⋮).', 'Choose “Add to Home screen” or “Install app”.')]
      : [h('b', {}, 'Install it on this computer'), list('Chrome or Edge: click the install icon at the right end of the address bar.', 'Safari on a Mac: File > Add to Dock.'), h('p.dim', {}, 'Firefox can’t install it, but the offline copy still works in a normal tab.')]));
  };
  listeners.add(draw); draw();
  el.append(h('section.panel', {}, h('h3', {}, 'Install and offline'), state, act, how, h('p.dim', {}, 'Offline you get the whole setlist, two-player duels and any audio files you’ve added. YouTube needs a connection.')));
  return () => listeners.delete(draw);
}
