/* =====================================================================
   game.js: the level state `G` and every rule of the game.

   The lawn is 5 lanes (rows, r = 0 to 4, top to bottom) and 9 tiles per
   lane (columns, c = 0 to 8). Your house is on the LEFT. Zombies walk in
   from the right, so their position x counts tiles from the left edge of
   the lawn: x = 9.6 is just off the right edge, x = 0 is your house.
   Plants sit in whole tiles; zombies, shots and suns move smoothly.

   Every frame main.js calls update(dt), where dt is the time since the
   last frame in seconds (about 0.016). Each part of the game moves on by
   that much: plants count down to their next shot, zombies walk or bite,
   peas fly, suns fall.

   Words used a lot:
     uid      every plant, zombie, shot and sun gets a unique number, so
              render.js can keep one picture on the page for each.
     how      the kind of hit: straight (peas), lob (over shields),
              zap, area, ground, melee, pierce (through everything),
              boom (explosions) or hail.
     targetable   whether a plant can hit that zombie right now (not
              underground, not invisible, not flying past it...).

   This file only changes `G` and the save. render.js draws it.
   ===================================================================== */

let G = null;          // everything about the level being played
let nextUid = 1;

// ---- Saved progress ----------------------------------------------------------
// level: the furthest level you can play (0 = the first)
// found: every plant you've owned or made (fills the almanac)
// seenZ: every zombie you've met
// The save only ever gains things: unknown keys are kept as they are.
// SAVE_KEY was 'progress' until 2026-11-29, when the owner asked to reset
// everyone's progress with the new areas. Moving to a new key starts
// everyone fresh WITHOUT deleting anything: the old save is still in the
// browser as pvzfusion:progress. To reset again, use a new key the same way.
const SAVE_KEY = 'progress2';
const progress = Object.assign({ level: 0, found: ['peashooter'], seenZ: [] }, store.get(SAVE_KEY, {}));
const saveProgress = () => store.set(SAVE_KEY, progress);
function markFound(id) {
  if (progress.found.includes(id)) return false;
  progress.found.push(id);
  saveProgress();
  return true;
}
function markSeen(id) {
  if (!progress.seenZ.includes(id)) { progress.seenZ.push(id); saveProgress(); }
}

// ---- Starting a level ------------------------------------------------------
function startLevel(li, seedIds) {
  const L = LEVELS[li];
  const area = AREAS[L.area];
  const rows = area.rows;
  const empty = () => Array.from({ length: rows }, () => Array(COLS).fill(null));
  G = {
    li, L, area, rows, t: 0, speed: 1,
    sun: L.sun != null ? L.sun : SUN_START + (area.night ? NIGHT_SUN : 0),
    grid: empty(),           // the plant on each tile
    under: empty(),          // a Lily Pad or Flower Pot under it (see "Supports")
    ice: empty(),            // tiles a Zomboni has iced over (nothing can be planted there)
    zombies: [], shots: [], suns: [], fx: [],
    seeds: seedIds.map(id => {
      const rc = PLANTS[id].rc;
      // Slow seeds start half charged, like in PvZ, so you can't open
      // with a row of Wall-nuts.
      return { id, cd: rc === 'slow' || rc === 'vslow' ? RECHARGE[rc] / 2 : 0 };
    }),
    selected: null,          // index of the chosen seed, or 'shovel' / 'glove'
    held: null,              // the plant the glove is carrying
    gloveCd: 0,
    mowers: Array(rows).fill(MOWERS),
    wave: 0, waveT: FIRST_WAVE, spawnQ: [],
    skyT: 5,
    yetiAt: L.yeti && chance(YETI_CHANCE) ? FIRST_WAVE + WAVE_GAP * L.waves * rand(0.3, 0.6) : null,
    banner: null,            // a big message across the lawn, { text, t }
    toast: null,             // a small message at the bottom, { text, t }
    newFusion: null,         // the fusion just discovered (render.js shows its card)
    over: false, won: false, endT: 0,
    kills: 0,
  };
  // On the roof the first two columns start with Flower Pots, like in PvZ.
  if (area.roof) for (let r = 0; r < rows; r++) for (const c of [0, 1]) placeUnder('flowerpot', r, c);
  if (L.boss) spawnZombie('zombot', 2, 9.3);
  for (const id of seedIds) markFound(id);
}

// ---- Small helpers ---------------------------------------------------------------
const onLawn = (r, c) => r >= 0 && r < G.rows && c >= 0 && c < COLS;
const plantAt = (r, c) => onLawn(r, c) ? G.grid[r][c] : null;
const underAt = (r, c) => onLawn(r, c) ? G.under[r][c] : null;
const isWater = r => !!(G.area.water && G.area.water.includes(r));
// Which support a tile needs before anything else can be planted on it:
// 'water' (a Lily Pad) or 'roof' (a Flower Pot), or null for grass.
const supportNeeded = r => isWater(r) ? 'water' : G.area.roof ? 'roof' : null;
function allPlants() {
  const list = [];
  for (const row of G.grid) for (const p of row) if (p) list.push(p);
  return list;
}
// Is plant p still on the lawn? (A support lives in G.under, the rest in G.grid.)
const stillThere = p => !!p && (p.isUnder ? G.under : G.grid)[p.r][p.c] === p;
const allRows = () => Array.from({ length: G.rows }, (_, r) => r);
const inLane = (z, r) => z.def.kind === 'boss' || z.r === r;
const toast = text => { G.toast = { text, t: 2.5 }; };

// The 8 tiles around a plant (its "neighbours").
function neighbours(p) {
  const list = [];
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if (!dr && !dc) continue;
    const q = plantAt(p.r + dr, p.c + dc);
    if (q) list.push(q);
  }
  return list;
}
// Moon power: a Moonflower or Macadamia right next to the plant.
const moonNear = p => neighbours(p).some(q => q.def.acts.some(a => a.kind === 'moonAura'));

// Can a plant hit this zombie?
//   aim: true for shots that have to aim (they can't see Stealth Imps)
//   air: true for plants that can hit flying zombies
//   melee: punches also reach a flier while it's landed and pecking
function targetable(z, o = {}) {
  if (z.dead || z.under || z.x > 9.5) return false;
  if (z.def.kind === 'snorkel' && !z.eating) return false;      // swimming under the water
  if (z.def.kind === 'stealth' && !z.eating && o.aim) return false;
  if (z.flying && !o.air && !(o.melee && z.eating)) return false;
  return true;
}

// The first zombie a plant at (r, c) can hit straight ahead in its lane.
function firstAhead(r, c, o = {}, maxX = 9.5) {
  let best = null;
  for (const z of G.zombies) {
    if (!inLane(z, r) || !targetable(z, o)) continue;
    if (z.x < c + 0.2 || z.x > maxX) continue;
    if (!best || z.x < best.x) best = z;
  }
  return best;
}

// Zombies close to a point (distance in tiles, lanes count as tiles too).
function zombiesNear(r, x, dist, o = {}) {
  return G.zombies.filter(z => !z.dead && targetable(z, o) && z.def.kind !== 'boss'
    && Math.hypot(z.x - x, (z.r - r)) <= dist);
}
// Zombies in the 3 x 3 square of tiles around tile (r, c).
function zombiesIn3x3(r, c, o = {}) {
  return G.zombies.filter(z => !z.dead && targetable(z, o) && Math.abs(z.r - r) <= 1
    && z.x >= c - 0.5 && z.x <= c + 2.0 && z.def.kind !== 'boss');
}

// ---- Suns ------------------------------------------------------------------------
// A sun appears at a spot on the lawn; click it to collect.
// fromSky suns fall from the top down to their spot first.
function dropSun(r, c, amt, fromSky = false) {
  G.suns.push({ uid: nextUid++, r: fromSky ? -1 : r, tr: r, c, amt, life: SUN_LIFE });
}
function collectSun(uid) {
  const s = G.suns.find(s => s.uid === uid);
  if (!s) return;
  G.sun = Math.min(SUN_MAX, G.sun + s.amt);
  G.suns = G.suns.filter(x => x !== s);
  sfx.sun();
}

// ---- Effects (short flashes drawn on the lawn) ------------------------------------
function fx(kind, r, x, extra = {}) {
  G.fx.push(Object.assign({ uid: nextUid++, kind, r, x, t: 0, life: 0.35 }, extra));
}

// =====================================================================
// Plants
// =====================================================================
function makePlant(id, r, c) {
  const def = PLANTS[id];
  return {
    uid: nextUid++, id, def, r, c, hp: def.hp, maxHp: def.hp,
    // One timer per thing it does. Sun makers start part-way, so the
    // first sun comes sooner.
    t: def.acts.map(a => a.kind === 'sun' ? a.every * rand(0.25, 0.45) : 0),
    armT: (def.acts.find(a => a.kind === 'mine') || {}).arm || 0,
    armed: false, stun: 0, iced: 0, flash: 0, laddered: false,
    torchN: 0, healCd: 0, buttered: new Set(), throws: 0, storm: 0, slimed: 0,
  };
}

