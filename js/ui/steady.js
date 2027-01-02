// Phone browsers hide and show their address bar when a finger slides up or down, which changes
// the height of the page. Bending a held note is exactly that slide, so without this the whole
// playfield would be refitted, and jump, in the middle of a song.
const BAR = 0.3; // a change in height alone, up to this share of the screen, is the address bar

export function keepSteady(root, game) {
  let w = innerWidth, h = innerHeight;
  const live = () => { const g = game(); return g?.state === 'playing' && g.time(performance.now()) > 0; }; // it may still settle during the count-in
  addEventListener('resize', () => { // registered before any game's own resize handler, so those measure the held size
    if (live() && innerWidth === w && Math.abs(innerHeight - h) < h * BAR) { root.style.height = `${h}px`; return; }
    w = innerWidth; h = innerHeight; root.style.height = '';
  });
  root.addEventListener('touchmove', (e) => { if (e.cancelable && !e.target.closest('.card, input')) e.preventDefault(); }, { passive: false }); // never drag the page itself
  return () => { if (root.style.height) { root.style.height = ''; h = innerHeight; } }; // call when play stops
}
