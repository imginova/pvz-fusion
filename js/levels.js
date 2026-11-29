/* =====================================================================
   levels.js: the Adventure: every level, in order.

   Each level adds new zombies (`newZ`) and, when you beat it for the
   first time, gives you a new base plant (`reward`). The last level is
   Dr. Zomboss's Zombot.

   How a level's waves are built (see spawnWave in game.js): each wave
   has some "points", and zombies are picked at random from the level's
   pool until the points run out. Every zombie costs points (`cost` in
   zombies.js), so harder zombies mean fewer of them. Later waves and
   later levels have more points. The last wave is a big FLAG wave, and
   long levels have another flag wave in the middle.
   ===================================================================== */

const LEVELS = [
  // The first two levels send zombies down fewer lanes (`lanes`), like
  // PvZ's first levels, while you learn.
  { name: 'The front lawn', waves: 4, newZ: ['basic'], reward: 'sunflower', seeds: ['peashooter'], lanes: [2], sun: 150,
    hint: 'Click Peashooter, then click a tile on the lawn. Click falling sun to collect it.' },
  { name: 'Sunny side up', waves: 5, newZ: ['cone'], reward: 'wallnut', lanes: [1, 2, 3],
    hint: 'Plant a seed on top of another plant to fuse them. Try two of the same!' },
  { name: 'Hard hats', waves: 6, newZ: [], reward: 'potatomine' },
  { name: 'Huge wave', waves: 8, newZ: ['flag'], reward: 'spikeweed',
    hint: 'A flag means a huge wave is coming.' },
  { name: 'Metal heads', waves: 8, newZ: ['bucket', 'imp'], reward: 'magnet' },
  { name: 'Pole position', waves: 9, newZ: ['pole'], reward: 'cabbagepult' },
  { name: 'Knock knock', waves: 9, newZ: ['door'], reward: 'snapdragon' },
  { name: 'Up, up and away', waves: 10, newZ: ['balloon'], reward: 'lightning' },
  { name: 'Game day', waves: 10, newZ: ['football'], reward: 'iceberg' },
  { name: 'From below', waves: 10, newZ: ['digger'], reward: 'bonkchoy' },
  { name: 'Climb and burn', waves: 10, newZ: ['ladder', 'explorer'], reward: 'bloomerang' },
  { name: 'Under cover', waves: 11, newZ: ['parasol', 'pigeonFeeder'], reward: 'stallia' },
  { name: 'Dance party', waves: 11, newZ: ['disco', 'flapjack'], reward: 'moonflower' },
  { name: 'Sneak attack', waves: 11, newZ: ['stealth', 'nacho'], reward: 'buttercup' },
  { name: 'Hot cheese', waves: 12, newZ: ['magma'], reward: 'aloe', yeti: true },
  { name: 'Buzz and bang', waves: 12, newZ: ['buzzbox', 'hammer'], yeti: true },
  { name: 'Kongfu world', waves: 12, newZ: ['gong', 'qigong'], yeti: true },
  { name: 'Market day', waves: 12, newZ: ['drinker', 'cart'], yeti: true },
  { name: 'Big top', waves: 12, newZ: ['magician', 'redboy'], yeti: true },
  { name: 'Giants', waves: 12, newZ: ['guardian', 'garg'], yeti: true },
  { name: 'Slow and slimy', waves: 12, newZ: ['snail'], yeti: true },
  { name: 'Everything at once', waves: 14, newZ: [], yeti: true },
  // The boss fight gives lots of sun (it starts with 800 and sun falls
  // every 4 s), since zombies keep dropping in from the start.
  { name: "Dr. Zomboss's Zombot", boss: true, newZ: ['zombot'], sun: 800, skyEvery: 4,
    hint: 'Ice puts out his fireballs, fire melts his iceballs. Keep the back two columns clear of anything you need!' },
];

// Every zombie that has been introduced by level i (counting level i).
function poolFor(i) {
  const pool = [];
  for (let k = 0; k <= i; k++) for (const id of LEVELS[k].newZ) if (id !== 'zombot') pool.push(id);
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

// Seed slots grow as you go.
const slotsFor = i => i < 8 ? SLOTS_START : i < 14 ? SLOTS_START + 1 : SLOTS_START + 2;

// The plants you own when you start level i: Peashooter plus every
// reward of the levels before it.
function plantsBefore(i) {
  const owned = ['peashooter'];
  for (let k = 0; k < i; k++) if (LEVELS[k].reward) owned.push(LEVELS[k].reward);
  return owned;
}