function placePlant(id, r, c) {
  const p = makePlant(id, r, c);
  G.grid[r][c] = p;
  return p;
}

// ---- Supports: Lily Pad and Flower Pot sit UNDER another plant, in
// G.under. Zombies eat the plant on top first, then the support.
function placeUnder(id, r, c) {
  const p = makePlant(id, r, c);
  p.isUnder = true;
  G.under[r][c] = p;
  return p;
}

// A plant is gone. `how` says why: 'eaten' (zombies ate or smashed it),
// 'shovel', 'used' (a mine went off), 'burned' or 'stolen' (Bungee).
function removePlant(p, how = 'eaten') {
  if (!stillThere(p)) return;
  (p.isUnder ? G.under : G.grid)[p.r][p.c] = null;
  for (const z of G.zombies) if (z.eating === p) z.eating = null;
  if (G.held === p) G.held = null;
  const boomAct = p.def.acts.find(a => a.kind === 'explodeDie');
  if (boomAct && how !== 'shovel' && how !== 'stolen') explode(p.r, p.c + 0.5, boomAct.dmg, 1);
}
// Flatten everything on a tile: the plant and its support (vehicles,
// Jack-in-the-Box explosions).
function clearTile(r, c) {
  const top = plantAt(r, c), sup = underAt(r, c);
  if (top) removePlant(top, 'eaten');
  if (sup) removePlant(sup, 'eaten');
}

function hurtPlant(p, dmg) {
  if (!stillThere(p)) return;
  p.hp -= dmg;
  p.flash = 0.1;
  if (p.hp <= 0) removePlant(p, 'eaten');
}

// An explosion at lane r, position x, hitting a square `size` tiles out
// (0 = just that tile, 1 = the 3 x 3 square). It doesn't hit fliers or
// diggers underground.
function explode(r, x, dmg, size = 1, fam = []) {
  for (const z of G.zombies) {
    if (z.dead || z.under || z.flying) continue;
    if (Math.abs(z.r - r) <= size && Math.abs(z.x - x) <= size + 0.8) hurt(z, dmg, { how: 'boom', fam });
  }
  fx('boom', r, x, { life: 0.6, size });
  sfx.boom();
}

// ---- What each plant does every frame. One function per "kind" in plants.js.
// p = the plant, a = this action's numbers, i = its timer number.
const ACT = {
  shoot(p, a, i, dt) {
    if ((p.t[i] -= dt) > 0) return;
    if (!firstAhead(p.r, p.c, { aim: true })) { p.t[i] = 0; return; }
    let dmg = a.dmg;
    if (a.moonDmg && moonNear(p)) dmg = a.moonDmg;
    if (a.scrap) dmg += a.scrap * Math.min(8, neighbours(p).filter(q => q.def.fam.includes('Magnet')).length);
    for (let k = 0; k < (a.n || 1); k++) {
      G.shots.push({ uid: nextUid++, kind: 'pea', r: p.r, x: p.c + 0.75 - k * 0.4, x0: p.c + 0.5,
        dmg, fam: p.def.fam, a, src: p, color: p.def.color, lastCol: p.c });
    }
    p.t[i] = a.every;
  },

  pierce(p, a, i, dt) {
    if ((p.t[i] -= dt) > 0) return;
    if (!firstAhead(p.r, p.c, { aim: true, air: true })) { p.t[i] = 0; return; }
    G.shots.push({ uid: nextUid++, kind: 'spike', r: p.r, x: p.c + 0.75, dmg: a.dmg, fam: p.def.fam,
      hit: new Set(), color: p.def.color });
    p.t[i] = a.every;
  },

  beam(p, a, i, dt) {
    if ((p.t[i] -= dt) > 0) return;
    if (!firstAhead(p.r, p.c, { aim: true })) { p.t[i] = 0; return; }
    for (const z of G.zombies) {
      if (inLane(z, p.r) && targetable(z, {}) && z.x >= p.c + 0.2) hurt(z, a.dmg, { how: 'pierce', fam: p.def.fam });
    }
    fx('beam', p.r, p.c + 0.8, { life: 0.4 });
    p.t[i] = a.every;
  },

  lob(p, a, i, dt) {
    if ((p.t[i] -= dt) > 0) return;
    const target = firstAhead(p.r, p.c, { aim: true, air: true });
    if (!target) { p.t[i] = 0; return; }
    p.throws++;
    const butter = a.butterEvery && p.throws % a.butterEvery === 0;
    G.shots.push({ uid: nextUid++, kind: 'lob', r: p.r, x: p.c + 0.6, x0: p.c + 0.6, target, tx: target.x,
      t: 0, dur: 0.8, dmg: butter ? a.butterDmg : a.dmg, butter, a, fam: p.def.fam, color: p.def.color,
      look: a.mine ? '(*)' : butter ? '[=]' : 'o' });
    p.t[i] = a.every;
  },

  zap(p, a, i, dt) {
    // Cloud reed turns stormy next to moon power: 3 zaps a second at
    // random zombies anywhere on the lawn.
    if (a.stormy && moonNear(p)) {
      if ((p.storm -= dt) > 0) return;
      const all = G.zombies.filter(z => targetable(z, { air: true }));
      if (all.length) {
        const z = pick(all);
        hurt(z, a.dmg, { how: 'zap', fam: p.def.fam });
        fx('zap', z.r, z.x);
      }
      p.storm = 1 / 3;
      return;
    }
    if ((p.t[i] -= dt) > 0) return;
    const first = firstAhead(p.r, p.c, { aim: true, air: true });
    if (!first) { p.t[i] = 0; return; }
    chainZap(first, a.dmg, a.chain || 0, p.def.fam);
    p.t[i] = a.every;
  },

  area(p, a, i, dt) {
    if ((p.t[i] -= dt) > 0) return;
    const hit = G.zombies.filter(z => targetable(z, {}) && Math.abs(z.r - p.r) <= 1
      && z.x >= p.c + 0.3 && z.x <= p.c + 3.2 && z.def.kind !== 'boss');
    if (!hit.length) { p.t[i] = 0; return; }
    for (const z of hit) {
      hurt(z, a.dmg, { how: 'area', fam: p.def.fam });
      if (a.slow) slowZ(z, a.slow);
    }
    fx(a.slow ? 'frost' : 'flame', p.r, p.c + 1, { life: 0.4 });
    p.t[i] = a.every;
  },

  melee(p, a, i, dt) {
    if ((p.t[i] -= dt) > 0) return;
    let best = null;
    for (const z of G.zombies) {
      if (z.r !== p.r || !targetable(z, { melee: true }) || z.def.kind === 'boss') continue;
      if (z.x < p.c - 0.8 || z.x > p.c + 2.3) continue;
      if (!best || Math.abs(z.x - p.c - 0.5) < Math.abs(best.x - p.c - 0.5)) best = z;
    }
    if (!best) { p.t[i] = 0; return; }
    hurt(best, a.dmg, { how: 'melee', fam: p.def.fam });
    if (a.slow) slowZ(best, a.slow);
    if (a.weak) best.weakT = Math.max(best.weakT, a.weak);
    if (a.chain) {
      const more = zombiesNear(best.r, best.x, 1.5, { air: true }).filter(z => z !== best).slice(0, a.chain);
      for (const z of more) { hurt(z, a.chainDmg, { how: 'zap', fam: ['Shock'] }); fx('zap', z.r, z.x); }
    }
    fx('punch', p.r, best.x - 0.3, { life: 0.15 });
    p.t[i] = a.every;
  },

  ground(p, a, i, dt) {
    for (const z of G.zombies) {
      if (z.r !== p.r || z.dead || z.flying || z.under || z.def.kind === 'boss') continue;
      if (z.x < p.c + 0.1 || z.x > p.c + 1.3) continue;
      hurt(z, a.dps * dt, { how: 'ground', fam: p.def.fam, quiet: true });
      if (a.slow) slowZ(z, 0.5);
    }
  },

  mine(p, a) {
    // Arming is counted in updatePlant; a zombie that steps on an armed
    // mine sets it off (see biteStart).
    if (!p.armed && p.armT <= 0) p.armed = true;
  },

  trap() {},          // Iceberg Lettuce: see biteStart
  torch() {},         // Torch-wood: see the pea in updateShots
  thorns() {},        // Endurian: see biteTick
  explodeDie() {},    // Explode-o-nut: see removePlant
  weakAura() {},      // Stallia: see auras()
  moonAura() {},      // Moonflower, Macadamia: see moonNear
  atmos() {},         // Atmospear: see auras()
  light() {},         // Plantern: clears fog, see litTiles in render.js

  magnet(p, a, i, dt) {
    if ((p.t[i] -= dt) > 0) return;
    if (!pullMetal(p, a.range, a.wear || 0)) { p.t[i] = 0; return; }
    p.t[i] = a.cd;
  },

  butter(p, a, i, dt) {
    if ((p.t[i] -= dt) > 0) return;
    const list = G.zombies
      .filter(z => z.r === p.r && targetable(z, { aim: true }) && z.x >= p.c && !p.buttered.has(z.uid) && z.def.kind !== 'boss')
      .sort((u, v) => u.x - v.x).slice(0, a.n);
    if (!list.length) { p.t[i] = 0; return; }
    for (const z of list) {
      z.butterT = Math.max(z.butterT, a.stop);
      p.buttered.add(z.uid);
      fx('butter', z.r, z.x, { life: 0.5 });
    }
    p.t[i] = a.every;
  },

  heal(p, a, i, dt) {
    if ((p.healCd -= dt) > 0) return;
    const front = plantAt(p.r, p.c + 1);
    if (front && front.hp < front.maxHp) {
      front.hp = Math.min(front.maxHp, front.hp + a.amt);
      fx('heal', p.r, p.c + 1.5, { life: 0.6 });
      p.healCd = a.cd;
    }
  },

  regen(p, a, i, dt) {
    p.hp = Math.min(p.maxHp, p.hp + a.hps * dt);
  },

  boomerang(p, a, i, dt) {
    if ((p.t[i] -= dt) > 0) return;
    if (!firstAhead(p.r, p.c, { air: true }, p.c + 0.6 + a.range)) { p.t[i] = 0; return; }
    G.shots.push({ uid: nextUid++, kind: 'boomer', r: p.r, x: p.c + 0.6, x0: p.c + 0.6, far: p.c + 0.6 + a.range,
      dir: 1, out: new Set(), back: new Set(), max: a.max, dmg: a.dmg, fam: p.def.fam, how: 'boomer', look: '>', color: p.def.color });
    p.t[i] = a.every;
  },

  star(p, a, i, dt) {
    if ((p.t[i] -= dt) > 0) return;
    if (!firstAhead(p.r, p.c, { air: true })) { p.t[i] = 0; return; }
    G.shots.push({ uid: nextUid++, kind: 'boomer', r: p.r, x: p.c + 0.6, x0: p.c + 0.6, far: 9.6,
      dir: 1, out: new Set(), back: new Set(), max: 99, dmg: a.dmg, fam: p.def.fam, how: 'pierce', look: 'X', color: p.def.color });
    p.t[i] = a.every;
  },

  swing(p, a, i, dt) {
    if ((p.t[i] -= dt) > 0) return;
    const hit = zombiesIn3x3(p.r, p.c, { air: true });
    if (!hit.length) { p.t[i] = 0; return; }
    for (const z of hit) hurt(z, a.dmg, { how: 'area', fam: p.def.fam });
    fx('swing', p.r, p.c + 0.5, { life: 0.4 });
    p.t[i] = a.every;
  },

  emagnet(p, a, i, dt) {
    if ((p.t[i] -= dt) > 0) return;
    const near = zombiesNear(p.r, p.c + 0.5, a.range, { air: true, aim: true });
    if (!near.length) { p.t[i] = 0; return; }
    // It prefers metal targets, since it does 4x damage to them.
    const z = near.find(isMetal) || near.sort((u, v) => u.x - v.x)[0];
    hurt(z, isMetal(z) ? a.metal : a.dmg, { how: 'zap', fam: p.def.fam });
    fx('zap', z.r, z.x);
    p.t[i] = a.every;
  },

  hail(p, a, i, dt) {
    if ((p.t[i] -= dt) > 0) return;
    const all = G.zombies.filter(z => targetable(z, { air: true }) && z.def.kind !== 'boss');
    if (!all.length) { p.t[i] = 0; return; }
    const centre = pick(all);
    for (const z of G.zombies) {
      if (!targetable(z, { air: true }) || Math.abs(z.r - centre.r) > 1 || Math.abs(z.x - centre.x) > 1) continue;
      if (underParasol(z)) continue;
      hurt(z, a.dmg, { how: 'hail', fam: p.def.fam });
      slowZ(z, a.slow);
    }
    fx('hail', centre.r, centre.x, { life: 0.6 });
    p.t[i] = a.every;
  },

  sun(p, a, i, dt) {
    let rate = p.inAtmos ? 1.5 : 1;   // Atmospear: sun makers 50% faster
    let every = a.every;
    if (a.lime) {
      const limes = neighbours(p).filter(q => q.id === 'powerlime').length;
      every *= 1 - 0.1 * Math.min(8, limes);
    }
    if ((p.t[i] -= dt * rate) > 0) return;
    dropSun(p.r, p.c + rand(0.2, 0.8), a.amt);
    p.t[i] = every;
  },
};

