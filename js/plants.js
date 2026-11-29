/* =====================================================================
   plants.js: every plant, its numbers, and the fusion recipes.

   The numbers come from the design notebook (plants/base.md,
   plants/fusions.md, plants/ultra.md). When the notebook changes,
   change the plant here too. The big almanac pictures and card text
   come straight from the notebook (see cards.js); the small pictures
   here are the ones drawn on the lawn.

   Each plant has:
     name     what the game calls it (must match the notebook heading)
     cost     sun to plant it (base plants only; a fusion costs its
              parents added together, worked out at the bottom)
     rc       recharge: fast, medium, slow or vslow (see config.js)
     hp       toughness: how much biting it takes
     fam      its families (Fire, Ice, Shock, Melee, Lobbed, Magnet,
              Piercing). Some zombies are weak to a family.
     from     a fusion's two parents; extra = an ultra's extra sun
     acts     what it does (each "kind" is handled in game.js)
     wall     a wall plant (Ladder Zombies prop ladders on walls,
              Qigong Zombie can't pull it)
     tall     too tall to jump over or float past
     flat     sits on the ground: zombies walk over it and can't eat it
     mini     its small lawn picture; color its main color
   ===================================================================== */

const PLANTS = {
  // ======================= Base plants ===================================
  peashooter: {
    name: 'Peashooter', cost: 100, rc: 'fast', hp: 300, color: '#6fdc4f',
    acts: [{ kind: 'shoot', dmg: 20, every: 1.5 }],
    tip: 'Shoots peas down its lane.',
    mini: m`
  __
 (o_)=
  \|/`,
  },
  sunflower: {
    name: 'Sunflower', cost: 50, rc: 'fast', hp: 300, color: '#ffd447',
    acts: [{ kind: 'sun', amt: 25, every: 24 }],
    tip: 'Makes 25 sun every 24 s.',
    mini: m`
 \ | /
 -(^^)-
  \|/`,
  },
  wallnut: {
    name: 'Wall-nut', cost: 50, rc: 'slow', hp: 4000, color: '#d29a5e', wall: true,
    acts: [],
    tip: 'A tough wall.',
    mini: m`
  .--.
  |oo|
  '--'`,
  },
  potatomine: {
    name: 'Potato Mine', cost: 25, rc: 'slow', hp: 300, color: '#d8b47a',
    acts: [{ kind: 'mine', dmg: 1800, arm: 15 }],
    tip: 'Arms in 15 s, then blows up the first zombie to step on it.',
    mini: m`
   *
  (oo)
 ~~~~~~`,
  },
  spikeweed: {
    name: 'Spikeweed', cost: 75, rc: 'fast', hp: 300, color: '#8bc34a', flat: true,
    acts: [{ kind: 'ground', dps: 20 }],
    tip: 'Hurts every zombie that walks over it. Can\'t be eaten.',
    mini: m`


 /\/\/\ `,
  },
  magnet: {
    name: 'Magnet-shroom', cost: 100, rc: 'medium', hp: 300, color: '#b07cf0', fam: ['Magnet'],
    acts: [{ kind: 'magnet', range: 3, cd: 15 }],
    tip: 'Pulls metal (buckets, helmets, doors, ladders) off zombies.',
    mini: m`
  |_|
  (oo)
   ||`,
  },
  cabbagepult: {
    name: 'Cabbage-pult', cost: 100, rc: 'fast', hp: 300, color: '#7fd65a', fam: ['Lobbed'],
    acts: [{ kind: 'lob', dmg: 40, every: 3 }],
    tip: 'Lobs cabbages over shields. Hits flying zombies.',
    mini: m`
     @
  (o)/
  _|_`,
  },
  bloomerang: {
    name: 'Bloomerang', cost: 150, rc: 'fast', hp: 300, color: '#ff9a3c',
    acts: [{ kind: 'boomerang', dmg: 20, every: 2, range: 4, max: 3 }],
    tip: 'Boomerang hits up to 3 zombies, out and back. Hits flying.',
    mini: m`
 \\ //
 =(oo)=
   ||`,
  },
  iceberg: {
    name: 'Iceberg Lettuce', cost: 0, rc: 'slow', hp: 300, color: '#9fe0ff', fam: ['Ice'],
    acts: [{ kind: 'trap', freeze: 10 }],
    tip: 'Freezes the first zombie that steps on it for 10 s.',
    mini: m`

  .~~.
 (*  *)`,
  },
  bonkchoy: {
    name: 'Bonk Choy', cost: 150, rc: 'fast', hp: 300, color: '#9fe88a', fam: ['Melee'],
    acts: [{ kind: 'melee', dmg: 30, every: 0.5 }],
    tip: 'Punches the tile in front and behind, 2 times a second.',
    mini: m`
  \|/
 @|><|@
   ||`,
  },
  snapdragon: {
    name: 'Snapdragon', cost: 150, rc: 'fast', hp: 300, color: '#ff8a3c', fam: ['Fire'],
    acts: [{ kind: 'area', dmg: 20, every: 1.5 }],
    tip: 'Breathes fire 2 tiles ahead, in 3 lanes.',
    mini: m`
  /\/\
 (o  >~
   ||`,
  },
  lightning: {
    name: 'Lightning Reed', cost: 75, rc: 'fast', hp: 300, color: '#8fd8ff', fam: ['Shock'],
    acts: [{ kind: 'zap', dmg: 20, every: 2, chain: 2 }],
    tip: 'Zaps jump to 2 more zombies. Hits flying.',
    mini: m`
   _/
  (z)
   |`,
  },
  stallia: {
    name: 'Stallia', cost: 50, rc: 'medium', hp: 300, color: '#d48cf0',
    acts: [{ kind: 'weakAura' }],
    tip: 'Zombies around it bite at half strength and take 50% more damage.',
    mini: m`
  .o.
 o(-.-)o
    |`,
  },
  moonflower: {
    name: 'Moonflower', cost: 125, rc: 'medium', hp: 300, color: '#9c9cff',
    acts: [{ kind: 'moonAura' }],
    tip: 'Moon power: boosts shadow plants and Cloud reeds next to it.',
    mini: m`
  .--
 ( o o
  '-||`,
  },
  buttercup: {
    name: 'Buttercup', cost: 100, rc: 'medium', hp: 300, color: '#ffe866',
    acts: [{ kind: 'butter', every: 8, n: 3, stop: 4 }],
    tip: 'Every 8 s, butters 3 zombies in its lane, stopping them for 4 s.',
    mini: m`
 (\_/)
  (oo)
   |`,
  },
  aloe: {
    name: 'Aloe', cost: 100, rc: 'medium', hp: 300, color: '#6fd8a0',
    acts: [{ kind: 'heal', amt: 200, cd: 20 }],
    tip: 'Heals the plant in front of it for 200, every 20 s.',
    mini: m`
  \|/
  (oo)
 [___]`,
  },

  // ---- Area plants (official PvZ plants added with the areas). They
  // don't fuse: the notebook has no recipes for them. Lily Pad and
  // Flower Pot are "supports": they sit UNDER another plant (`support`
  // says where they go), so their lawn picture is one line tall.
  lilypad: {
    name: 'Lily Pad', cost: 25, rc: 'fast', hp: 300, color: '#5fcf6f', support: 'water',
    acts: [],
    tip: 'Plant it on water, then plant on top of it.',
    mini: m`
 ~(__)~`,
  },
  plantern: {
    name: 'Plantern', cost: 25, rc: 'slow', hp: 300, color: '#ffe680',
    acts: [{ kind: 'light', range: 2 }],
    tip: 'Clears the fog around it.',
    mini: m`
  .-.
 ( * )
  '|'`,
  },
  flowerpot: {
    name: 'Flower Pot', cost: 25, rc: 'fast', hp: 300, color: '#d8865a', support: 'roof',
    acts: [],
    tip: 'Plant it on the roof, then plant on top of it.',
    mini: m`
 \____/`,
  },

  // ======================= Pea fusions ====================================
  repeater: {
    name: 'Repeater', from: ['peashooter', 'peashooter'], hp: 300, color: '#5fcf3f',
    acts: [{ kind: 'shoot', dmg: 25, every: 1.5, n: 2 }],
    mini: m`
 ~__
 (o_)==
  \|/`,
  },
  solarpea: {
    name: 'Solar pea', from: ['peashooter', 'sunflower'], hp: 300, color: '#ffb347',
    acts: [{ kind: 'shoot', dmg: 20, every: 1.5, sunKill: 100 }],
    mini: m`
 \ | /
 -(o_)=
  /|\ `,
  },
  peanut: {
    name: 'Pea-nut', from: ['peashooter', 'wallnut'], hp: 4000, color: '#c9b35e', wall: true,
    acts: [{ kind: 'shoot', dmg: 20, every: 1.5 }],
    mini: m`
  (o_)=
  |oo|
  '--'`,
  },
  cactus: {
    name: 'Cactus', from: ['spikeweed', 'peashooter'], hp: 300, color: '#5fd07a', fam: ['Piercing'],
    acts: [{ kind: 'pierce', dmg: 20, every: 1.5 }],
    mini: m`
  .-.
 (oo)>
 -| |-`,
  },
  scrapshooter: {
    name: 'Scrap-shooter', from: ['magnet', 'peashooter'], hp: 300, color: '#b8bcc4', fam: ['Magnet'],
    acts: [{ kind: 'shoot', dmg: 30, every: 1.5, scrap: 15 }],
    mini: m`
  _. ._
 <(Oo)=]
   ||`,
  },
  snowpea: {
    name: 'Snow pea', from: ['peashooter', 'iceberg'], hp: 300, color: '#8fd0ff', fam: ['Ice'],
    acts: [{ kind: 'shoot', dmg: 20, every: 1.5, slow: 10 }],
    mini: m`
 *  *
 (o_)=*
  \|/`,
  },
  firepea: {
    name: 'Fire pea', from: ['peashooter', 'snapdragon'], hp: 300, color: '#ff7a3c', fam: ['Fire'],
    acts: [{ kind: 'shoot', dmg: 40, every: 1.5, splash: 10 }],
    mini: m`
  ()()
 (o_)=@
  \|/`,
  },
  shadowpea: {
    name: 'Shadow pea', from: ['moonflower', 'peashooter'], hp: 300, color: '#a07cff', shadow: true,
    acts: [{ kind: 'shoot', dmg: 30, every: 1.5, moonDmg: 60 }],
    mini: m`
  .-.
 ((o)=
  '|/`,
  },
  goopea: {
    name: 'Goo pea', from: ['stallia', 'peashooter'], hp: 300, color: '#a8e05a',
    acts: [{ kind: 'shoot', dmg: 20, every: 1.5, weak: 5 }],
    mini: m`
  ~~
 (o_)=@
  \.|`,
  },
  electricpea: {
    name: 'Electric pea', from: ['peashooter', 'lightning'], hp: 300, color: '#8ff0ff', fam: ['Shock'],
    acts: [{ kind: 'shoot', dmg: 20, every: 1.5, zap: 10 }],
    mini: m`
   _/
 (o_)=~
  \|/`,
  },

  // ======================= Sun fusions ====================================
  twinsun: {
    name: 'Twin sunflower', from: ['sunflower', 'sunflower'], hp: 300, color: '#ffe047',
    acts: [{ kind: 'sun', amt: 50, every: 24 }],
    mini: m`
 \|/\|/
 (^)(^)
  \|/`,
  },
  sunnut: {
    name: 'Sun-nut', from: ['sunflower', 'wallnut'], hp: 4000, color: '#f0c050', wall: true,
    acts: [{ kind: 'sun', amt: 25, every: 30 }],
    mini: m`
 \.--./
 -|oo|-
 /'--'\ `,
  },
  sunnymine: {
    name: 'Sunny mine', from: ['potatomine', 'sunflower'], hp: 300, color: '#ffc94a',
    acts: [{ kind: 'mine', dmg: 1800, arm: 15, sunEach: 50 }],
    mini: m`
   *
 \(oo)/
 ~~~~~~`,
  },
  solarflare: {
    name: 'Solar flare', from: ['sunflower', 'snapdragon'], hp: 300, color: '#ff8c1a', fam: ['Fire', 'Piercing'],
    acts: [{ kind: 'beam', dmg: 80, every: 3 }, { kind: 'sun', amt: 25, every: 24 }],
    mini: m`
  \/\/
 =(..)=
  /\/\ `,
  },
  powerlime: {
    name: 'Power lime', from: ['sunflower', 'lightning'], hp: 300, color: '#5ff0a0',
    acts: [{ kind: 'sun', amt: 25, every: 24, lime: true }],
    mini: m`
 ' . '
 (@ @)
  \#/`,
  },

  // ======================= Nut fusions ====================================
  tallnut: {
    name: 'Tall-nut', from: ['wallnut', 'wallnut'], hp: 8000, color: '#c98a4e', wall: true, tall: true,
    acts: [],
    mini: m`
  .--.
  |oo|
  |  |
  '--'`,
  },
  explodeonut: {
    name: 'Explode-o-nut', from: ['wallnut', 'potatomine'], hp: 4000, color: '#ff7058', wall: true,
    acts: [{ kind: 'explodeDie', dmg: 1800 }],
    mini: m`
  .--.
  |@@|
  '^^'`,
  },
  magnut: {
    name: 'Mag-nut', from: ['magnet', 'wallnut'], hp: 4000, color: '#e05a5a', wall: true, fam: ['Magnet'],
    acts: [{ kind: 'magnet', range: 3, cd: 15, wear: 1000 }],
    mini: m`
  ._ ._
  |o|o|
  '-+-'`,
  },
  endurian: {
    name: 'Endurian', from: ['wallnut', 'spikeweed'], hp: 4000, color: '#c8a050', wall: true,
    acts: [{ kind: 'thorns', dps: 20 }],
    mini: m`
 /\/\/\
 <|oo|>
 \/\/\/`,
  },
  walandchain: {
    name: 'Wal and chain', from: ['bloomerang', 'wallnut'], hp: 1000, color: '#7ccf4a',
    acts: [{ kind: 'swing', dmg: 100, every: 3 }],
    mini: m`
 @-o-o.
  (oo)
  |##|`,
  },
  macadamia: {
    name: 'Macadamia', from: ['moonflower', 'wallnut'], hp: 4000, color: '#c48a5a', wall: true, shadow: true,
    acts: [{ kind: 'moonAura' }],
    mini: m`
  .~~.
 (o)(o)
  '~~'`,
  },
  healnut: {
    name: 'Heal-nut', from: ['aloe', 'wallnut'], hp: 4000, color: '#4fd070', wall: true,
    acts: [{ kind: 'regen', hps: 40 }],
    mini: m`
 + .--.+
   |oo|
   '--'`,
  },
  torchwood: {
    name: 'Torch-wood', from: ['wallnut', 'snapdragon'], hp: 2000, color: '#d0703a',
    acts: [{ kind: 'torch' }],
    mini: m`
  ()()
 |\  /|
 |____|`,
  },

  // ======================= Pult fusions ===================================
  minepult: {
    name: 'Mine pult', from: ['potatomine', 'cabbagepult'], hp: 300, color: '#c8b46a', fam: ['Lobbed'],
    acts: [{ kind: 'lob', dmg: 1800, every: 20, mine: true }],
    mini: m`
    (*)
  {oo}/
  _||_`,
  },
  bulklobber: {
    name: 'Bulk lobber', from: ['cabbagepult', 'cabbagepult'], hp: 300, color: '#3fbf3f', fam: ['Lobbed'],
    acts: [{ kind: 'lob', dmg: 100, every: 4, splash: 30 }],
    mini: m`
 |__| @
  |/\/\
  |o  o|`,
  },
  kernelpult: {
    name: 'Kernel pult', from: ['buttercup', 'cabbagepult'], hp: 300, color: '#ffe066', fam: ['Lobbed'],
    acts: [{ kind: 'lob', dmg: 20, every: 3, butterEvery: 4, butterDmg: 40, stop: 4 }],
    mini: m`
    [=]
  (o)/
  |#|`,
  },
  pepperpult: {
    name: 'Pepper pult', from: ['snapdragon', 'cabbagepult'], hp: 300, color: '#ff5a3c', fam: ['Fire', 'Lobbed'],
    acts: [{ kind: 'lob', dmg: 40, every: 3, splash: 20 }],
    mini: m`
   )@>
  (><)/
  _||_`,
  },
  coldslaw: {
    name: 'Cold slaw', from: ['iceberg', 'cabbagepult'], hp: 300, color: '#7fc8ff', fam: ['Ice', 'Lobbed'],
    acts: [{ kind: 'lob', dmg: 40, every: 3, slow: 5 }],
    mini: m`
    **
  (oo)/
  _||_`,
  },

  // ======================= Choy fusions ===================================
  beatchoy: {
    name: 'Beat choy', from: ['bonkchoy', 'bonkchoy'], hp: 300, color: '#4fae3a', fam: ['Melee'],
    acts: [{ kind: 'melee', dmg: 30, every: 0.25 }],
    mini: m`
  \|/
 #|\/|#
   ||`,
  },
  buzchoy: {
    name: 'Buz choy', from: ['bonkchoy', 'lightning'], hp: 300, color: '#b0f070', fam: ['Melee', 'Shock'],
    acts: [{ kind: 'melee', dmg: 30, every: 0.5, chain: 2, chainDmg: 15 }],
    mini: m`
 _/|\_
 @|><|@
   ||`,
  },
  nippy: {
    name: 'Nippy cabbage', from: ['bonkchoy', 'iceberg'], hp: 300, color: '#9fe0d0', fam: ['Melee', 'Ice'],
    acts: [{ kind: 'melee', dmg: 30, every: 0.5, slow: 3 }],
    mini: m`
 /\/\/\
 *|><|*
   ||`,
  },
  brawlia: {
    name: 'Brawlia', from: ['bonkchoy', 'stallia'], hp: 300, color: '#e05ac8', fam: ['Melee'],
    acts: [{ kind: 'melee', dmg: 30, every: 0.5, weak: 5 }],
    mini: m`
 (.)(.)
 (O_O)@
  '''' |`,
  },

  // ======================= More fusions ===================================
  iceweed: {
    name: 'Iceweed', from: ['spikeweed', 'iceberg'], hp: 300, color: '#8fd8ff', flat: true, fam: ['Ice'],
    acts: [{ kind: 'ground', dps: 20, slow: 1 }],
    mini: m`

  /\
 <o/\o>`,
  },
  emagnet: {
    name: 'Electro magnet-shroom', from: ['magnet', 'lightning'], hp: 300, color: '#3ff0d0', fam: ['Magnet', 'Shock'],
    acts: [{ kind: 'emagnet', dmg: 20, metal: 80, every: 2, range: 3 }],
    mini: m`
 |'|  |'
 '-..-'
   |_`,
  },
  ninjastar: {
    name: 'Ninja star flower', from: ['bloomerang', 'spikeweed'], hp: 300, color: '#c05ae0', fam: ['Piercing'],
    acts: [{ kind: 'star', dmg: 20, every: 2 }],
    mini: m`
 ._/\_.
 >(--)<
  '\/'`,
  },
  icesnap: {
    name: 'Ice snapdragon', from: ['iceberg', 'snapdragon'], hp: 300, color: '#7fd0ff', fam: ['Ice'],
    acts: [{ kind: 'area', dmg: 20, every: 1.5, slow: 5 }],
    mini: m`
  /\/\
 (o  >*
   ||`,
  },
  cloudreed: {
    name: 'Cloud reed', from: ['lightning', 'moonflower'], hp: 300, color: '#c8d0e0', fam: ['Shock'],
    acts: [{ kind: 'zap', dmg: 20, every: 2, chain: 2, stormy: true }],
    mini: m`
 .~~~.
 (\o O/)
   \/`,
  },

  // ======================= Ultra fusions ==================================
  atmospear: {
    name: 'Atmospear', from: ['powerlime', 'magnut'], extra: 100, hp: 4000, color: '#5fe08a', wall: true, fam: ['Magnet'],
    acts: [{ kind: 'atmos' }],
    mini: m`
 .~~~~~.
 |:/o\:|
 '-\_/-'`,
  },
  // Plant of all trades has TWO recipes (see RECIPES below).
  allTrades: {
    name: 'Plant of all trades', from: ['solarpea', 'explodeonut'], extra: 50, hp: 6000, color: '#c8b450', wall: true, tall: true,
    acts: [{ kind: 'shoot', dmg: 40, every: 2, boom: 40, boomSun: 10 }],
    mini: m`
 ^^^ (@)
 ( .-(o)=
 (_____)`,
  },
  kalestorm: {
    name: 'Kale storm', from: ['cloudreed', 'iceweed'], extra: 75, hp: 300, color: '#6fd07a', fam: ['Ice'],
    acts: [{ kind: 'hail', dmg: 40, every: 5, slow: 5 }],
    mini: m`
 .~~~~.
  ' * '
  (>~<)`,
  },
};

