/* =====================================================================
   render.js: draws the level onto the page. It reads `G` and never
   changes the rules.

   The lawn (#lawn) is a box. Everything on it (plants, zombies, peas,
   suns, flashes) is a small <pre> placed inside it at a position worked
   out from its row and column. Positions use the CSS sizes --tw (one
   tile's width) and --th (one tile's height) from style.css, so
   "calc(var(--tw) * 3.5)" means "three and a half tiles from the left".

   Each thing on the lawn keeps ONE element on the page for as long as it
   exists (found by its uid). Every frame we only move it and, if its
   picture changed, redraw it. Rebuilding everything 60 times a second
   would be slow.
   ===================================================================== */

const els = new Map();       // uid -> its element on the page
const lastHtml = new WeakMap();

// Only replace an element's HTML when it actually changed.
function setHtml(el, html) {
  if (lastHtml.get(el) === html) return;
  lastHtml.set(el, html);
  el.innerHTML = html;
}

// Find (or make) the element for thing `key`, with CSS class `cls`.
function elFor(key, cls, seen) {
  seen.add(key);
  let el = els.get(key);
  if (!el) {
    el = document.createElement('pre');
    el.className = cls;
    $('lawn').appendChild(el);
    els.set(key, el);
  }
  return el;
}

const at = (el, x, y) => {
  el.style.left = `calc(var(--tw) * ${x.toFixed(3)})`;
  el.style.top = `calc(var(--th) * ${y.toFixed(3)})`;
};

// A small drawing in one color, safe for HTML. `hat` colors the first
// line and `foot` the last (a Ducky Tube, a dolphin).
function drawMini(lines, color, hat, foot) {
  return lines.map((line, i) => {
    const c = i === 0 && hat ? hat : i === lines.length - 1 && foot ? foot : color;
    return `<span style="color:${c}">${esc(line)}</span>`;
  }).join('\n');
}

// Fog: the right-hand columns are fogged, except near a Plantern.
// Returns a function telling whether tile (r, c) is hidden.
function fogCheck() {
  const fog = G.area.fog || 0;
  if (!fog) return () => false;
  const lights = allPlants().filter(p => p.def.acts.some(a => a.kind === 'light'));
  return (r, c) => c >= COLS - fog && !lights.some(p => Math.abs(p.r - r) + Math.abs(p.c - c) <= p.def.acts.find(a => a.kind === 'light').range);
}

// ---- Building the screen at the start of a level ----------------------------
function buildLawn() {
  for (const el of els.values()) el.remove();
  els.clear();
  const lawn = $('lawn');
  lawn.innerHTML = '';
  // The area's look: night darkens the grass, water lanes are blue, the
  // roof is tiles. The lawn is as tall as the area has lanes.
  lawn.className = 'lawn' + (G.area.night ? ' night' : '') + (G.area.roof ? ' roof' : '');
  lawn.style.height = `calc(var(--th) * ${G.rows})`;
  for (let r = 0; r < G.rows; r++) for (let c = 0; c < COLS; c++) {
    const t = document.createElement('div');
    t.className = 'tile' + ((r + c) % 2 ? ' alt' : '') + (isWater(r) ? ' water' : '');
    t.style.left = `calc(var(--tw) * ${c})`;
    t.style.top = `calc(var(--th) * ${r})`;
    t.id = `tile${r}_${c}`;
    lawn.appendChild(t);
    if (G.area.fog && c >= COLS - G.area.fog) {
      const f = document.createElement('div');
      f.className = 'fog';
      f.id = `fog${r}_${c}`;
      f.style.left = t.style.left;
      f.style.top = t.style.top;
      lawn.appendChild(f);
    }
  }
  // The seed packets.
  $('seedBar').innerHTML = G.seeds.map((s, i) => {
    const p = PLANTS[s.id];
    return `<button class="seed" data-seed="${i}" title="${esc(p.name)}: ${esc(p.tip || '')}">`
      + `<pre class="seed-art">${drawMini(p.mini, p.color)}</pre>`
      + `<span class="seed-cost">${p.cost}</span><span class="seed-key">${i + 1}</span><span class="seed-cd"></span></button>`;
  }).join('');
  $('levelName').textContent = `${G.area.name} ${G.li + 1}. ${G.L.name}`;
  $('bossBar').hidden = !G.L.boss;
}