function updatePlant(p, dt) {
  p.flash -= dt;
  if (p.slimed > 0) { p.slimed -= dt; hurtPlant(p, 20 * dt); if (!stillThere(p)) return; }
  if (p.iced > 0) { p.iced -= dt; return; }     // frozen by the Zombot's iceball
  if (p.stun > 0) { p.stun -= dt; return; }     // stunned by a Nacho-Naut Imp
  if (p.armT > 0) p.armT -= dt;
  p.def.acts.forEach((a, i) => ACT[a.kind](p, a, i, dt));
}

// A zap hits `first`, then jumps to up to `chain` more zombies close by.
function chainZap(first, dmg, chain, fam) {
  const hit = [first];
  hurt(first, dmg, { how: 'zap', fam });
  fx('zap', first.r, first.x);
  let from = first;
  for (let k = 0; k < chain; k++) {
    const next = zombiesNear(from.r, from.x, 1.6, { air: true }).find(z => !hit.includes(z));
    if (!next) break;
    hit.push(next);
    hurt(next, dmg, { how: 'zap', fam });
    fx('zap', next.r, next.x);
    from = next;
  }
}

// ---- Metal -------------------------------------------------------------------
// Metal a magnet can pull: buckets, helmets, doors, ladders, shields, a
// Digger's pickaxe, a Jack-in-the-Box's box and a Pogo Zombie's stick.
const isMetal = z => (z.armor && z.armor.metal) || (z.shield && z.shield.metal) || z.pick || z.box || z.pogo;

// Take one piece of metal off zombie z.
function takeMetal(z) {
  if (z.armor && z.armor.metal) z.armor = null;
  else if (z.shield && z.shield.metal) z.shield = null;
  else if (z.pick) { z.pick = false; if (z.under) { z.under = false; z.dir = -1; } }
  else if (z.box) z.box = false;
  else if (z.pogo) z.pogo = false;
}

// Magnet-shroom and Mag-nut: pull one piece of metal off the nearest
// zombie in range (or a ladder off a wall). Returns true if it pulled one.
function pullMetal(p, range, wear) {
  const cx = p.c + 0.5;
  let best = null;
  for (const z of G.zombies) {
    if (z.dead || z.def.kind === 'boss' || z.x > 9.5 || !isMetal(z)) continue;
    const d = Math.hypot(z.x - cx, z.r - p.r);
    if (d <= range && (!best || d < best.d)) best = { z, d };
  }
  if (best) {
    const z = best.z;
    takeMetal(z);
    fx('magnet', z.r, z.x, { life: 0.5 });
    if (wear) { p.hp += wear; p.maxHp += wear; }
    return true;
  }
  // A ladder already propped on a wall counts too.
  for (const q of allPlants()) {
    if (q.laddered && Math.hypot(q.c - p.c, q.r - p.r) <= range) {
      q.laddered = false;
      fx('magnet', q.r, q.c + 0.5, { life: 0.5 });
      if (wear) { p.hp += wear; p.maxHp += wear; }
      return true;
    }
  }
  return false;
}

