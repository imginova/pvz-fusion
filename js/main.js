/* =====================================================================
   main.js: the game loop and start-up. Loaded LAST.

   The loop runs only while a level is being played (not on menus, and
   not while paused), so an open tab costs almost nothing. Each frame it
   moves the game on by the time since the last frame (in small steps,
   so a slow frame can't make a pea skip past a zombie), then draws it.
   ===================================================================== */

let looping = false;
let lastTime = 0;

function loop(now) {
  if (currentScreen !== 'game' || !G || paused) { looping = false; return; }
  let dt = Math.min(0.1, (now - lastTime) / 1000) * G.speed * (window.pvz ? pvz.speed : 1);
  lastTime = now;
  while (dt > 0) {
    const step = Math.min(dt, 0.04);
    update(step);
    dt -= step;
  }
  renderGame();
  // A short moment after winning or losing, show the result box.
  if (G.over && G.endT > 1.2 && $('overlay').hidden) { showResult(); looping = false; return; }
  requestAnimationFrame(loop);
}

// Start the loop (if it isn't already running).
function wakeLoop() {
  if (looping) return;
  looping = true;
  lastTime = performance.now();
  requestAnimationFrame(loop);
}

// For testing in the browser console: pvz.speed = 5 runs the game 5x
// faster, pvz.G is the level, pvz.progress is the save.
window.pvz = { speed: 1, get G() { return G; }, progress, update, renderGame };

function boot() {
  $('btnMute').textContent = muted ? 'Sound: off' : 'Sound: on';
  show('title');
}
boot();