// ---- The picture of one zombie, changed by what has happened to it ---------
const SHIELD_W = { door: 1, ladder: 1, guardian: 3 };   // how many columns its shield takes up
function zombieLines(z) {
  const d = z.def;
  if (z.under) return ['', '', '', ' ~~^~~'];
  if (d.kind === 'snorkel' && !z.eating) return ['', '', '   o', ' ~~|~~'];   // just the snorkel showing
  if (d.kind === 'balloon' && !z.flying) return ZOMBIES.basic.mini;
  if (d.kind === 'pogo' && !z.pogo) return ZOMBIES.basic.mini;
  if (d.kind === 'snail' && z.st.rolling > 0) return ['', '  .--.', ' ( @@ )', " '----'"];
  let lines = d.mini.slice();
  if (d.armor && !z.armor) lines[0] = '  .-.';
  if (d.shield && !z.shield) lines = lines.map(l => l.slice(SHIELD_W[z.id] || 0));
  if (d.kind === 'buzzbox') lines[0] = ' ' + '*'.repeat(Math.min(5, Math.ceil(z.st.bees / 2))) + '[::]';
  return lines;
}

function zombieColor(z) {
  if (z.flash > 0) return '#ffffff';
  if (z.freezeT > 0) return '#9fe0ff';
  if (z.butterT > 0) return '#ffe066';
  if (z.slowT > 0 || z.slowAura) return '#8fbfff';
  if (z.weakT > 0 || z.weakAura) return '#d8a0f0';
  if (z.st.muscle) return '#ff9a7a';
  return z.def.color;
}