// =====================================================================
// Zombies
// =====================================================================
function spawnZombie(id, r, x = 9.6) {
  const def = ZOMBIES[id];
  const z = {
    uid: nextUid++, id, def, r, x, dir: -1,
    hp: def.hp, maxHp: def.hp + (def.armor ? def.armor.hp : 0) + (def.shield ? def.shield.hp : 0),
    armor: def.armor ? Object.assign({}, def.armor) : null,
    shield: def.shield ? Object.assign({}, def.shield) : null,
    speed: def.speed, flying: !!def.flying, under: false, pick: false,
    slowT: 0, freezeT: 0, butterT: 0, weakT: 0, stopT: 0, flash: 0,
    eating: null, dead: false, st: {},
  };
  // Starting state for the zombies with special abilities.
  const k = def.kind;
  if (k === 'digger') { z.under = true; z.pick = true; }
  if (k === 'explorer') z.st.torch = true;
  if (k === 'disco') z.st.t = 4;
  if (k === 'pigeons') z.st.t = 5;
  if (k === 'nacho') z.st.t = 2;
  if (k === 'yeti') z.st.life = 10;
  if (k === 'buzzbox') { z.st.max = Math.floor(rand(4, 11)); z.st.bees = z.st.max; z.st.t = 10; z.st.grow = 2; z.st.lane = 12; }
  if (k === 'gong') { z.st.t = 6; z.st.calls = 0; }
  if (k === 'qigong') z.st.t = 8;
  if (k === 'cart') z.st.t = 4;
  if (k === 'hammer') { z.st.spin = true; z.st.t = 8; }
  if (k === 'magician') { z.st.dove = 6; z.st.tele = 15; }
  if (k === 'redboy') z.st.t = 4;
  if (k === 'garg') z.st.smash = 0;
  if (k === 'snail') { z.st.roll = 15; z.st.spit = 1; z.st.lane = 14; }
  if (k === 'boss') { z.st.drop = 15; z.st.stomp = 30; z.st.ball = 20; z.x = 9.3; }
  if (k === 'jack') { z.box = true; z.st.t = rand(6, 15); }
  if (k === 'pogo') z.pogo = true;
  if (k === 'catapult') { z.st.balls = 20; z.st.t = 0; }
  if (k === 'bungee') {
    // A Bungee Zombie doesn't walk in: it drops onto a plant (or any tile),
    // waits 3 s, then flies off with that plant.
    const targets = allPlants();
    const p = targets.length ? pick(targets) : null;
    z.r = p ? p.r : Math.floor(Math.random() * G.rows);
    z.x = (p ? p.c : Math.floor(rand(2, COLS))) + 0.5;
    z.st.drop = 3;
  }
  G.zombies.push(z);
  markSeen(id);
  return z;
}

function slowZ(z, t) { if (z.def.kind !== 'boss') z.slowT = Math.max(z.slowT, t); }

// Fire melts ice off a zombie and lights an Exploding Zombie's fuse.
function fireHit(z) {
  z.freezeT = 0;
  z.slowT = 0;
  if (z.def.kind === 'exploder') z.st.lit = true;
}
// Ice puts out an Explorer's torch and interrupts a Magician's trick.
function iceHit(z) {
  if (z.def.kind === 'explorer') z.st.torch = false;
  if (z.def.kind === 'magician') { z.st.dove = 8; z.st.tele = 15; }
}

// Parasol Zombie keeps lobs and hail off itself and the zombie right behind it.
function underParasol(z) {
  return G.zombies.some(q => !q.dead && q.def.kind === 'parasol' && q.r === z.r
    && q.x <= z.x + 0.01 && z.x - q.x <= 1.0);
}

// Hurt zombie z. o.how is the kind of hit, o.fam the plant's families.
function hurt(z, dmg, o = {}) {
  if (z.dead || dmg <= 0) return;
  const fam = o.fam || [];
  if (z.def.weak && fam.includes(z.def.weak)) dmg *= WEAK_TO_MULT;
  if (z.weakT > 0 || z.weakAura) dmg *= WEAK_TAKE;
  if (z.st.tired) dmg *= 2;         // Hammer Zombie after spinning
  if (z.st.muscle) dmg *= 0.5;      // Drinking Zombie after its drink
  if (fam.includes('Fire')) fireHit(z);
  if (fam.includes('Ice')) iceHit(z);
  if (!o.quiet) z.flash = 0.1;

  // A Balloon Zombie's balloon pops on a piercing hit.
  if (z.def.kind === 'balloon' && z.flying && fam.includes('Piercing')) { z.flying = false; fx('pop', z.r, z.x); }

  // Buzz-Box: the bees circling it soak up shots first (50 each).
  if (z.def.kind === 'buzzbox' && z.st.bees > 0 && o.how !== 'ground' && o.how !== 'boom') {
    z.st.beeHp = (z.st.beeHp || 50) - dmg;
    if (z.st.beeHp <= 0) { z.st.bees--; z.st.beeHp = 50; }
    return;
  }
  // A shield in front blocks the kinds of hit it's made for.
  if (z.shield && z.shield.blocks.includes(o.how)) {
    z.shield.hp -= dmg;
    if (z.shield.hp <= 0) z.shield = null;
    return;
  }
  // Armor (cones, buckets, helmets) soaks up everything first.
  if (z.armor) {
    z.armor.hp -= dmg;
    if (z.armor.hp > 0) return;
    dmg = -z.armor.hp;
    z.armor = null;
  }
  z.hp -= dmg;
  // Drinking Zombie: after 300 damage it stops to drink.
  if (z.def.kind === 'drinker' && !z.st.drank) {
    z.st.taken = (z.st.taken || 0) + dmg;
    if (z.st.taken >= 300 && z.hp > 0) { z.st.drank = true; z.stopT = 2; z.st.drinking = true; }
  }
  if (z.hp <= 0) killZombie(z, o);
}

function killZombie(z, o = {}) {
  if (z.dead) return;
  z.dead = true;
  z.eating = null;
  G.kills++;
  const k = z.def.kind;
  if (o.sunKill) dropSun(z.r, Math.min(8.5, z.x), o.sunKill);            // Solar pea's finishing pea
  if (k === 'piggy') dropSun(z.r, Math.min(8.5, z.x), 10);              // ham
  if (k === 'yeti') dropSun(z.r, Math.min(8.5, z.x), 300);              // treasure
  if (k === 'boss') { G.banner = { text: 'THE ZOMBOT IS DOWN!', t: 3 }; }
  fx('poof', z.r, z.x, { life: 0.5 });
}

// The plant blocking a zombie: the one on the tile in front of it.
// With nothing on top, a Lily Pad or Flower Pot gets eaten instead.
const frontTile = z => z.dir < 0 ? Math.floor(z.x - 0.2) : Math.floor(z.x + 0.2);
function blockerFor(z) {
  const tile = frontTile(z);
  let p = plantAt(z.r, tile);
  if (!p) p = underAt(z.r, tile);
  if (!p || p.def.flat) return null;
  if (z.flying && !z.def.bird) return p.def.tall ? p : null;   // fliers float over all but tall plants
  if (p.laddered && !z.def.bird) return null;                   // climbs the ladder over the wall
  return p;
}

function updateZombie(z, dt) {
  z.flash -= dt;
  const k = z.def.kind;
  if (k === 'boss') return updateBoss(z, dt);
  if (z.slowT > 0) z.slowT -= dt;
  if (z.weakT > 0) z.weakT -= dt;
  if (z.freezeT > 0) { z.freezeT -= dt; return; }
  if (z.butterT > 0) { z.butterT -= dt; return; }
  if (z.stopT > 0) { z.stopT -= dt; return; }
  if (z.st.drinking) { z.st.drinking = false; z.st.muscle = true; z.speed = 'fast'; }   // done drinking
  if (z.st.lit) { explode(z.r, z.x, 300, 1); killZombie(z); return; }            // Exploding Zombie, fuse lit by fire

  const slow = z.slowT > 0 || z.slowAura ? SLOW_MULT : 1;
  if (ZTICK[k] && ZTICK[k](z, dt, slow) === 'stop') return;

  const speed = SPEED[z.speed] * slow;

  // Treasure Yeti doesn't eat; it wanders in, then runs back off the lawn.
  if (k === 'yeti') {
    z.x += (z.st.leaving ? SPEED.fast * 1.5 : -speed) * dt;
    if (z.x > 9.8) { z.dead = true; toast('The Treasure Yeti got away!'); }
    return;
  }
  // Digger: tunnels to your end of the lawn, then comes up and walks back.
  if (z.under) {
    z.x -= speed * dt;
    if (z.x <= 0.35) { z.under = false; z.dir = 1; z.x = 0.35; fx('dirt', z.r, z.x); }
    return;
  }

  // Vehicles: Spikeweed (or Iceweed) pops their tires.
  if (z.def.vehicle) {
    const spikes = plantAt(z.r, frontTile(z));
    if (spikes && spikes.def.acts.some(a => a.kind === 'ground')) { popVehicle(z); return; }
  }

  const p = blockerFor(z);
  if (p) {
    if (biteStart(z, p) === 'stop') return;
    if (stillThere(p) && blockerFor(z) === p) biteTick(z, p, dt, slow);
  } else {
    z.eating = null;
    z.x += z.dir * speed * dt;
  }

  // Walked off the far edge (a digger heading right): it's gone.
  if (z.dir > 0 && z.x > 9.8) z.dead = true;
  // Reached your house.
  if (z.dir < 0 && z.x < 0.15) reachHouse(z);
}

