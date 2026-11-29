/* =====================================================================
   zombies.js: every zombie and its numbers, from zombies.md.

   Each zombie has:
     name     must match its zombies.md heading (the almanac reads its
              big picture and card from there)
     hp       toughness of the zombie itself
     armor    worn on it (cone, bucket, helmet): soaks up EVERY kind of
              hit first. metal: true means magnets can pull it off.
     shield   carried in front (screen door, ladder, bronze shield):
              soaks up only the kinds of shot listed in `blocks`.
              Everything else goes past it.
     speed    slow, normal or fast (tiles per second in config.js)
     weak     a plant family that does double damage to it
     kind     its special ability; game.js has the rules for each kind
     flying   floats over plants (only some plants can hit it)
     bird     a small flier that lands on the first plant and pecks it
     swims    'only' = it only goes in water lanes (Pool and Fog)
     vehicle  flattens any plant it reaches; Spikeweed pops its tires
     cost     how many "points" it uses up in a wave (harder = more)
     mini     its small lawn picture (facing left, toward your house)
     color    its main color; hat colors the top line (cones, buckets)
   ===================================================================== */

const SKIN = '#a8bfa0';    // zombie green-grey

const ZOMBIES = {
  // ======================= Basic zombies ==================================
  basic: {
    name: 'Basic Zombie', hp: 200, speed: 'normal', cost: 1, color: SKIN,
    mini: m`
  .-.
 (x o)
 -/#|
  / \ `,
  },
  cone: {
    name: 'Conehead Zombie', hp: 200, armor: { hp: 370, name: 'cone' }, speed: 'normal', cost: 2,
    color: SKIN, hat: '#ff9a3c',
    mini: m`
  /^\
 (x o)
 -/#|
  / \ `,
  },
  bucket: {
    name: 'Buckethead Zombie', hp: 200, armor: { hp: 1100, metal: true, name: 'bucket' }, speed: 'normal', cost: 4,
    color: SKIN, hat: '#b8c2cc',
    mini: m`
  [=]
 (x o)
 -/#|
  / \ `,
  },
  flag: {
    name: 'Flag Zombie', hp: 200, speed: 'normal', cost: 1, color: SKIN, hat: '#ff5a5a',
    mini: m`
  .-. |>
 (x o)|
 -/#|-|
  / \ `,
  },
  imp: {
    name: 'Imp', hp: 150, speed: 'fast', cost: 1, color: '#b8cfa8',
    mini: m`

  .-.
 (xo)
 /||\ `,
  },

  // ======================= Special zombies ================================
  pole: {
    name: 'Pole Vaulting Zombie', hp: 500, speed: 'fast', kind: 'vault', cost: 3, color: '#d8aa74',
    mini: m`
  .-.
 (x o)
 =/#|==
  / \ `,
  },
  door: {
    name: 'Screen Door Zombie', hp: 200, shield: { hp: 1100, metal: true, blocks: ['straight'], name: 'door' },
    speed: 'normal', cost: 4, color: SKIN,
    mini: m`
 #.-.
 #(x o)
 #/#|
 # / \ `,
  },
  football: {
    name: 'Football Zombie', hp: 200, armor: { hp: 1400, metal: true, name: 'helmet' }, speed: 'fast', cost: 6,
    color: '#ff6a5a',
    mini: m`
  .=.
 [x o]
 -[##]
  / \ `,
  },
  ladder: {
    name: 'Ladder Zombie', hp: 500, shield: { hp: 500, metal: true, blocks: ['straight'], name: 'ladder' },
    speed: 'normal', kind: 'ladder', cost: 4, color: SKIN,
    mini: m`
 H.-.
 H(x o)
 H/#|
 H / \ `,
  },
  balloon: {
    name: 'Balloon Zombie', hp: 200, speed: 'normal', kind: 'balloon', flying: true, cost: 3,
    color: SKIN, hat: '#ff6a8a',
    mini: m`
  (O)
   |
 (x o)
 -/#|`,
  },
  digger: {
    name: 'Digger Zombie', hp: 300, speed: 'normal', kind: 'digger', weak: 'Melee', cost: 3, color: '#c8b078',
    mini: m`
  .*.
 (x o)
 T/#|
  / \ `,
  },
  parasol: {
    name: 'Parasol Zombie', hp: 500, speed: 'normal', kind: 'parasol', cost: 3, color: SKIN, hat: '#ff9ad0',
    mini: m`
 /~~~\
  |.-.
  (x o)
 -/#|`,
  },
  explorer: {
    name: 'Explorer Zombie', hp: 300, speed: 'normal', kind: 'explorer', cost: 3, color: '#d8c890', hat: '#ff8a3c',
    mini: m`
 ) .-.
 (#x o)
 |-/#|
   / \ `,
  },
  disco: {
    name: 'Disco Zombie', hp: 500, speed: 'normal', kind: 'disco', cost: 5, color: '#e0a0ff',
    mini: m`
 @@@@
 (x o)
 \/**\/
  / \ `,
  },
  dancer: {
    name: 'Backup Dancer', hp: 200, speed: 'normal', cost: 1, color: '#c8a0e0', hidden: true,
    mini: m`
  ~~
 (x o)
 \/#\/
  / \ `,
  },
  pigeonFeeder: {
    name: 'Pigeon Feeder Zombie', hp: 300, speed: 'normal', kind: 'pigeons', cost: 3, color: SKIN,
    mini: m`
  .-.
 (x o)
 ./#|o
  / \ `,
  },
  pigeon: {
    name: 'Zombie Pigeon', hp: 50, speed: 'fast', flying: true, bird: true, cost: 1, color: '#c0c8d0', hidden: true,
    mini: m`


  <v'`,
  },
  stealth: {
    name: 'Stealth Imp', hp: 150, speed: 'fast', kind: 'stealth', cost: 3, color: '#8090a0',
    mini: m`

  ..
 :OO:
 ': :'`,
  },
  flapjack: {
    name: 'Flapjack Zombie', hp: 700, speed: 'normal', kind: 'flapjack', weak: 'Shock', cost: 4, color: '#e0c890',
    mini: m`
  .-.
 (x o)
 O=/#|
  / \ `,
  },
  nacho: {
    name: 'Nacho-Naut Imp', hp: 300, speed: 'normal', kind: 'nacho', flying: true, weak: 'Ice', cost: 4, color: '#ffc040',
    mini: m`

  .-.
 [x o]
 ~~[]~`,
  },
  magma: {
    name: 'Magma Zombie', hp: 200, armor: { hp: 2200, name: 'hot cheese' }, speed: 'normal', weak: 'Ice', bite: 200,
    cost: 7, color: '#ff7040',
    mini: m`
 .~~~.
 (x o)
 ~/#|~
  / \ `,
  },
  yeti: {
    name: 'Treasure Yeti', hp: 1500, speed: 'normal', kind: 'yeti', cost: 0, color: '#d8f0ff',
    mini: m`
 .wWw.
 (o o)
 W\==/W
  W  W`,
  },
  buzzbox: {
    name: 'Buzz-Box', hp: 1500, speed: 'slow', kind: 'buzzbox', cost: 6, color: SKIN, hat: '#ffd040',
    mini: m`
 *[::]*
 (x o)
 */#|
  / \ `,
  },
  bee: {
    name: 'ZomBee', hp: 50, speed: 'fast', flying: true, bird: true, cost: 1, color: '#ffd040', hidden: true,
    mini: m`


  >*<`,
  },

  // ======================= Obscure zombies ================================
  gong: {
    name: 'Gong Zombie', hp: 600, speed: 'slow', kind: 'gong', cost: 4, color: SKIN, hat: '#ffc040',
    mini: m`
  .-.(O)
 (x o)|
 -/#|-'
  / \ `,
  },
  exploder: {
    name: 'Exploding Zombie', hp: 200, speed: 'normal', kind: 'exploder', cost: 1, color: '#ff8060', hidden: true,
    mini: m`
  .-.*
 (x o)
 -/!|
  / \ `,
  },
  qigong: {
    name: 'Qigong Zombie', hp: 600, speed: 'normal', kind: 'qigong', cost: 4, color: '#a0d0b0',
    mini: m`
  .-.
 (- -)
 (((/|
  / \ `,
  },
  drinker: {
    name: 'Drinking Zombie', hp: 600, speed: 'normal', kind: 'drinker', cost: 4, color: SKIN,
    mini: m`
  .-.
 (x o)[]
 -/#|
  / \ `,
  },
  cart: {
    name: 'Cart Hawker', hp: 600, speed: 'slow', kind: 'cart', cost: 4, color: SKIN,
    mini: m`
  .-. ___
 (x o)|@@|
 -/#|-o--o
  / \ `,
  },
  piggy: {
    name: 'Zombie Piggy', hp: 90, speed: 'fast', kind: 'piggy', cost: 1, color: '#ffa0b0', hidden: true,
    mini: m`


 @(oo)
  ^^`,
  },
  hammer: {
    name: 'Hammer Zombie', hp: 600, speed: 'normal', kind: 'hammer', weak: 'Fire', cost: 4, color: SKIN,
    mini: m`
  .-.
 (x o)
 @=/#|
  / \ `,
  },
  magician: {
    name: 'Magician Zombie', hp: 555, speed: 'normal', kind: 'magician', cost: 4, color: SKIN, hat: '#b080ff',
    mini: m`
  [_]
 (x o)
 */#|
  / \ `,
  },
  dove: {
    name: 'Zombie Dove', hp: 50, speed: 'fast', flying: true, bird: true, cost: 1, color: '#f0f0f0', hidden: true,
    mini: m`


  <v)`,
  },
  redboy: {
    name: 'Red Boy Imp', hp: 800, speed: 'normal', kind: 'redboy', weak: 'Ice', cost: 5, color: '#ff5a4a',
    mini: m`

  ,^,
 (o x)
 /||\*`,
  },
  guardian: {
    name: 'Shield Guardian Zombie', hp: 200, shield: { hp: 1500, metal: true, blocks: ['straight', 'lob'], name: 'shield' },
    speed: 'slow', cost: 6, color: SKIN,
    mini: m`
 +-+.-.
 |B|(xo)
 |_|/#|
   / \ `,
  },

  // ======================= Big zombies ====================================
  garg: {
    name: 'Gargantuar', hp: 3000, speed: 'slow', kind: 'garg', cost: 10, color: '#98b088',
    mini: m`
   (xo)
 .'||'.
 (O  X)
 H/||\ `,
  },
  snail: {
    name: 'Es-Garg-ot', hp: 4000, speed: 'slow', kind: 'snail', weak: 'Fire', cost: 10, color: '#c8b0e0',
    mini: m`
  .--.
 ( @@ )
 (xo)--'
 ~~~~~~~`,
  },

  // ======================= Area zombies ===================================
  // Official PvZ zombies added with the Night, Pool, Fog and Roof areas.
  // Their numbers are guesses based on PvZ.
  newspaper: {
    name: 'Newspaper Zombie', hp: 200, armor: { hp: 150, name: 'newspaper' }, speed: 'normal', kind: 'newspaper',
    cost: 2, color: SKIN,
    mini: m`
  .-.
 (x o)
 [##]|
  / \ `,
  },
  ducky: {
    name: 'Ducky Tube Zombie', hp: 200, speed: 'normal', swims: 'only', cost: 1, color: SKIN, foot: '#ffd040',
    mini: m`

  .-.
 (x o)
 (@@@)`,
  },
  snorkel: {
    name: 'Snorkel Zombie', hp: 300, speed: 'normal', kind: 'snorkel', swims: 'only', cost: 3, color: '#90c8b0',
    mini: m`

  .-.o
 (x o)|
 ~~~~~~`,
  },
  dolphin: {
    name: 'Dolphin Rider Zombie', hp: 500, speed: 'fast', kind: 'vault', swims: 'only', cost: 4, color: SKIN, foot: '#7fb0ff',
    mini: m`
  .-.
 (x o)
 /#|_
 <====>`,
  },
  zomboni: {
    name: 'Zomboni', hp: 1350, speed: 'slow', kind: 'zomboni', vehicle: true, cost: 6, color: '#b8d8f0',
    mini: m`
  .-.___
 (x o)  |
 [=====]|
 (O)  (O)`,
  },
  bobsled: {
    name: 'Bobsled Team', hp: 600, speed: 'fast', kind: 'bobsled', vehicle: true, cost: 4, color: '#c8d8ff',
    mini: m`

 .-..-..-.
 (x)(x)(x)
 \_______/=`,
  },
  bobsledder: {
    name: 'Bobsled Zombie', hp: 200, speed: 'normal', cost: 1, color: SKIN, hidden: true,
    mini: m`
  .=.
 (x o)
 -/#|
  / \ `,
  },
  jackbox: {
    name: 'Jack-in-the-Box Zombie', hp: 500, speed: 'normal', kind: 'jack', cost: 4, color: '#e0b0ff',
    mini: m`
  .-. _
 (x o)[?]
 -/#|-'
  / \ `,
  },
  pogo: {
    name: 'Pogo Zombie', hp: 500, speed: 'fast', kind: 'pogo', cost: 4, color: SKIN,
    mini: m`
  .-.
 (x o)
 -/#|
   |)`,
  },
  bungee: {
    name: 'Bungee Zombie', hp: 450, speed: 'normal', kind: 'bungee', cost: 3, color: '#c8e0a0',
    mini: m`
   |
  .-.
 (x o)
 \/#\/`,
  },
  catapult: {
    name: 'Catapult Zombie', hp: 650, speed: 'slow', kind: 'catapult', vehicle: true, cost: 5, color: '#d8b080',
    mini: m`
     @
  .-./
 (xo)=\__
 (O)--(O)`,
  },

  // ======================= Boss ==========================================
  zombot: {
    name: "Dr. Zomboss's Zombot", hp: 20000, speed: 'slow', kind: 'boss', cost: 0, color: '#c0c8d8',
    mini: m`
 .___.
 [o x]
 |vvv|
 /| |\ `,
  },
};

for (const [id, z] of Object.entries(ZOMBIES)) z.id = id;
