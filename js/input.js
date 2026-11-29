/* =====================================================================
   input.js: every click and key press.

   Most buttons are handled by ONE listener on the whole page that looks
   at what was clicked (its data-... attributes). That's simpler than
   giving every button its own listener, and it keeps working for
   buttons that are built later (like the seed packets).
   ===================================================================== */

let hover = null;     // the lawn tile under the mouse, { r, c }, or null

// Which tile of the lawn is at this mouse position?
function tileAt(e) {
  const lawn = $('lawn');
  const box = lawn.getBoundingClientRect();
  // The lawn box is 9.9 tiles wide (a little room on the right for zombies
  // walking in), so one tile is box.width / 9.9.
  const c = Math.floor((e.clientX - box.left) / (box.width / 9.9));
  const r = Math.floor((e.clientY - box.top) / (box.height / G.rows));
  return r >= 0 && r < G.rows && c >= 0 && c < COLS ? { r, c } : null;
}

document.addEventListener('pointerdown', e => {
  startAudio();
  // Suns: collected the moment they're touched (pointerdown, not click,
  // because they move and get redrawn).
  const sun = e.target.closest('[data-sun]');
  if (sun && G && !paused) { collectSun(Number(sun.dataset.sun)); return; }
  if (e.target.closest('#lawn') && G && !paused && !G.over) {
    const t = tileAt(e);
    if (t) clickTile(t.r, t.c);
  }
});

document.addEventListener('pointermove', e => {
  hover = currentScreen === 'game' && e.target.closest('#lawn') ? tileAt(e) : null;
});

document.addEventListener('contextmenu', e => {
  // Right-click on the lawn cancels what you're holding.
  if (currentScreen === 'game' && G) { e.preventDefault(); G.selected = null; G.held = null; }
});

document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.seed != null && G) return selectSeed(Number(d.seed));
  if (d.level != null) return chooseLevel(Number(d.level));
  if (d.pick != null) return togglePick(d.pick);
  if (d.alm != null) { almanacSel = d.alm; return buildAlmanac(); }
  if (d.tab != null) { almanacTab = d.tab; almanacSel = d.tab === 'plants' ? 'peashooter' : 'basic'; return buildAlmanac(); }
  if (d.act === 'next') return chooseLevel(G.li + 1);
  if (d.act === 'retry') return LEVELS[G.li].seeds ? beginLevel(G.li, LEVELS[G.li].seeds) : chooseLevel(G.li);
  if (d.act === 'levels') return show('levels');
  switch (b.id) {
    case 'btnPlay': return show('levels');
    case 'btnAlmanac': case 'btnAlmanac2': return show('almanac');
    case 'btnHow': case 'btnHow2': $('howto').hidden = false; return;
    case 'btnHowClose': $('howto').hidden = true; return;
    case 'btnBack': case 'btnSeedsBack': return show('levels');
    case 'btnAlmanacBack': case 'btnTitle': return show('title');
    case 'btnStart': return beginLevel(pickLevel, picked);
    case 'btnShovel': return G && selectTool('shovel');
    case 'btnGlove': return G && selectTool('glove');
    case 'btnPause': return setPaused(!paused);
    case 'btnResume': return setPaused(false);
    case 'btnRestart': paused = false; return LEVELS[G.li].seeds ? beginLevel(G.li, LEVELS[G.li].seeds) : beginLevel(G.li, G.seeds.map(s => s.id));
    case 'btnQuit': paused = false; G = null; return show('levels');
    case 'btnSpeed': if (G) G.speed = G.speed === 1 ? 2 : 1; return;
    case 'btnMute': muted = !muted; store.set('muted', muted); b.textContent = muted ? 'Sound: off' : 'Sound: on'; return;
  }
});

document.addEventListener('keydown', e => {
  if (currentScreen !== 'game' || !G || G.over) return;
  const k = e.key.toLowerCase();
  if (k === 'escape' || k === 'p') {
    if (k === 'escape' && (G.selected != null || G.held)) { G.selected = null; G.held = null; return; }
    return setPaused(!paused);
  }
  if (paused) return;
  if (k >= '1' && k <= '9') return selectSeed(Number(k) - 1);
  if (k === 's') return selectTool('shovel');
  if (k === 'g') return selectTool('glove');
});

// A hidden tab pauses the level, so nobody loses while they look away.
document.addEventListener('visibilitychange', () => { if (document.hidden) setPaused(true); });