// The moment a zombie reaches a plant. Some plants and zombies do
// something special here. 'stop' = nothing more this frame.
function biteStart(z, p) {
  if (z.eating === p) return;
  const k = z.def.kind;
  // Vehicles (Zomboni, Catapult, Bobsled) flatten whatever they reach.
  if (z.def.vehicle) { fx('smash', p.r, p.c + 0.5); clearTile(p.r, p.c); return 'stop'; }
  // Pogo Zombie bounces over every plant, until a tall one knocks it off its stick.
  if (z.pogo) {
    if (p.def.tall) { z.pogo = false; fx('clang', z.r, z.x); }
    else { z.x = p.c + 0.15; fx('jump', z.r, z.x); return 'stop'; }
  }
  // Balloon: a tall plant catches it and pops the balloon.
  if (k === 'balloon' && z.flying) { z.flying = false; fx('pop', z.r, z.x); }
  // Pole Vaulting Zombie jumps the first plant (not a tall one).
  if (k === 'vault' && !z.st.jumped) {
    z.st.jumped = true;
    z.speed = 'normal';
    if (!p.def.tall) { z.x = p.c + 0.15; fx('jump', z.r, z.x); return 'stop'; }
  }
  // Ladder Zombie props its ladder on the first wall. Mag-nut rips it off instead.
  if (k === 'ladder' && z.shield && p.def.wall) {
    if (p.def.fam.includes('Magnet')) { z.shield = null; p.hp += 1000; p.maxHp += 1000; fx('magnet', z.r, z.x); }
    else { p.laddered = true; z.shield = null; return 'stop'; }
  }
  // Explorer's torch burns the first plant in one go.
  if (k === 'explorer' && z.st.torch) { z.st.torch = false; fx('flame', p.r, p.c + 0.5); removePlant(p, 'burned'); return 'stop'; }
  // An Exploding Zombie blows up the first plant it reaches (and itself).
  if (k === 'exploder') { removePlant(p, 'eaten'); explode(z.r, z.x, 0, 0); killZombie(z); return 'stop'; }
  // Iceberg Lettuce freezes it solid; an armed mine blows up.
  if (p.def.acts.some(a => a.kind === 'trap')) {
    z.freezeT = p.def.acts.find(a => a.kind === 'trap').freeze;
    fx('frost', z.r, z.x, { life: 0.5 });
    removePlant(p, 'used');
    return 'stop';
  }
  const mine = p.def.acts.find(a => a.kind === 'mine');
  if (mine && p.armed && !z.flying) {
    const caught = G.zombies.filter(q => !q.dead && !q.under && !q.flying && q.r === p.r && Math.abs(q.x - (p.c + 0.5)) <= 1.1).length;
    removePlant(p, 'used');
    explode(p.r, p.c + 0.9, mine.dmg, 0);
    if (mine.sunEach) for (let n = 0; n < caught; n++) dropSun(p.r, p.c + rand(0.1, 0.9), mine.sunEach);
    return 'stop';
  }
  z.eating = p;
}

// Biting a plant for one frame.
function biteTick(z, p, dt, slow) {
  const k = z.def.kind;
  // Gargantuar smashes instead of biting (a Tall-nut takes two smashes).
  if (k === 'garg') {
    if ((z.st.smash -= dt) > 0) return;
    z.st.smash = 1.5;
    fx('smash', p.r, p.c + 0.5);
    sfx.boom();
    if (p.def.tall) hurtPlant(p, p.maxHp / 2 + 1); else clearTile(p.r, p.c);
    return;
  }
  let bite = (z.def.bite || BITE) * slow;
  if (z.def.bird) bite = 50 * slow;          // pigeons, bees and doves peck
  if (z.st.muscle) bite *= 2;
  if (z.weakT > 0 || z.weakAura) bite *= WEAK_BITE;
  hurtPlant(p, bite * dt);
  sfx.chomp();
  // Flapjack's pan also hits the plants above and below.
  if (k === 'flapjack') { hurtPlant(plantAt(p.r - 1, p.c), bite * dt); hurtPlant(plantAt(p.r + 1, p.c), bite * dt); }
  // Endurian's spikes hurt whatever bites it.
  const thorns = p.def.acts.find(a => a.kind === 'thorns');
  if (thorns) hurt(z, thorns.dps * dt, { how: 'ground', quiet: true });
}

// Spikes popped a vehicle's tires. A Bobsled Team's four riders jump off.
function popVehicle(z) {
  fx('pop', z.r, z.x);
  if (z.def.kind === 'bobsled') bobsledSplit(z);
  killZombie(z);
}
function bobsledSplit(z) {
  for (let n = 0; n < 4; n++) spawnZombie('bobsledder', z.r, Math.min(9.6, z.x + n * 0.3));
}

function reachHouse(z) {
  if (z.dead) return;
  if (G.mowers[z.r]) {
    G.mowers[z.r] = false;
    G.shots.push({ uid: nextUid++, kind: 'mower', r: z.r, x: -0.3 });
    sfx.mower();
    return;
  }
  G.over = true;
  G.won = false;
  G.endT = 0;
  G.eatenBy = z.def.name;
  sfx.lose();
}

