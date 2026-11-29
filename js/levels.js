/* =====================================================================
   levels.js: the Adventure: the areas and every level, in order.

   The Adventure goes through 5 AREAS (Day, Night, Pool, Fog, Roof), like
   PvZ's. Each area changes the rules a little (see AREAS below).

   Each level adds new zombies (`newZ`) and, when you beat it for the
   first time, gives you a new base plant (`reward`). Rewards come just
   BEFORE the zombies they answer (owner's choice, 2026-11-29): for
   example Cabbage-pult is won in level 4, before Screen Door and Balloon
   Zombies turn up in level 5. The last level is Dr. Zomboss's Zombot.

   How a level's waves are built (see spawnWave in game.js): each wave
   has some "points", and zombies are picked at random from the level's
   pool until the points run out. Every zombie costs points (`cost` in
   zombies.js), so harder zombies mean fewer of them. Later waves and
   later levels have more points. The last wave is a big FLAG wave, and
   long levels have another flag wave in the middle.
   ===================================================================== */

// ---- Areas ----------------------------------------------------------------
//   rows     lanes on the lawn (the pool and fog have 6, like PvZ)
//   water    which lanes are water: plants there need a Lily Pad under
//            them, and only swimming zombies use them
//   night    no sun falls from the sky (you start with more: NIGHT_SUN)
//   fog      how many columns on the right are hidden by fog
//   roof     every plant needs a Flower Pot under it
const AREAS = {
  day:   { name: 'Day', rows: 5 },
  night: { name: 'Night', rows: 5, night: true },
  pool:  { name: 'Pool', rows: 6, water: [2, 3] },
  fog:   { name: 'Fog', rows: 6, water: [2, 3], night: true, fog: 4 },
  roof:  { name: 'Roof', rows: 5, roof: true },
};
// Extra sun at the start of a night level, since none falls. A test bot
// lost almost every night level with +50; with +300 (400 in all) night
// levels were about as hard for it as day levels.
const NIGHT_SUN = 300;