// ---- Every frame ------------------------------------------------------------------
function renderGame() {
  if (!G) return;
  const seen = new Set();

  // Top bar.
  $('sunCount').textContent = G.sun;
  G.seeds.forEach((s, i) => {
    const btn = document.querySelector(`[data-seed="${i}"]`);
    if (!btn) return;
    const p = PLANTS[s.id];
    btn.classList.toggle('picked', G.selected === i);
    btn.classList.toggle('poor', G.sun < p.cost);
    btn.querySelector('.seed-cd').style.height = s.cd > 0 ? `${(s.cd / RECHARGE[p.rc]) * 100}%` : '0';
  });
  $('btnShovel').classList.toggle('picked', G.selected === 'shovel');
  $('btnGlove').classList.toggle('picked', G.selected === 'glove');
  $('btnGlove').classList.toggle('poor', G.gloveCd > 0);
  $('gloveCd').style.height = G.gloveCd > 0 ? `${(G.gloveCd / GLOVE_COOLDOWN) * 100}%` : '0';
  $('waveBox').textContent = G.L.boss ? 'BOSS' : G.wave === 0 ? `Zombies in ${Math.ceil(G.waveT)}` : `Wave ${G.wave}/${G.L.waves}`;
  $('waveFill').style.width = G.L.boss ? '0' : `${(G.wave / G.L.waves) * 100}%`;
  $('btnSpeed').textContent = `Speed x${G.speed}`;

  // Mowers.
  setHtml($('house'), G.mowers.map(m => `<div class="mower">${m ? '[M]' : '   '}</div>`).join(''));

  // Tiles: highlight the one under the mouse, show Zomboni ice and fog.
  const fogged = fogCheck();
  for (let r = 0; r < G.rows; r++) for (let c = 0; c < COLS; c++) {
    const t = $(`tile${r}_${c}`);
    t.classList.toggle('hover', !!hover && G.selected != null && hover.r === r && hover.c === c);
    t.classList.toggle('ice', !!G.ice[r][c]);
    const f = $(`fog${r}_${c}`);
    if (f) f.classList.toggle('lit', !fogged(r, c));
  }

  // Lily Pads and Flower Pots, under the plants.
  for (const row of G.under) for (const p of row) {
    if (!p) continue;
    const el = elFor(p.uid, 'ent plant under', seen);
    at(el, p.c, p.r);
    setHtml(el, drawMini(p.def.mini, p.flash > 0 ? '#ffffff' : p.def.color));
  }

  // Plants.
  for (const p of allPlants()) {
    const el = elFor(p.uid, 'ent plant', seen);
    at(el, p.c, p.r);
    el.classList.toggle('raised', !!G.under[p.r][p.c]);     // standing on a pad or pot
    let lines = p.def.mini.slice();
    if (p.def.acts.some(a => a.kind === 'mine')) lines[0] = p.armed ? '   *' : '   .';
    if (p.laddered) lines = lines.map((l, i) => (i ? 'H' : 'H') + l.slice(1));
    let color = p.def.color;
    if (p.flash > 0) color = '#ffffff';
    else if (p.iced > 0) color = '#9fe0ff';
    else if (p.stun > 0) color = '#777777';
    let html = drawMini(lines, color);
    if (p.hp < p.maxHp && p.maxHp >= 1000) html += `<span class="hpbar" style="width:${(p.hp / p.maxHp) * 100}%"></span>`;
    setHtml(el, html);
    el.classList.toggle('held', G.held === p);
    el.classList.toggle('slimed', p.slimed > 0);
  }

  // Zombies.
  for (const z of G.zombies) {
    if (z.def.kind === 'boss') { renderBoss(z, seen); continue; }
    const el = elFor(z.uid, 'ent zombie', seen);
    at(el, z.x - 0.45, z.r);
    setHtml(el, drawMini(zombieLines(z), zombieColor(z), z.flash > 0 ? null : (z.armor || z.def.kind === 'balloon' && z.flying || z.def.kind === 'buzzbox' ? z.def.hat : null), z.def.foot));
    el.classList.toggle('stealth', z.def.kind === 'stealth' && !z.eating);
    el.classList.toggle('hidden-fog', fogged(z.r, Math.floor(z.x)));
    el.classList.toggle('spin', !!z.st.spin);
    el.classList.toggle('flying', z.flying);
  }

  // Shots.
  for (const s of G.shots) {
    const el = elFor(s.uid, 'ent shot', seen);
    let look = 'o', color = s.color || '#cfe', y = s.r + 0.3;
    if (s.kind === 'spike') look = '>>';
    if (s.kind === 'boomer') look = s.look;
    if (s.kind === 'lob') { look = s.look; y = s.r + 0.3 - (s.h || 0) * 0.9; }
    if (s.kind === 'basketball') { look = '@'; color = '#ff9a3c'; y = s.r + 0.3 - (s.h || 0) * 0.9; }
    if (s.kind === 'fireball') { look = '**'; color = '#ff7a3c'; }
    if (s.kind === 'ball') { look = s.ball === 'fire' ? '(@@)' : '(**)'; color = s.ball === 'fire' ? '#ff6a3c' : '#9fe0ff'; y = s.r + 0.2; }
    if (s.kind === 'mower') { look = '[M]>'; color = '#e0e0e0'; y = s.r + 0.25; }
    at(el, s.x - 0.1, y);
    setHtml(el, `<span style="color:${color}">${esc(look)}</span>`);
  }

  // Effects.
  for (const f of G.fx) {
    const el = elFor(f.uid, 'ent fx', seen);
    const [look, color, dx, dy] = fxLook(f);
    at(el, f.x + dx, f.r + dy);
    setHtml(el, `<span style="color:${color}">${esc(look)}</span>`);
    el.style.opacity = String(1 - f.t / f.life);
  }

  // Suns (on top of everything, so they're easy to click).
  for (const s of G.suns) {
    const el = elFor(s.uid, 'ent sun', seen);
    el.dataset.sun = s.uid;
    at(el, s.c - 0.3, s.r + 0.1);
    setHtml(el, `\\|/\n(${s.amt >= 100 ? s.amt : String(s.amt).padStart(2, ' ')})\n/|\\`);
    el.style.opacity = s.life < 3 ? String(0.4 + 0.6 * (s.life % 0.5 > 0.25)) : '1';
  }

  // Remove the elements of things that are gone.
  for (const [key, el] of els) if (!seen.has(key)) { el.remove(); els.delete(key); }

  // Messages.
  $('banner').hidden = !G.banner;
  if (G.banner) $('banner').textContent = G.banner.text;
  $('toast').hidden = !G.toast;
  if (G.toast) $('toast').textContent = G.toast.text;
  renderFusionPopup();
  renderHoverInfo();
}