// ---- Special abilities, one per zombie kind. Return 'stop' to skip
// walking and biting this frame.
const ZTICK = {
  // Newspaper Zombie: once its paper is shot away it gets angry and fast.
  newspaper(z) {
    if (!z.armor && !z.st.angry) { z.st.angry = true; z.speed = 'fast'; z.stopT = 0.6; fx('angry', z.r, z.x); }
  },
  // Jack-in-the-Box: some time after walking onto the lawn, the box pops
  // and flattens every plant in the 3 x 3 square (unless a magnet took the box).
  jack(z, dt) {
    if (!z.box || z.x > 9) return;
    if ((z.st.t -= dt) > 0) return;
    const c = Math.floor(z.x - 0.2);
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) clearTile(z.r + dr, c + dc);
    fx('boom', z.r, z.x, { life: 0.6, size: 1 });
    sfx.boom();
    killZombie(z);
    return 'stop';
  },
  // Bungee Zombie: hangs over its tile for 3 s, then flies off with the plant.
  bungee(z, dt) {
    if ((z.st.drop -= dt) > 0) return 'stop';
    const p = plantAt(z.r, Math.floor(z.x));
    if (p) { removePlant(p, 'stolen'); toast(`A Bungee Zombie stole your ${p.def.name}!`); }
    z.dead = true;
    return 'stop';
  },
  // Catapult Zombie: parks near the edge and lobs 20 basketballs (75 each)
  // at the plant furthest back in its lane, then drives on.
  catapult(z, dt) {
    if (z.st.balls <= 0 || z.x > 8.4) return;
    let target = null;
    for (let c = 0; c < Math.floor(z.x - 1); c++) { if (plantAt(z.r, c)) { target = plantAt(z.r, c); break; } }
    if (!target) return;
    if ((z.st.t -= dt) <= 0) {
      z.st.t = 3;
      if (!z.noRanged) { z.st.balls--; G.shots.push({ uid: nextUid++, kind: 'basketball', r: z.r, x: z.x - 0.5, x0: z.x - 0.5, target, t: 0, dur: 1 }); }
    }
    return 'stop';
  },
  // Zomboni: leaves a trail of ice behind it. Nothing can be planted on ice.
  zomboni(z) {
    const c = Math.floor(z.x);
    if (c >= 0 && c < COLS) G.ice[z.r][c] = true;
  },
  // Bobsled Team: races along a Zomboni's ice. When the ice ends, its four
  // riders jump off and walk.
  bobsled(z) {
    const c = Math.floor(z.x - 0.2);
    if (c < COLS && (c < 0 || !G.ice[z.r][c])) { bobsledSplit(z); z.dead = true; return 'stop'; }
  },
  disco(z, dt) {
    if ((z.st.t -= dt) > 0) return;
    z.st.t = 10;
    z.st.dancers = (z.st.dancers || []).filter(d => !d.dead);
    const spots = [[z.r, z.x - 1], [z.r, z.x + 1], [z.r - 1, z.x], [z.r + 1, z.x]];
    for (const [r, x] of spots) {
      if (r < 0 || r >= G.rows || isWater(r) || x > 9.6 || x < 0.5) continue;
      if (z.st.dancers.length >= 4) break;
      if (z.st.dancers.some(d => d.r === r && Math.abs(d.x - x) < 0.6)) continue;
      z.st.dancers.push(spawnZombie('dancer', r, x));
    }
    fx('disco', z.r, z.x, { life: 0.6 });
  },
  pigeons(z, dt) {
    if ((z.st.t -= dt) > 0) return;
    z.st.t = 8;
    if (z.noRanged) return;
    fx('crumbs', z.r, z.x - 2);
    for (let n = 0; n < 2; n++) spawnZombie('pigeon', z.r, Math.max(0.6, z.x - 2 + n * 0.3));
  },
  nacho(z, dt) {
    if ((z.st.t -= dt) > 0) return;
    z.st.t = 2;
    const c = Math.floor(z.x);
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      const p = plantAt(z.r + dr, c + dc);
      if (p) p.stun = Math.max(p.stun, 3);
    }
    fx('stun', z.r, z.x, { life: 0.5 });
  },
  yeti(z, dt) {
    if (!z.st.leaving && (z.st.life -= dt) <= 0) z.st.leaving = true;
  },
  buzzbox(z, dt) {
    if (z.st.bees < z.st.max && (z.st.grow -= dt) <= 0) { z.st.bees++; z.st.grow = 2; }
    if ((z.st.t -= dt) <= 0) {
      z.st.t = 10;
      for (let n = 0; n < z.st.bees; n++) spawnZombie('bee', Math.floor(Math.random() * G.rows), z.x);
      z.st.bees = 0;
    }
    laneHop(z, dt);
  },
  gong(z, dt) {
    if (z.hp < z.def.hp / 2 || z.st.calls >= 4) return;       // lost the arm with the stick
    if ((z.st.t -= dt) > 0) return;
    z.st.t = 10;
    z.st.calls++;
    spawnZombie('exploder', z.r, Math.min(9.6, z.x + 0.4));
    fx('gong', z.r, z.x, { life: 0.6 });
    sfx.gong();
  },
  qigong(z, dt) {
    if ((z.st.t -= dt) > 0) return;
    z.st.t = 12;
    // Pull every plant in the lane one tile toward the zombie, starting
    // with the closest. A wall can't be pulled and anchors the plants
    // behind it (further from the zombie).
    const zc = Math.floor(z.x - 0.2);
    const lane = [];
    for (let c = zc - 1; c >= 0; c--) if (G.grid[z.r][c]) lane.push(G.grid[z.r][c]);
    for (const p of lane) {
      if (p.def.wall) break;
      const to = p.c + 1;
      if (to >= zc || G.grid[p.r][to]) continue;
      if (supportNeeded(p.r) && !G.under[p.r][to]) continue;   // on the roof it can only land on a pot
      G.grid[p.r][p.c] = null;
      p.c = to;
      G.grid[p.r][to] = p;
    }
    fx('qi', z.r, z.x - 1, { life: 0.6 });
  },
  cart(z, dt) {
    if ((z.st.t -= dt) > 0) return;
    z.st.t = 5;
    spawnZombie('piggy', z.r, z.x - 0.5);
    spawnZombie('piggy', z.r, z.x - 0.2);
  },
  hammer(z, dt) {
    if ((z.st.t -= dt) > 0) return;
    z.st.spin = !z.st.spin;
    z.st.tired = !z.st.spin;
    z.st.t = z.st.spin ? 8 : 6;
  },
  magician(z, dt) {
    if ((z.st.dove -= dt) <= 0) {
      z.st.dove = 8;
      z.st.doves = (z.st.doves || []).filter(d => !d.dead);
      if (z.st.doves.length < 7) z.st.doves.push(spawnZombie('dove', z.r, z.x - 0.5));
    }
    if ((z.st.tele -= dt) <= 0) {
      z.st.tele = 15;
      const front = G.zombies.filter(q => !q.dead && q !== z && q.r === z.r && q.x < z.x && q.def.kind !== 'boss')
        .sort((u, v) => v.x - u.x)[0];
      for (const q of front ? [z, front] : [z]) { q.x = Math.max(0.6, q.x - 2); q.eating = null; }
      fx('magic', z.r, z.x, { life: 0.6 });
    }
  },
  redboy(z, dt) {
    // At half toughness: one giant fireball down the lane.
    if (!z.st.giant && z.hp <= z.def.hp / 2 && !z.noRanged) {
      z.st.giant = true;
      G.shots.push({ uid: nextUid++, kind: 'ball', ball: 'fire', big: true, r: z.r, x: z.x - 0.6 });
    }
    if ((z.st.t -= dt) > 0) return;
    z.st.t = 6;
    if (z.noRanged) return;
    // 4 fireballs of 100 each at the plant in front of it.
    for (let c = Math.floor(z.x - 0.2); c >= 0; c--) {
      if (plantAt(z.r, c) && !plantAt(z.r, c).def.flat) {
        G.shots.push({ uid: nextUid++, kind: 'fireball', r: z.r, x: z.x - 0.5, dmg: 400 });
        break;
      }
    }
  },
  garg(z) {
    // At half toughness it throws its Imp 3 tiles ahead.
    if (!z.st.threw && z.hp <= z.def.hp / 2) {
      z.st.threw = true;
      spawnZombie('imp', z.r, Math.max(0.6, z.x - 3));
      fx('jump', z.r, z.x - 1.5);
    }
  },
  snail(z, dt, slow) {
    // Slime on the plants ahead in its lane and the lane beside it.
    if ((z.st.spit -= dt) <= 0) {
      z.st.spit = 1;
      if (!z.noRanged) {
        const side = z.r === G.rows - 1 ? z.r - 1 : z.r + 1;
        for (const r of [z.r, side]) for (const p of G.grid[r]) {
          if (p && p.c < z.x && p.c >= z.x - 6) p.slimed = 1.1;
        }
      }
    }
    // Every 15 s: hide in its shell and roll 3 tiles, flattening plants.
    if (z.st.rolling > 0) {
      const step = 2 * dt;
      z.x -= step;
      z.st.rolling -= step;
      const p = plantAt(z.r, Math.floor(z.x - 0.2));
      if (p) { fx('smash', p.r, p.c + 0.5); removePlant(p, 'eaten'); }
      return 'stop';
    }
    if ((z.st.roll -= dt) <= 0) { z.st.roll = 15; z.st.rolling = 3; z.eating = null; }
    laneHop(z, dt);
  },
};

// Buzz-Box and Es-Garg-ot sometimes move to the next lane.
function laneHop(z, dt) {
  if ((z.st.lane -= dt) > 0 || z.eating) return;
  z.st.lane = rand(10, 16);
  if (!chance(0.4)) return;
  const to = z.r + (chance(0.5) ? 1 : -1);
  if (to >= 0 && to < G.rows && !isWater(to)) z.r = to;     // they can't swim
}

// ---- Dr. Zomboss's Zombot ------------------------------------------------
function updateBoss(z, dt) {
  // Drop zombies onto the lawn.
  // (It was every 5-8 s with tougher zombies; a test bot was overrun in a minute.)
  if ((z.st.drop -= dt) <= 0) {
    z.st.drop = rand(9, 13);
    const pool = poolFor(G.li - 1).filter(id => ZOMBIES[id].cost <= 5 && id !== 'flag');
    spawnZombie(pick(pool), Math.floor(Math.random() * G.rows), 8.6);
  }
  // Stomp the back two columns (the two closest to it).
  if ((z.st.stomp -= dt) <= 0) {
    z.st.stomp = 30;
    for (let r = 0; r < G.rows; r++) for (const c of [COLS - 2, COLS - 1]) clearTile(r, c);
    fx('stomp', 2, 8, { life: 0.8 });
    G.banner = { text: 'STOMP!', t: 1.2 };
    sfx.boom();
  }
  // Roll a fireball or an iceball down a lane.
  if ((z.st.ball -= dt) <= 0) {
    z.st.ball = 12;
    G.shots.push({ uid: nextUid++, kind: 'ball', ball: chance(0.5) ? 'fire' : 'ice', big: true,
      r: Math.floor(Math.random() * G.rows), x: 8.8 });
  }
}

