# PvZ Fusion (working title)

A Plants vs. Zombies fan game where two plants can be **fused** into a new one. Everything is drawn in ASCII art. This folder holds the design notebook (every plant's picture and stat card) and the game itself. The plants here are the set for the game's first update.

- [plants/base.md](plants/base.md): the base plants (the ones you can plant on their own)
- [plants/fusions.md](plants/fusions.md): fusions of two base plants
- [plants/ultra.md](plants/ultra.md): ultra fusions (a fusion fused with another fusion)
- [zombies.md](zombies.md): the zombie roster, the plant families and how zombies make fusing worth it

## Playing the game

Play it online at https://imginova.github.io/pvz-fusion/, or double-click `index.html` to play it in your browser. There's nothing to install.

- **Adventure:** 23 levels in 5 areas. Each level adds new zombies, and beating a level for the first time gives you a new base plant, always just before the zombies it's good against. Level 23 is Dr. Zomboss's Zombot.
  - **Day** (levels 1-6): the front lawn.
  - **Night** (7-11): no sun falls from the sky, so you start with extra.
  - **Pool** (12-16): 6 lanes; the middle two are water, where plants need a **Lily Pad** under them.
  - **Fog** (17-19): the pool at night, with fog hiding zombies on the right. A **Plantern** clears it.
  - **Roof** (20-23): every plant needs a **Flower Pot** under it.
- **Fusing:** plant a seed on top of a plant that's already there. If the two fuse, they turn into the fusion. If they don't, nothing is spent. You find fusions by trying, and each one you find goes into the **Almanac** with its card from this notebook.
- **Ultra fusions:** pick up a fusion with the **Glove** and drop it on another fusion.
- Your progress (levels, found fusions, met zombies) is saved in the browser.

### How the game's files are split

| File | Its job |
|---|---|
| `index.html` | The page's structure: the screens, buttons and empty boxes |
| `style.css` | How everything looks: colors, fonts, the lawn's size |
| `js/helpers.js` | Small tools every file uses (saving, random numbers) |
| `js/config.js` | Tuning numbers for the whole game (sun, speeds, waves). **Most balance changes go here** |
| `js/plants.js` | Every plant's numbers, lawn picture and fusion recipe |
| `js/zombies.js` | Every zombie's numbers and lawn picture |
| `js/cards.js` | The almanac cards, **made from this notebook** by `tools/make-cards.ps1` |
| `js/levels.js` | The levels: their zombies, rewards and wave sizes |
| `js/sound.js` | The sounds, made in code |
| `js/game.js` | The rules: planting, fusing, what every plant and zombie does |
| `js/render.js` | Draws the lawn |
| `js/screens.js` | The title, level list, seed picking, almanac, win and lose screens |
| `js/input.js` | Clicks and keys |
| `js/main.js` | The game loop and start-up |

**When a card in the notebook changes,** update the plant's or zombie's numbers in `js/plants.js` or `js/zombies.js` too, then run this in the project folder to copy the new pictures and text into the almanac:

```powershell
powershell -ExecutionPolicy Bypass -File tools\make-cards.ps1
```

## Who draws what

- **Plants that already exist in an official PvZ game other than PvZ3: Evolved:** Claude draws them in ASCII from how they look in the games.
- **Everything else (new plants, and PvZ3: Evolved designs):** the owner draws them, and Claude turns the drawing into ASCII. Until then the card says *Waiting for your drawing*.
- **Sometimes the owner points at an existing design instead** (for example a PvZ3: Evolved plant, or a PvZ Fusion plant). Claude looks it up and draws that. Only the look is borrowed: the abilities and stats stay the owner's.

## How fusing works (first idea, can change)

- Plant one parent, then plant the other parent **on top of it**. They fuse into the new plant.
- You pay each parent's normal sun cost and wait for each parent's own recharge, so a fusion's **total sun** is the two parents added together.
- An **ultra fusion** works the same way, using two fusions as the parents, and also costs some extra sun (it's on each recipe).

## Stat key

| Stat | What it means |
|---|---|
| **Sun** | Cost to plant it |
| **Recharge** | Wait before you can plant another: Fast 7.5 s, Medium 20 s, Slow 30 s, Very slow 50 s |
| **Toughness** | How much damage it takes before it's eaten. Most plants 300, walls 4000. A zombie bite does 100 per second |
| **Damage** | Per hit. A basic zombie has 200 toughness (10 peas) |
| **Range** | Where it can hit |
| **Ability** | What makes it special |

## Recipe list

| Fusion | Made from | Look |
|---|---|---|
| Repeater | Peashooter + Peashooter | official |
| Solar pea | Peashooter + Sunflower | official (PvZ3: Evolved) |
| Pea-nut | Peashooter + Wall-nut | official (PvZ Heroes) |
| Cactus | Spikeweed + Peashooter | official |
| Scrap-shooter | Magnet-shroom + Peashooter | your drawing |
| Snow pea | Peashooter + Iceberg Lettuce | official |
| Fire pea | Peashooter + Snapdragon | official (Fire Peashooter) |
| Shadow pea | Moonflower + Peashooter | official (Shadow Peashooter) |
| Goo pea | Stallia + Peashooter | official (Goo Peashooter) |
| Electric pea | Peashooter + Lightning Reed | official (Electric Peashooter, PvZ3) |
| Twin sunflower | Sunflower + Sunflower | official |
| Sun-nut | Sunflower + Wall-nut | PvZ Fusion's Sun-nut |
| Sunny mine | Potato Mine + Sunflower | official (Golden Yukon, PvZ3: Evolved) |
| Solar flare | Sunflower + Snapdragon | your drawing |
| Power lime | Sunflower + Lightning Reed | your drawing |
| Tall-nut | Wall-nut + Wall-nut | official |
| Explode-o-nut | Wall-nut + Potato Mine | official |
| Mag-nut | Magnet-shroom + Wall-nut | your drawing |
| Endurian | Wall-nut + Spikeweed | official |
| Wal and chain | Bloomerang + Wall-nut | your drawing |
| Macadamia | Moonflower + Wall-nut | official (Murkadamia Nut, PvZ2) |
| Heal-nut | Aloe + Wall-nut | your drawing |
| Torch-wood | Wall-nut + Snapdragon | official (Torchwood) |
| Mine pult | Potato Mine + Cabbage-pult | official (Tater-pult, PvZ3: Evolved) |
| Bulk lobber | Cabbage-pult + Cabbage-pult | your drawing |
| Kernel pult | Buttercup + Cabbage-pult | official (Kernel-pult) |
| Pepper pult | Snapdragon + Cabbage-pult | official (Pepper-pult) |
| Cold slaw | Iceberg Lettuce + Cabbage-pult | official (PvZ3: Evolved) |
| Beat choy | Bonk Choy + Bonk Choy | official (PvZ3: Evolved) |
| Buz choy | Bonk Choy + Lightning Reed | official (Buzz Choy, PvZ3: Evolved) |
| Nippy cabbage | Bonk Choy + Iceberg Lettuce | official (PvZ3: Evolved) |
| Brawlia | Bonk Choy + Stallia | your drawing |
| Iceweed | Spikeweed + Iceberg Lettuce | official (PvZ2 and PvZ3: Evolved) |
| Electro magnet-shroom | Magnet-shroom + Lightning Reed | your drawing |
| Ninja star flower | Bloomerang + Spikeweed | your drawing |
| Ice snapdragon | Iceberg Lettuce + Snapdragon | official (Cold Snapdragon) |
| Cloud reed | Lightning Reed + Moonflower | your drawing |
| **Atmospear** (ultra) | Power lime + Mag-nut + 100 sun | your drawing |
| **Plant of all trades** (ultra) | Solar pea + Explode-o-nut + 50 sun, or Pea-nut + Sunny mine + 50 sun | your drawing |
| **Kale storm** (ultra) | Cloud reed + Iceweed + 75 sun | official (Kalestorm, pre-2021 PvZ3) |

## Open questions

- Stats marked *(guess)* were filled in by Claude and are up to the owner.
- The game's whole-game numbers (sun from the sky, wave sizes, how fast zombies walk, the boss fight) are first guesses, tested only by a simple bot. The lawn mowers aren't in the notebook either: `MOWERS` in `js/config.js` turns them off.
