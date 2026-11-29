/* =====================================================================
   config.js: the tuning numbers. MOST BALANCE CHANGES HAPPEN HERE.

   A plant's or zombie's own numbers (cost, toughness, damage) live with
   it in plants.js and zombies.js, copied from the design notebook. This
   file has the numbers for the game as a whole.
   ===================================================================== */

// ---- The lawn -----------------------------------------------------------
const ROWS = 5;            // lanes, top to bottom
const COLS = 9;            // tiles in each lane, left (your house) to right

// ---- Sun ------------------------------------------------------------------
// Sun at the start and from the sky were raised (50 -> 100, every 9 s ->
// every 7 s) after a test bot kept running out of sun in the first waves.
const SUN_START = 100;     // sun at the start of a normal level
const SKY_SUN = 25;        // how much one falling sun is worth
const SKY_SUN_EVERY = 7;   // seconds between suns falling from the sky
const SUN_LIFE = 12;       // seconds a sun stays on the lawn before fading
const SUN_MAX = 9990;      // the counter never goes above this

// ---- Recharge (the wait before you can plant the same seed again) -------
// From the notebook's stat key.
const RECHARGE = { fast: 7.5, medium: 20, slow: 30, vslow: 50 };

// ---- Zombie speeds, in tiles per second ----------------------------------
// "Normal" is about 1 tile every 5 s (notebook); Slow and Fast are guesses.
const SPEED = { slow: 1 / 8, normal: 1 / 5, fast: 1 / 2.5 };
const BITE = 100;          // toughness a zombie bite takes per second

// ---- Status effects ---------------------------------------------------------
const SLOW_MULT = 0.5;     // slowed zombies move and bite at half speed
const WEAK_BITE = 0.5;     // weakened zombies (Stallia, goo) bite at half strength
const WEAK_TAKE = 1.5;     // ... and take 50% more damage
const WEAK_TO_MULT = 2;    // a zombie's "Weak to" family does double damage

// ---- Tools -------------------------------------------------------------------
// The glove picks up a plant and moves it: to an empty tile, or onto
// another plant to fuse them (that's how ultra fusions are made).
// The cooldown is a guess so the glove isn't used to dodge every bite.
const GLOVE_COOLDOWN = 10;

// Lawn mowers: one per lane. The first zombie to reach your house in that
// lane sets it off, and it clears the whole lane. Each mower works once a
// level. They aren't in the notebook: set this to false to play without.
const MOWERS = true;

// ---- Waves -------------------------------------------------------------------
const FIRST_WAVE = 25;     // seconds before the first zombies come
const WAVE_GAP = 30;       // seconds between waves (sooner if the lawn is clear)
const CLEAR_GAP = 5;       // the wait for the next wave once the lawn is clear
const FLAG_MULT = 2;       // a flag wave has this many times the zombies
const YETI_CHANCE = 0.3;   // chance a Treasure Yeti visits a level it can be in

// ---- Seed slots: how many seeds you can bring into a level ----------------
// Grows as you go (see slotsFor in levels.js).
const SLOTS_START = 6;