// What each effect looks like: [text, color, x offset, y offset].
function fxLook(f) {
  switch (f.kind) {
    case 'boom': return [f.size > 0.7 ? '\\  *  /\n- BOOM -\n/  *  \\' : '*BOOM*', '#ffb040', -0.6, 0.6];
    case 'zap': return ['~z~', '#9ff0ff', -0.2, 0.9];
    case 'flame': return ['~^~^~', '#ff7a3c', -0.3, 1.0];
    case 'frost': return ['*.*.*', '#bfeaff', -0.3, 1.0];
    case 'beam': return ['='.repeat(Math.max(1, Math.round((9.5 - f.x) * 9))), '#ffb040', 0, 1.3];
    case 'punch': return ['!', '#ffffff', 0, 1.0];
    case 'swing': return ['o   o\n  @  \no   o', '#c0e080', -0.8, 0.4];
    case 'hail': return ['* * *\n * * \n* * *', '#dff6ff', -0.6, 0.3];
    case 'butter': return ['[=]', '#ffe066', -0.2, 0.2];
    case 'heal': return ['+ +', '#7fffa0', -0.3, 0.2];
    case 'magnet': return ['<U>', '#d0a0ff', -0.2, 0.1];
    case 'pop': return ['POP!', '#ff8ab0', -0.3, 0];
    case 'poof': return ['. * .', '#888888', -0.4, 1.2];
    case 'fuse': return ['*~FUSE~*', '#ffe680', -0.6, -0.2];
    case 'jump': return ['^', '#ffffff', 0, 0];
    case 'dirt': return ['.:.', '#a08060', -0.2, 1.5];
    case 'clang': return ['CLANG', '#d0d0d0', -0.4, 0.5];
    case 'splat': return ['.', '#aaaaaa', 0, 1.5];
    case 'smash': return ['SMASH', '#ff9070', -0.5, 1.0];
    case 'stun': return ['zZz', '#ffd060', -0.3, 1.2];
    case 'disco': return ['~ * ~', '#e0a0ff', -0.4, -0.2];
    case 'crumbs': return ['. . .', '#d8c090', -0.4, 1.5];
    case 'gong': return ['BONG', '#ffd040', -0.3, -0.2];
    case 'qi': return ['<<<', '#a0e0c0', -0.3, 1.0];
    case 'magic': return ['* poof *', '#c0a0ff', -0.7, 0.3];
    case 'stomp': return ['S T O M P', '#ff6a5a', -2, 0];
    case 'angry': return ['GRR!', '#ff6a5a', -0.3, -0.2];
    default: return ['*', '#ffffff', 0, 1];
  }
}

// Dr. Zomboss's Zombot: its big drawing stands at the right of the lawn.
function renderBoss(z, seen) {
  const el = elFor(z.uid, 'ent boss', seen);
  at(el, 9.05, 0.6);
  const card = CARDS[z.def.name];
  setHtml(el, `<span style="color:${z.flash > 0 ? '#fff' : z.def.color}">${esc((card ? card.art : z.def.mini).join('\n'))}</span>`);
  $('bossFill').style.width = `${Math.max(0, z.hp / z.def.hp) * 100}%`;
  $('bossText').textContent = `Zombot ${Math.max(0, Math.ceil(z.hp))} / ${z.def.hp}`;
}

// A card pops up when you make a fusion for the first time.
function renderFusionPopup() {
  const box = $('fusionPop');
  box.hidden = !G.newFusion;
  if (!G.newFusion) return;
  const p = PLANTS[G.newFusion.id];
  const card = CARDS[p.name];
  setHtml(box, `<div class="pop-title">NEW FUSION!</div><div class="pop-name">${esc(p.name)}</div>`
    + `<pre class="pop-art" style="color:${p.color}">${esc(card ? card.art.join('\n') : p.mini.join('\n'))}</pre>`
    + `<div class="dim small">${esc(PLANTS[p.from[0]].name)} + ${esc(PLANTS[p.from[1]].name)}${p.extra ? ` + ${p.extra} sun` : ''}</div>`);
}

// Under the lawn: what the mouse is pointing at.
function renderHoverInfo() {
  let text = '';
  if (hover) {
    const p = plantAt(hover.r, hover.c);
    const sel = G.selected;
    if (typeof sel === 'number' && p) {
      const res = fuseResult(G.seeds[sel].id, p.id);
      text = res && progress.found.includes(res) ? `Fuse into ${PLANTS[res].name}` : `Try fusing with ${p.def.name}?`;
    } else if (sel === 'glove' && G.held && p && p !== G.held) {
      const res = fuseResult(G.held.id, p.id);
      text = res && progress.found.includes(res) ? `Fuse into ${PLANTS[res].name}${PLANTS[res].extra ? ` (+${PLANTS[res].extra} sun)` : ''}` : `Try fusing with ${p.def.name}?`;
    } else if (p) {
      text = `${p.def.name}: ${Math.ceil(p.hp)} / ${p.maxHp}`;
    }
  }
  $('hoverInfo').textContent = text || ' ';
}
