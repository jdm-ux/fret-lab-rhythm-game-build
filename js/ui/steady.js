// Keeps the playfield still on phones. Two things can move it in the middle of a song:
//  - the address bar and the home bar strip come and go, which changes the room there is,
//    the second without even a resize event;
//  - a finger sliding along a held note drags the whole page, showing the bare background.
// So while a song plays its size and place are fixed in pixels, and no touch is left to the browser.
const BAR = 0.3; // a change in height alone, up to this share of the screen, is only the browser's own bars

export function keepSteady(root, game) {
  let w = innerWidth, h = innerHeight, held = false;
  const live = () => { const g = game(); return g?.state === 'playing' && g.time(performance.now()) > 0; }; // free to settle during the count-in
  const hold = () => { game().resize(); const r = root.getBoundingClientRect(); Object.assign(root.style, { top: `${r.top}px`, left: `${r.left}px`, width: `${r.width}px`, height: `${r.height}px`, right: 'auto', bottom: 'auto' }); w = innerWidth; h = innerHeight; held = true; };
  const release = () => { if (held) { root.removeAttribute('style'); held = false; } };
  setInterval(() => { if (!held && live()) hold(); }, 100);
  addEventListener('resize', () => { if (held && !(live() && innerWidth === w && Math.abs(innerHeight - h) < h * BAR)) release(); }); // turned or split: runs before the game's own handler, which then refits
  const mine = (e) => { if (game() && e.cancelable && !e.target.closest?.('button, a, input, label, .card')) e.preventDefault(); };
  for (const type of ['touchstart', 'touchmove']) document.addEventListener(type, mine, { passive: false });
  document.addEventListener('gesturestart', (e) => game() && e.preventDefault()); // Safari's pinch
  return release; // call when play stops
}