// The family list from zombies.md, for the plants whose family isn't
// written on them above (Torch-wood's lit peas count as Fire; that's
// handled where the pea is lit).
for (const [id, p] of Object.entries(PLANTS)) {
  p.id = id;
  p.fam = p.fam || [];
  p.type = !p.from ? 'base' : p.extra != null ? 'ultra' : 'fusion';
}

// Which plants can hit FLYING zombies (notebook: "Lobbed and Shock
// plants, Bloomerang and its fusions, Cactus, and anything tall").
// Kale storm's hail comes from above, so it counts too.
const AIR_PLANTS = new Set(['bloomerang', 'walandchain', 'ninjastar', 'cactus', 'kalestorm']);
const hitsAir = p => AIR_PLANTS.has(p.id) || p.fam.includes('Lobbed') || p.fam.includes('Shock');

// ---- Fusion recipes -------------------------------------------------------
// The order of the two parents doesn't matter, so the key is the two ids
// sorted: "peashooter+wallnut" -> 'peanut'.
const recipeKey = (a, b) => [a, b].sort().join('+');
const RECIPES = {};
for (const p of Object.values(PLANTS)) if (p.from) RECIPES[recipeKey(...p.from)] = p.id;
// Plant of all trades' second recipe (notebook): Pea-nut + Sunny mine.
RECIPES[recipeKey('peanut', 'sunnymine')] = 'allTrades';

// What does planting `a` onto `b` make? (null if they don't fuse)
const fuseResult = (a, b) => RECIPES[recipeKey(a, b)] || null;

// A plant's total sun: everything that went into it. Base plants have
// their cost; a fusion adds up its parents (plus an ultra's extra).
function totalSun(id) {
  const p = PLANTS[id];
  if (!p.from) return p.cost;
  return totalSun(p.from[0]) + totalSun(p.from[1]) + (p.extra || 0);
}
for (const p of Object.values(PLANTS)) p.total = totalSun(p.id);

const BASE_IDS = Object.values(PLANTS).filter(p => p.type === 'base').map(p => p.id);
const FUSION_IDS = Object.values(PLANTS).filter(p => p.type !== 'base').map(p => p.id);