// =====================================================================
// Shots
// =====================================================================
function updateShots(dt) {
  for (const s of G.shots) {
    if (s.done) continue;
    switch (s.kind) {
      case 'pea': {
        const from = s.x;
        s.x += 6 * dt;
        // Torch-wood lights every other pea that flies through it.
        const col = Math.floor(s.x - 0.5);
        if (col !== s.lastCol) {
          s.lastCol = col;
          const t = plantAt(s.r, col);
          if (t && t.id === 'torchwood' && !s.lit) {
            t.torchN++;
            if (t.torchN % 2 === 1) { s.lit = true; s.dmg *= 2; s.fam = [...s.fam, 'Fire']; s.color = '#ff8a3c'; }
          }
        }
        let hit = null;
        for (const z of G.zombies) {
          if (!inLane(z, s.r) || !targetable(z, { aim: true }) || z.x < s.x0) continue;
          if (z.x - 0.35 <= s.x && z.x + 0.45 >= from && (!hit || z.x < hit.x)) hit = z;
        }
        if (hit) { peaHit(s, hit); s.done = true; }
        else if (s.x > 9.8) s.done = true;
        break;
      }
      case 'spike': {
        s.x += 7 * dt;
        for (const z of G.zombies) {
          if (!inLane(z, s.r) || s.hit.has(z.uid) || !targetable(z, { air: true })) continue;
          if (Math.abs(z.x - s.x) < 0.4) { s.hit.add(z.uid); hurt(z, s.dmg, { how: 'pierce', fam: s.fam }); }
        }
        if (s.x > 9.8) s.done = true;
        break;
      }
      case 'boomer': {
        s.x += s.dir * 5 * dt;
        const seen = s.dir > 0 ? s.out : s.back;
        for (const z of G.zombies) {
          if (z.r !== s.r || seen.has(z.uid) || seen.size >= s.max || !targetable(z, { air: true })) continue;
          if (Math.abs(z.x - s.x) < 0.4) { seen.add(z.uid); hurt(z, s.dmg, { how: s.how, fam: s.fam }); }
        }
        if (s.dir > 0 && s.x >= s.far) s.dir = -1;
        if (s.dir < 0 && s.x <= s.x0) s.done = true;
        break;
      }
      case 'lob': {
        s.t += dt;
        const tx = !s.target.dead ? s.target.x : s.tx;
        if (!s.target.dead) s.tx = tx;
        s.x = s.x0 + (tx - s.x0) * Math.min(1, s.t / s.dur);
        s.h = Math.sin(Math.PI * Math.min(1, s.t / s.dur));   // height of the arc, for drawing
        if (s.t >= s.dur) { lobLand(s); s.done = true; }
        break;
      }
      case 'basketball': {
        // Catapult Zombie's basketball, lobbed in an arc at one plant.
        s.t += dt;
        const tx = s.target.c + 0.5;
        s.x = s.x0 + (tx - s.x0) * Math.min(1, s.t / s.dur);
        s.h = Math.sin(Math.PI * Math.min(1, s.t / s.dur));
        if (s.t >= s.dur) { hurtPlant(s.target, 75); s.done = true; }
        break;
      }
      case 'fireball': {
        s.x -= 5 * dt;
        const p = plantAt(s.r, Math.floor(s.x));
        if (p && !p.def.flat) { hurtPlant(p, s.dmg); fx('flame', p.r, p.c + 0.5); s.done = true; }
        if (s.x < -0.5) s.done = true;
        break;
      }
      case 'ball': {
        // A giant fireball or iceball rolling down a lane toward your house.
        // Ice plants put a fireball out; fire plants melt an iceball.
        s.x -= 2.5 * dt;
        const c = Math.floor(s.x);
        if (c !== s.lastCol) {
          s.lastCol = c;
          const p = plantAt(s.r, c);
          if (p) {
            if (s.ball === 'fire') {
              if (p.def.fam.includes('Ice')) { fx('frost', s.r, s.x); s.done = true; toast('Ice put the fireball out!'); }
              else { fx('flame', s.r, c + 0.5); removePlant(p, 'burned'); }
            } else {
              if (p.def.fam.includes('Fire')) { fx('flame', s.r, s.x); s.done = true; toast('Fire melted the iceball!'); }
              else { p.iced = 10; fx('frost', s.r, c + 0.5); }
            }
          }
        }
        if (s.x < -0.5) s.done = true;
        break;
      }
      case 'mower': {
        s.x += 8 * dt;
        for (const z of G.zombies) {
          if (z.r === s.r && !z.dead && z.def.kind !== 'boss' && Math.abs(z.x - s.x) < 0.6) killZombie(z);
        }
        if (s.x > 10) s.done = true;
        break;
      }
    }
  }
  G.shots = G.shots.filter(s => !s.done);
}

function peaHit(s, z) {
  const a = s.a;
  // Hammer Zombie spinning knocks straight shots back at the plant.
  if (z.st.spin) { hurtPlant(s.src, s.dmg); fx('clang', z.r, z.x - 0.3); return; }
  if (a.boom) {
    // Plant of all trades: exploding peas that drop sun.
    for (const q of G.zombies) {
      if (!q.dead && !q.flying && !q.under && Math.abs(q.r - z.r) <= 1 && Math.abs(q.x - z.x) <= 1 && q !== z) {
        hurt(q, a.boom, { how: 'boom', fam: s.fam });
      }
    }
    fx('boom', z.r, z.x, { life: 0.4, size: 0.6 });
    dropSun(z.r, Math.min(8.5, z.x), a.boomSun);
  }
  hurt(z, s.dmg, { how: 'straight', fam: s.fam, sunKill: a.sunKill });
  if (a.slow) slowZ(z, a.slow);
  if (a.weak) z.weakT = Math.max(z.weakT, a.weak);
  if (a.splash) {
    for (const q of G.zombies) {
      if (q !== z && !q.dead && !q.flying && Math.abs(q.r - z.r) <= 1 && Math.abs(q.x - z.x) <= 1) {
        hurt(q, a.splash, { how: 'area', fam: s.fam });
      }
    }
  }
  if (a.zap) {
    const next = zombiesNear(z.r, z.x, 1.6, { air: true }).find(q => q !== z);
    if (next) { hurt(next, a.zap, { how: 'zap', fam: ['Shock'] }); fx('zap', next.r, next.x); }
  }
  if (s.lit) fx('flame', z.r, z.x, { life: 0.2 });
}

function lobLand(s) {
  const a = s.a;
  let z = s.target.dead ? null : s.target;
  if (!z || (z.def.kind !== 'boss' && z.r !== s.r)) {
    z = G.zombies.filter(q => !q.dead && q.r === s.r && Math.abs(q.x - s.tx) < 0.6 && targetable(q, { air: true }))[0] || null;
  }
  if (a.mine) { explode(s.r, s.tx, a.dmg, 0, s.fam); return; }       // Mine pult's lobbed mine
  if (!z) { fx('splat', s.r, s.tx); return; }
  if (underParasol(z)) { fx('clang', z.r, z.x); return; }
  hurt(z, s.dmg, { how: 'lob', fam: s.fam });
  if (s.butter) { z.butterT = Math.max(z.butterT, a.stop); fx('butter', z.r, z.x, { life: 0.5 }); }
  if (a.slow) slowZ(z, a.slow);
  if (a.splash) {
    for (const q of G.zombies) {
      if (q !== z && !q.dead && !q.under && Math.abs(q.r - z.r) <= 1 && Math.abs(q.x - z.x) <= 1 && !underParasol(q)) {
        hurt(q, a.splash, { how: 'area', fam: s.fam });
      }
    }
    fx(s.fam.includes('Fire') ? 'flame' : 'splat', z.r, z.x);
  }
}

// =====================================================================
// Auras: Stallia's pollen and Atmospear's atmosphere
// =====================================================================
function auras() {
  for (const z of G.zombies) { z.weakAura = false; z.slowAura = false; z.noRanged = false; }
  for (const p of allPlants()) p.inAtmos = false;
  for (const p of allPlants()) {
    const kinds = p.def.acts.map(a => a.kind);
    if (kinds.includes('weakAura')) for (const z of zombiesIn3x3(p.r, p.c, { air: true })) z.weakAura = true;
    if (kinds.includes('atmos')) {
      for (const z of G.zombies) {
        if (z.dead || z.def.kind === 'boss' || Math.abs(z.r - p.r) > 1 || z.x < p.c - 0.5 || z.x > p.c + 2) continue;
        z.slowAura = true;
        z.noRanged = true;
        // Rips metal off the moment a zombie walks in.
        if (isMetal(z)) {
          while (isMetal(z)) takeMetal(z);
          fx('magnet', z.r, z.x, { life: 0.5 });
        }
      }
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const q = plantAt(p.r + dr, p.c + dc);
        if (q) q.inAtmos = true;
      }
    }
  }
}

// =====================================================================
// Waves
// =====================================================================
const isFlagWave = w => w === G.L.waves || (G.L.waves >= 8 && w === Math.ceil(G.L.waves / 2));

function spawnWave(w) {
  const flag = isFlagWave(w);
  let points = wavePoints(G.li, w) * (flag ? FLAG_MULT : 1);
  const weights = weightsFor(G.li);
  delete weights.flag;       // a Flag Zombie only ever leads a flag wave
  // New zombies wait until the second wave, so the first wave is gentle.
  if (w === 1) for (const id of G.L.newZ) if (G.li > 0) delete weights[id];
  const list = [];
  if (flag) { list.push('flag'); G.banner = { text: w === G.L.waves ? 'FINAL WAVE!' : 'A HUGE WAVE OF ZOMBIES IS APPROACHING!', t: 3 }; sfx.wave(); }
  for (let guard = 0; guard < 200 && points > 0; guard++) {
    const ids = Object.keys(weights).filter(id => ZOMBIES[id].cost <= points && ZOMBIES[id].cost > 0);
    if (!ids.length) break;
    let roll = Math.random() * ids.reduce((s, id) => s + weights[id], 0);
    let id = ids[0];
    for (const x of ids) { roll -= weights[x]; if (roll <= 0) { id = x; break; } }
    list.push(id);
    points -= ZOMBIES[id].cost;
  }
  if (!list.length) list.push('basic');
  const spread = flag ? 4 : 7;
  for (const id of list) G.spawnQ.push({ id, at: G.t + rand(0, spread) });
}