const LEVELS = [
  // ---- Day ----
  // The first two levels send zombies down fewer lanes (`lanes`), like
  // PvZ's first levels, while you learn.
  { area: 'day', name: 'The front lawn', waves: 4, newZ: ['basic'], reward: 'sunflower', seeds: ['peashooter'], lanes: [2], sun: 150,
    hint: 'Click Peashooter, then click a tile on the lawn. Click falling sun to collect it.' },
  { area: 'day', name: 'Sunny side up', waves: 5, newZ: ['cone'], reward: 'wallnut', lanes: [1, 2, 3],
    hint: 'Plant a seed on top of another plant to fuse them. Try two of the same!' },
  { area: 'day', name: 'Huge wave', waves: 6, newZ: ['flag', 'imp'], reward: 'potatomine',
    hint: 'A flag means a huge wave is coming.' },
  { area: 'day', name: 'Metal heads', waves: 8, newZ: ['bucket', 'pole'], reward: 'cabbagepult' },
  { area: 'day', name: 'Up and over', waves: 8, newZ: ['door', 'balloon'], reward: 'magnet' },
  { area: 'day', name: 'Game day', waves: 9, newZ: ['football'], reward: 'iceberg' },
  // ---- Night ----
  { area: 'night', name: 'Lights out', waves: 9, newZ: ['newspaper', 'explorer', 'parasol'], reward: 'snapdragon',
    hint: 'No sun falls at night, so you start with extra. Spend some on Sunflowers first!' },
  { area: 'night', name: 'Dance in the dark', waves: 10, newZ: ['stealth', 'disco'], reward: 'bonkchoy' },
  { area: 'night', name: 'Dig and bang', waves: 10, newZ: ['digger', 'gong'], reward: 'lightning' },
  { area: 'night', name: 'Pans and pigeons', waves: 10, newZ: ['flapjack', 'pigeonFeeder'], reward: 'moonflower' },
  { area: 'night', name: 'Hammer time', waves: 10, newZ: ['hammer', 'nacho'], reward: 'lilypad' },
  // ---- Pool ----
  { area: 'pool', name: 'Pool party', waves: 10, newZ: ['ducky', 'snorkel'], reward: 'spikeweed',
    hint: 'The middle two lanes are water. Plant a Lily Pad there first, then plant on top of it.' },
  { area: 'pool', name: 'Splash and slide', waves: 11, newZ: ['dolphin', 'zomboni'], reward: 'bloomerang', yeti: true,
    hint: 'The Zomboni leaves ice you can\'t plant on. Spikeweed pops its tires!' },
  { area: 'pool', name: 'Bobsleds and bees', waves: 11, newZ: ['bobsled', 'buzzbox'], reward: 'stallia', yeti: true },
  { area: 'pool', name: 'Market day', waves: 11, newZ: ['drinker', 'cart'], reward: 'buttercup', yeti: true },
  { area: 'pool', name: 'Hot cheese', waves: 12, newZ: ['magma', 'qigong'], reward: 'plantern', yeti: true },
  // ---- Fog ----
  { area: 'fog', name: 'Into the fog', waves: 12, newZ: ['pogo', 'jackbox'], reward: 'aloe', yeti: true,
    hint: 'Fog hides zombies on the right, but your plants still hit them. A Plantern clears the fog around it.' },
  { area: 'fog', name: 'Big top', waves: 12, newZ: ['magician', 'redboy'], yeti: true },
  { area: 'fog', name: 'Shields up', waves: 12, newZ: ['guardian', 'ladder'], reward: 'flowerpot', yeti: true },
  // ---- Roof ----
  { area: 'roof', name: 'Up on the roof', waves: 12, newZ: ['bungee', 'catapult'], yeti: true,
    hint: 'Every plant on the roof needs a Flower Pot under it.' },
  { area: 'roof', name: 'Giants', waves: 12, newZ: ['garg', 'snail'], yeti: true },
  { area: 'roof', name: 'Everything at once', waves: 14, newZ: [], yeti: true },
  // The boss fight gives lots of sun (it starts with 800 and sun falls
  // every 4 s), since zombies keep dropping in from the start.
  { area: 'roof', name: "Dr. Zomboss's Zombot", boss: true, newZ: ['zombot'], sun: 800, skyEvery: 4,
    hint: 'Ice puts out his fireballs, fire melts his iceballs. Keep the back two columns clear of anything you need!' },
];

// Can this zombie appear in this area? Swimmers need water, bobsleds
// need a Zomboni's ice (so water areas, where Zombonis come), and
// diggers can't dig through a roof.
function fitsArea(id, area) {
  const z = ZOMBIES[id];
  if (z.swims === 'only' && !area.water) return false;
  if (id === 'bobsled' && !area.water) return false;
  if (id === 'digger' && area.roof) return false;
  return true;
}

// Every zombie that has been introduced by level i (counting level i)
// and can appear in that level's area.
function poolFor(i) {
  const area = AREAS[LEVELS[i].area];
  const pool = [];
  for (let k = 0; k <= i; k++) for (const id of LEVELS[k].newZ) if (id !== 'zombot' && fitsArea(id, area)) pool.push(id);
  return pool;
}

// How likely each zombie is to be picked in level i: the level's new
// zombies 3x, the previous level's 2x, older ones 1x.
function weightsFor(i) {
  const w = {};
  for (const id of poolFor(i)) w[id] = 1;
  if (i > 0) for (const id of LEVELS[i - 1].newZ) if (w[id]) w[id] = 2;
  for (const id of LEVELS[i].newZ) if (w[id]) w[id] = 3;
  return w;
}

// Points for wave w (1, 2, 3...) of level i. These are first guesses,
// eased once after a test bot lost most levels.
const wavePoints = (i, w) => 1 + i * 0.2 + w * (0.3 + i * 0.035);

// Seed slots grow as you go: 6, then 7 from level 7 (Night), 8 from
// level 12 (Pool, where a Lily Pad takes a slot) and 9 from level 17.
const slotsFor = i => SLOTS_START + (i >= 6) + (i >= 11) + (i >= 16);

// The plants you own when you start level i: Peashooter plus every
// reward of the levels before it.
function plantsBefore(i) {
  const owned = ['peashooter'];
  for (let k = 0; k < i; k++) if (LEVELS[k].reward) owned.push(LEVELS[k].reward);
  return owned;
}