// Which lane a new zombie walks in: swimmers in the water lanes, everyone
// else on land, and only the lanes a level allows (the first levels use
// fewer). A Bobsled Team needs a lane with Zomboni ice: with none yet, a
// Zomboni comes instead to make some.
function laneFor(id) {
  let lanes = (G.L.lanes || allRows()).filter(r => ZOMBIES[id].swims === 'only' ? isWater(r) : !isWater(r));
  if (id === 'bobsled') lanes = lanes.filter(r => G.ice[r][COLS - 1]);
  return lanes.length ? pick(lanes) : null;
}
function spawnQueued(id) {
  let r = laneFor(id);
  if (r == null && id === 'bobsled') { id = 'zomboni'; r = laneFor(id); }
  if (r == null) return;
  spawnZombie(id, r);
}

function updateWaves(dt) {
  if (G.L.boss) return;
  // Spawn queued zombies when their time comes.
  for (const q of G.spawnQ) if (!q.done && G.t >= q.at) { spawnQueued(q.id); q.done = true; }
  G.spawnQ = G.spawnQ.filter(q => !q.done);

  if (G.yetiAt != null && G.t >= G.yetiAt) {
    G.yetiAt = null;
    spawnZombie('yeti', laneFor('yeti'));
    toast('A Treasure Yeti! Beat it before it runs off for 300 sun.');
  }

  if (G.wave >= G.L.waves) return;
  G.waveT -= dt;
  const alive = G.zombies.some(z => !z.dead) || G.spawnQ.length;
  if (G.wave > 0 && !alive && G.waveT > CLEAR_GAP) G.waveT = CLEAR_GAP;
  if (G.waveT <= 0) {
    G.wave++;
    spawnWave(G.wave);
    G.waveT = WAVE_GAP;
  }
}

// =====================================================================
// The player's actions
// =====================================================================
function selectSeed(i) {
  const s = G.seeds[i];
  if (!s) return;
  if (G.selected === i) { G.selected = null; return; }
  if (s.cd > 0) { toast('Still recharging.'); return; }
  if (G.sun < PLANTS[s.id].cost) { toast('Not enough sun.'); return; }
  G.selected = i;
  G.held = null;
}

function selectTool(tool) {
  if (tool === 'glove' && G.gloveCd > 0) { toast('The glove is recharging.'); return; }
  G.selected = G.selected === tool ? null : tool;
  G.held = null;
}

// Fuse plant `a` (by id) into the plant `onto`. Returns true if it worked.
function fuseInto(aId, onto) {
  const res = fuseResult(aId, onto.id);
  if (!res) return false;
  const { r, c } = onto;
  removePlant(onto, 'shovel');
  const p = placePlant(res, r, c);
  fx('fuse', r, c + 0.5, { life: 0.7 });
  sfx.fuse();
  if (markFound(res)) G.newFusion = { id: res, t: 4 };
  return p;
}

// The player clicked tile (r, c) on the lawn.
function clickTile(r, c) {
  if (G.over || r < 0 || r >= G.rows || c < 0 || c >= COLS) return;
  const here = plantAt(r, c);
  const sup = underAt(r, c);
  const sel = G.selected;
  if (sel === 'shovel') {
    // Digs up the plant on top first, then the Lily Pad or Flower Pot.
    if (here || sup) { removePlant(here || sup, 'shovel'); sfx.plant(); }
    G.selected = null;
    return;
  }
  if (sel === 'glove') {
    if (!G.held) { if (here) G.held = here; return; }
    const held = G.held;
    if (here === held) { G.held = null; return; }
    if (!here) {
      if (!canPlantOn(r, c)) return;
      G.grid[held.r][held.c] = null;
      held.r = r; held.c = c;
      G.grid[r][c] = held;
    } else {
      const res = fuseResult(held.id, here.id);
      if (!res) { toast(`${held.def.name} and ${here.def.name} don't fuse.`); return; }
      const extra = PLANTS[res].extra || 0;
      if (G.sun < extra) { toast(`That fusion needs ${extra} more sun.`); return; }
      G.sun -= extra;
      removePlant(held, 'shovel');
      fuseInto(held.id, here);
    }
    G.held = null;
    G.selected = null;
    G.gloveCd = GLOVE_COOLDOWN;
    sfx.plant();
    return;
  }
  if (typeof sel !== 'number') return;
  const seed = G.seeds[sel];
  const def = PLANTS[seed.id];
  if (G.sun < def.cost || seed.cd > 0) { G.selected = null; return; }
  if (def.support) {
    // Lily Pad and Flower Pot go on an empty water or roof tile.
    if (here || sup) { toast(`${def.name} goes on an empty tile.`); return; }
    if (supportNeeded(r) !== def.support) { toast(def.support === 'water' ? 'Lily Pads go on water.' : 'Flower Pots go on the roof.'); return; }
    if (G.ice[r][c]) { toast('You can\'t plant on ice.'); return; }
    placeUnder(seed.id, r, c);
    sfx.plant();
  } else if (here) {
    if (!fuseInto(seed.id, here)) { toast(`${def.name} and ${here.def.name} don't fuse.`); return; }
  } else {
    if (!canPlantOn(r, c)) return;
    placePlant(seed.id, r, c);
    sfx.plant();
  }
  G.sun -= def.cost;
  seed.cd = RECHARGE[def.rc];
  G.selected = null;
}

// Can a plant go on empty tile (r, c)? Not on ice, and on water or the
// roof only on top of a Lily Pad or Flower Pot. Says why not if it can't.
function canPlantOn(r, c) {
  if (G.ice[r][c]) { toast('You can\'t plant on ice.'); return false; }
  const need = supportNeeded(r);
  if (need && !underAt(r, c)) {
    toast(need === 'water' ? 'Plants on water need a Lily Pad first.' : 'Plants on the roof need a Flower Pot first.');
    return false;
  }
  return true;
}

function finishLevel() {
  G.over = true;
  G.won = true;
  G.endT = 0;
  const reward = G.L.reward;
  G.reward = reward && !progress.found.includes(reward) ? reward : null;
  if (reward) markFound(reward);
  if (progress.level <= G.li && G.li + 1 < LEVELS.length) progress.level = G.li + 1;
  progress.beaten = Math.max(progress.beaten || 0, G.li + 1);
  saveProgress();
  sfx.win();
}

// =====================================================================
// One frame
// =====================================================================
function update(dt) {
  if (!G) return;
  if (G.over) { G.endT += dt; return; }
  G.t += dt;
  for (const s of G.seeds) if (s.cd > 0) s.cd -= dt;
  if (G.gloveCd > 0) G.gloveCd -= dt;
  if (G.banner && (G.banner.t -= dt) <= 0) G.banner = null;
  if (G.toast && (G.toast.t -= dt) <= 0) G.toast = null;
  if (G.newFusion && (G.newFusion.t -= dt) <= 0) G.newFusion = null;

  // Sun from the sky (none at night).
  if (!G.area.night && (G.skyT -= dt) <= 0) {
    G.skyT = G.L.skyEvery || SKY_SUN_EVERY;
    dropSun(rand(0.3, G.rows - 0.7), rand(0.5, COLS - 0.5), SKY_SUN, true);
  }
  for (const s of G.suns) {
    if (s.r < s.tr) s.r = Math.min(s.tr, s.r + 1.5 * dt);
    else s.life -= dt;
  }
  G.suns = G.suns.filter(s => s.life > 0);

  updateWaves(dt);
  auras();
  for (const p of allPlants()) updatePlant(p, dt);
  for (const z of G.zombies) if (!z.dead) updateZombie(z, dt);
  updateShots(dt);
  for (const f of G.fx) f.t += dt;
  G.fx = G.fx.filter(f => f.t < f.life);
  G.zombies = G.zombies.filter(z => !z.dead);

  if (G.over) return;
  // Win: the boss is beaten, or every wave has come and gone.
  if (G.L.boss) { if (!G.zombies.some(z => z.def.kind === 'boss')) finishLevel(); }
  else if (G.wave >= G.L.waves && !G.spawnQ.length && !G.zombies.length) finishLevel();
}
