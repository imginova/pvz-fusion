/* =====================================================================
   cards.js: MADE BY tools/make-cards.ps1, don't edit it by hand.

   Every plant's and zombie's big picture and card text, copied from the
   design notebook (plants/*.md and zombies.md) for the almanac. Change
   the notebook, then run the script again.
   ===================================================================== */

const CARDS = {
    "Peashooter":  {
                       "text":  [
                                    "Sun: 100 · Recharge: Fast",
                                    "Toughness: 300 · Damage: 20 per pea",
                                    "Range: its whole lane, straight ahead",
                                    "Ability: shoots a pea about every 1.5 s",
                                    "Fuses into: Repeater, Solar pea, Pea-nut, Cactus, Scrap-shooter, Snow pea, Fire pea, Goo pea, Shadow pea, Electric pea"
                                ],
                       "art":  [
                                   "     ____",
                                   "    /    \\____",
                                   "   |  ()  ____)   o",
                                   "    \\____/",
                                   "       ||",
                                   "    \\  ||  /",
                                   "     \\_||_/"
                               ]
                   },
    "Sunflower":  {
                      "text":  [
                                   "Sun: 50 · Recharge: Fast",
                                   "Toughness: 300 · Damage: none",
                                   "Ability: makes 25 sun every 24 s",
                                   "Fuses into: Solar pea, Twin sunflower, Sun-nut, Sunny mine, Solar flare, Power lime"
                               ],
                      "art":  [
                                  "      \\ | /",
                                  "    .-\u0027\u0027\u0027\u0027\u0027-.",
                                  "  -- ( ^ ^ ) --",
                                  "    \u0027-.___.-\u0027",
                                  "      / | \\",
                                  "       ||",
                                  "    \\  ||  /",
                                  "     \\_||_/"
                              ]
                  },
    "Wall-nut":  {
                     "text":  [
                                  "Sun: 50 · Recharge: Slow",
                                  "Toughness: 4000 · Damage: none",
                                  "Ability: a wall that zombies have to eat through",
                                  "Fuses into: Pea-nut, Sun-nut, Tall-nut, Explode-o-nut, Mag-nut, Endurian, Wal and chain, Macadamia, Heal-nut, Torch-wood"
                              ],
                     "art":  [
                                 "     _______",
                                 "    /       \\",
                                 "   |  o   o  |",
                                 "   |         |",
                                 "   |   ___   |",
                                 "   |         |",
                                 "    \\_______/"
                             ]
                 },
    "Potato Mine":  {
                        "text":  [
                                     "Sun: 25 · Recharge: Slow",
                                     "Toughness: 300 · Damage: 1800 to everything on its tile",
                                     "Ability: takes 15 s to arm (pops up, light blinks), then blows up the first zombie that steps on it. Used up after one blast",
                                     "Fuses into: Sunny mine, Explode-o-nut, Mine pult"
                                 ],
                        "art":  [
                                    "        (*)",
                                    "         |",
                                    "      .-\u0027\u0027\u0027-.",
                                    "     ( o   o )",
                                    "  ~~~~~~~~~~~~~~~"
                                ]
                    },
    "Spikeweed":  {
                      "text":  [
                                   "Sun: 75 · Recharge: Fast",
                                   "Toughness: can\u0027t be eaten · Damage: 20 per second to anything standing on it",
                                   "Ability: zombies walk right over it and get hurt; pops car and vehicle tires (guess)",
                                   "Fuses into: Cactus, Endurian, Iceweed, Ninja star flower"
                               ],
                      "art":  [
                                  "   /\\  /\\  /\\  /\\",
                                  "  /  \\/  \\/  \\/  \\",
                                  " ~~~~~~~~~~~~~~~~~~"
                              ]
                  },
    "Magnet-shroom":  {
                          "text":  [
                                       "Sun: 100 · Recharge: Medium",
                                       "Toughness: 300 · Damage: none",
                                       "Ability: pulls one metal object (bucket, helmet, ladder, pogo stick) off a zombie within 3 tiles, then needs 15 s to cool down",
                                       "Fuses into: Scrap-shooter, Mag-nut, Electro magnet-shroom"
                                   ],
                          "art":  [
                                      "     __     __",
                                      "    |  |   |  |",
                                      "    |  |___|  |",
                                      "     \\_______/",
                                      "     ( o   o )",
                                      "      \\_____/",
                                      "       |   |"
                                  ]
                      },
    "Cabbage-pult":  {
                         "text":  [
                                      "Sun: 100 · Recharge: Fast (guess)",
                                      "Toughness: 300 · Damage: 40 per cabbage (guess)",
                                      "Range: its whole lane; lobs over walls and shields",
                                      "Ability: hits harder than a Peashooter but throws slower: a cabbage about every 3 s (guess)",
                                      "Fuses into: Mine pult, Bulk lobber, Kernel pult, Pepper pult, Cold slaw"
                                  ],
                         "art":  [
                                     "            .@@.",
                                     "            \u0027@@\u0027",
                                     "           //",
                                     "    .--.  //",
                                     "   ( oo )//",
                                     "    \u0027--\u0027",
                                     "   _|__|_"
                                 ]
                     },
    "Bloomerang":  {
                       "text":  [
                                    "Sun: 150 · Recharge: Fast",
                                    "Toughness: 300 · Damage: 20, on the way out and again on the way back",
                                    "Range: 4 tiles ahead; hits up to 3 zombies",
                                    "Ability: throws a boomerang every 2 s",
                                    "Fuses into: Wal and chain, Ninja star flower"
                                ],
                       "art":  [
                                   "    \\\\     //",
                                   "     \\\\   //",
                                   "   ==( o o )==",
                                   "     //   \\\\",
                                   "    //     \\\\",
                                   "       ||",
                                   "    \\__||__/"
                               ]
                   },
    "Iceberg Lettuce":  {
                            "text":  [
                                         "Sun: 0 · Recharge: Slow",
                                         "Toughness: 300 · Damage: none",
                                         "Ability: freezes the first zombie that steps on it solid for 10 s. Used up after one freeze",
                                         "Fuses into: Snow pea, Cold slaw, Nippy cabbage, Ice snapdragon, Iceweed"
                                     ],
                            "art":  [
                                        "    .~~~~~~~~.",
                                        "   (  *   *   )",
                                        "   (  o    o  )",
                                        "    \u0027~~~~~~~~\u0027",
                                        "  ##############"
                                    ]
                        },
    "Bonk Choy":  {
                      "text":  [
                                   "Sun: 150 · Recharge: Fast",
                                   "Toughness: 300 · Damage: 30 per punch, 2 punches a second",
                                   "Range: the tile in front and the tile behind",
                                   "Ability: very strong up close, but zombies have to reach it",
                                   "Fuses into: Beat choy, Buz choy, Nippy cabbage, Brawlia"
                               ],
                      "art":  [
                                  "      \\\\|//",
                                  "     .-----.",
                                  "  (@)| \u003e \u003c |(@)",
                                  "   \\_|  O  |_/",
                                  "     \u0027-----\u0027",
                                  "       ||",
                                  "    \\__||__/"
                              ]
                  },
    "Snapdragon":  {
                       "text":  [
                                    "Sun: 150 · Recharge: Fast",
                                    "Toughness: 300 · Damage: 20 per breath, every 1.5 s",
                                    "Range: the 2 tiles ahead, in its lane and the lanes above and below",
                                    "Ability: fire melts frozen zombies",
                                    "Fuses into: Fire pea, Solar flare, Torch-wood, Pepper pult, Ice snapdragon"
                                ],
                       "art":  [
                                   "        /\\/\\",
                                   "      _/    \\__",
                                   "     / o      __\u003e~~~",
                                   "    |      __/  ~~~",
                                   "     \\____/",
                                   "       ||",
                                   "    \\__||__/"
                               ]
                   },
    "Lightning Reed":  {
                           "text":  [
                                        "Sun: 75 · Recharge: Fast",
                                        "Toughness: 300 · Damage: 20 per zap",
                                        "Range: its whole lane",
                                        "Ability: each zap jumps from the first zombie to up to 2 more zombies close by",
                                        "Fuses into: Power lime, Electric pea, Electro magnet-shroom, Buz choy, Cloud reed"
                                    ],
                           "art":  [
                                       "       _/",
                                       "      /_",
                                       "     ( z )",
                                       "     |o o|",
                                       "     | - |",
                                       "     |___|",
                                       "       |",
                                       "    \\__|__/"
                                   ]
                       },
    "Stallia":  {
                    "text":  [
                                 "Sun: 50 · Recharge: Medium (guess)",
                                 "Toughness: 300 · Damage: none",
                                 "Range: the 3 x 3 square around it (guess)",
                                 "Ability: sprinkles pollen that weakens zombies and makes them fragile: while they\u0027re in range they bite at half strength and take 50% more damage (numbers are a guess)",
                                 "Fuses into: Goo pea, Brawlia"
                             ],
                    "art":  [
                                "     .--o--.",
                                "   o ( -.- ) o",
                                "     \u0027--o--\u0027",
                                "        |",
                                "     \\  |  /",
                                "      \\_|_/"
                            ]
                },
    "Moonflower":  {
                       "text":  [
                                    "Sun: 125 · Recharge: Medium",
                                    "Toughness: 300 · Damage: none",
                                    "Ability: gives off moon power: shadow plants within 1 tile of it (Shadow pea, Macadamia) get stronger, and Cloud reeds within 1 tile turn stormy",
                                    "Fuses into: Shadow pea, Macadamia, Cloud reed"
                                ],
                       "art":  [
                                   "       _..._",
                                   "     .\u0027  .-\u0027",
                                   "    /  .\u0027 o o",
                                   "   |  |   __",
                                   "    \\  \u0027.___.",
                                   "     \u0027-.._ ..\u0027",
                                   "         ||",
                                   "      \\__||__/"
                               ]
                   },
    "Buttercup":  {
                      "text":  [
                                   "Sun: 100 · Recharge: Medium",
                                   "Toughness: 300 · Damage: none",
                                   "Range: its whole lane",
                                   "Ability: every 8 s, throws butter at the first 3 zombies it sees, stopping each one in place for 4 s. A zombie this Buttercup has already buttered can\u0027t be buttered by it again, so it skips to the next zombie (another Buttercup can still butter it)",
                                   "Fuses into: Kernel pult"
                               ],
                      "art":  [
                                  "    _       _",
                                  "   ( \\_____/ )",
                                  "    \\  o o  /",
                                  "     \\  ~  /",
                                  "      \\___/",
                                  "        |",
                                  "     \\__|__/"
                              ]
                  },
    "Aloe":  {
                 "text":  [
                              "Sun: 100 · Recharge: Medium",
                              "Toughness: 300 · Damage: none",
                              "Ability: when the plant in front of it is hurt, heals it for 200 toughness, then waits 20 s",
                              "Fuses into: Heal-nut"
                          ],
                 "art":  [
                             "      \\ | /",
                             "    \\  \\|/  /",
                             "     \\  |  /",
                             "     ( o o )",
                             "      \\___/",
                             "     [_____]"
                         ]
             },
    "Lily Pad":  {
                     "text":  [
                                  "Sun: 25 · Recharge: Fast",
                                  "Toughness: 300 · Damage: none",
                                  "Ability: plant it on water, then plant any other plant on top of it. Zombies eat the plant on top first",
                                  "Fuses into: nothing yet"
                              ],
                     "art":  [
                                 "     __.---.__",
                                 "   .\u0027  o   o  \u0027.",
                                 "  (  ~~~~~~~~~  )",
                                 " ~~\u0027-.._____..-\u0027~~"
                             ]
                 },
    "Plantern":  {
                     "text":  [
                                  "Sun: 25 · Recharge: Slow",
                                  "Toughness: 300 · Damage: none",
                                  "Ability: clears the fog within 2 tiles of it, so you can see the zombies there",
                                  "Fuses into: nothing yet"
                              ],
                     "art":  [
                                 "      .---.",
                                 "     / \\|/ \\",
                                 "    | --*-- |",
                                 "     \\ /|\\ /",
                                 "      \u0027-.-\u0027",
                                 "        |",
                                 "     \\__|__/"
                             ]
                 },
    "Flower Pot":  {
                       "text":  [
                                    "Sun: 25 · Recharge: Fast",
                                    "Toughness: 300 · Damage: none",
                                    "Ability: plant it on the roof, then plant any other plant on top of it. Zombies eat the plant on top first",
                                    "Fuses into: nothing yet"
                                ],
                       "art":  [
                                   "    ________",
                                   "   |  o  o  |",
                                   "    \\  __  /",
                                   "     \\____/"
                               ]
                   },
    "Repeater":  {
                     "text":  [
                                  "Total sun: 200",
                                  "Toughness: 300 · Damage: 25 per pea, 2 peas at a time",
                                  "Range: its whole lane",
                                  "Ability: fires two slightly stronger peas instead of one"
                              ],
                     "art":  [
                                 "   ~~____",
                                 "    /    \\____",
                                 "   | \\()  ____)   o o",
                                 "    \\____/",
                                 "       ||",
                                 "    \\  ||  /",
                                 "     \\_||_/"
                             ]
                 },
    "Solar pea":  {
                      "text":  [
                                   "Look from PvZ3: Evolved: an orange Peashooter head inside a ring of sunflower petals.",
                                   "Total sun: 150",
                                   "Toughness: 300 · Damage: 20 per pea",
                                   "Range: its whole lane",
                                   "Ability: a zombie finished off by one of its peas drops 100 sun"
                               ],
                      "art":  [
                                  "     \\ \\ | / /",
                                  "   -- .-----. --",
                                  "  -- /  O O  \\____",
                                  "  -- |       ____)  o",
                                  "  -- \\_______/",
                                  "   -- / | \\ --",
                                  "        ||",
                                  "     \\  ||  /",
                                  "      \\_||_/"
                              ]
                  },
    "Pea-nut":  {
                    "text":  [
                                 "Total sun: 150",
                                 "Toughness: 4000 · Damage: 20 per pea",
                                 "Range: its whole lane",
                                 "Ability: a wall that keeps shooting while it\u0027s being eaten"
                             ],
                    "art":  [
                                "       ____",
                                "      /    \\__",
                                "     |  ()  __)  o",
                                "      \\____/",
                                "     ___||___",
                                "    /        \\",
                                "   |  o    o  |",
                                "   |   ____   |",
                                "    \\________/"
                            ]
                },
    "Cactus":  {
                   "text":  [
                                "Total sun: 175",
                                "Toughness: 300 · Damage: 20 per spike",
                                "Range: its whole lane",
                                "Ability: spikes go straight through, hitting every zombie in the lane, and pop balloons (guess)"
                            ],
                   "art":  [
                               "       .-.",
                               "      ( oo)  \u003e--\u003e",
                               "    .-|   |-.",
                               "    | |   | |",
                               "    \u0027-|   |-\u0027",
                               "      |   |",
                               "   \\__|___|__/"
                           ]
               },
    "Scrap-shooter":  {
                          "text":  [
                                       "Your drawing: a fuzzy grey head with dark scrap patches, one big eye and one small eye, a red and a blue magnet tip on top, and a wide snout with a dark inside.",
                                       "Total sun: 200",
                                       "Toughness: 300 · Damage: 30 per piece of scrap, every 1.5 s (guess)",
                                       "Range: its whole lane",
                                       "Ability: gets stronger the more fusions with Magnet-shroom in them (Scrap-shooters, Mag-nuts, Atmospears) are nearby: +15 damage for each one within 1 tile, up to 8 (numbers are a guess)"
                                   ],
                          "art":  [
                                      "          _.     ._",
                                      "           |     |",
                                      "     ^_.---\u0027-----\u0027---.__^",
                                      "    \u003c  %%                \u0027.  .--.",
                                      "   \u003c         .-.           \\/## |",
                                      "   \u003c  %%    ( O )  (o)       ## |",
                                      "    \u003c        \u0027-\u0027           /\\## |",
                                      "     ^-._              _.-\u0027  \u0027--\u0027",
                                      "         \u0027--.______.--\u0027",
                                      "              ||",
                                      "              ||",
                                      "          ,^^,||,^^,"
                                  ]
                      },
    "Snow pea":  {
                     "text":  [
                                  "Total sun: 100",
                                  "Toughness: 300 · Damage: 20 per pea",
                                  "Range: its whole lane",
                                  "Ability: frozen peas slow a zombie to half speed for 10 s"
                              ],
                     "art":  [
                                 "   *  ____   *",
                                 "    /    \\____",
                                 "   |  ()  ____)   *",
                                 "    \\____/   *",
                                 "       ||",
                                 "    \\  ||  /",
                                 "     \\_||_/"
                             ]
                 },
    "Fire pea":  {
                     "text":  [
                                  "Total sun: 250",
                                  "Toughness: 300 · Damage: 40 per fire pea, plus 10 to zombies right next to the one it hits (guess)",
                                  "Range: its whole lane",
                                  "Ability: fire peas; they also melt frozen zombies"
                              ],
                     "art":  [
                                 "    ( ) ( )",
                                 "    /\\/\\/\\____",
                                 "   |  ()  ____)   ~@",
                                 "    \\____/",
                                 "       ||",
                                 "    \\  ||  /",
                                 "     \\_||_/"
                             ]
                 },
    "Shadow pea":  {
                       "text":  [
                                    "Total sun: 225",
                                    "Toughness: 300 · Damage: 30 per shadow pea, 60 within 1 tile of a Moonflower (guess)",
                                    "Range: its whole lane",
                                    "Ability: a shadow plant: Moonflowers make it stronger"
                                ],
                       "art":  [
                                   "     .-\"\"\"-.",
                                   "    /  ____ \\___",
                                   "   |  (o)  ____)   o",
                                   "    \\  ____/",
                                   "     \u0027-||",
                                   "    \\  ||  /",
                                   "     \\_||_/"
                               ]
                   },
    "Goo pea":  {
                    "text":  [
                                 "Look: Goo Peashooter (PvZ2), a Peashooter dripping goo.",
                                 "Total sun: 150",
                                 "Toughness: 300 · Damage: 20 per pea (guess)",
                                 "Range: its whole lane",
                                 "Ability: each pea covers the zombie in goo for 5 s: it bites at half strength and takes 50% more damage, like Stallia\u0027s pollen (guess)"
                             ],
                    "art":  [
                                "     _~~_",
                                "    /    \\____",
                                "   |  ()  ____)   @",
                                "    \\_.._/   \u0027",
                                "     \u0027 ||  \u0027",
                                "    \\  ||  /",
                                "     \\_||_/"
                            ]
                },
    "Electric pea":  {
                         "text":  [
                                      "Look: Electric Peashooter (PvZ3), a glowing Peashooter with a lightning bolt on its head.",
                                      "Total sun: 175",
                                      "Toughness: 300 · Damage: 20 per pea, plus 10 to 1 more zombie close by (guess)",
                                      "Range: its whole lane",
                                      "Ability: charged peas: after hitting, each pea zaps one more zombie near the first (guess)"
                                  ],
                         "art":  [
                                     "       _/",
                                     "      /_",
                                     "     ____",
                                     "    /    \\____",
                                     "   |  ()  ____)  ~*",
                                     "    \\____/",
                                     "       ||",
                                     "    \\  ||  /",
                                     "     \\_||_/"
                                 ]
                     },
    "Twin sunflower":  {
                           "text":  [
                                        "Total sun: 100",
                                        "Toughness: 300 · Damage: none",
                                        "Ability: makes 2 sun drops (50 sun) every 24 s"
                                    ],
                           "art":  [
                                       "    \\|/     \\|/",
                                       "  -( ^ ^ )-( ^ ^ )-",
                                       "    /|\\     /|\\",
                                       "       \\   /",
                                       "        \\ /",
                                       "         ||",
                                       "      \\  ||  /",
                                       "       \\_||_/"
                                   ]
                       },
    "Sun-nut":  {
                    "text":  [
                                 "Look from PvZ Fusion: a golden Wall-nut with sunflower petals around its back.",
                                 "Total sun: 100",
                                 "Toughness: 4000 · Damage: none",
                                 "Ability: a wall that also makes 25 sun every 30 s (guess)"
                             ],
                    "art":  [
                                "     \\ \\ | / /",
                                "   - .-------. -",
                                "  - /         \\ -",
                                " -- |  o   o  | --",
                                "  - |    u    | -",
                                "  - |         | -",
                                "   - \\_______/ -",
                                "     / / | \\ \\"
                            ]
                },
    "Sunny mine":  {
                       "text":  [
                                    "Look: Golden Yukon (PvZ3: Evolved), a buck-toothed potato with a red light on top, sitting in a ring of sunflower petals.",
                                    "Total sun: 75",
                                    "Toughness: 300 · Damage: 1800 to everything on its tile",
                                    "Ability: arms in 15 s like a Potato Mine; when it blows up it drops 50 sun for every zombie caught in the blast (number is a guess)"
                                ],
                       "art":  [
                                   "           (@)",
                                   "            |",
                                   "     \\  .-\u0027\u0027\u0027\u0027\u0027-.  /",
                                   "   -- (  O     O  ) --",
                                   "   -- (    [|]    ) --",
                                   "    /  \u0027-._____.-\u0027  \\",
                                   "  ~~~~~~~~~~~~~~~~~~~~~"
                               ]
                   },
    "Solar flare":  {
                        "text":  [
                                     "Your drawing: an orange flower with long pointed petals tipped in red like flames, and a happy yellow face in the middle.",
                                     "Total sun: 200",
                                     "Toughness: 300 · Damage: 80 per beam, every 3 s (guess)",
                                     "Range: its whole lane; the beam goes through every zombie in it (guess)",
                                     "Ability: fires beams of fire that do a lot of damage. Still makes 25 sun every 24 s like a Sunflower (guess)"
                                 ],
                        "art":  [
                                    "           /\\    /\\",
                                    "          /  \\  /  \\",
                                    "   \u003c===.  \\  /  \\  /  .===\u003e",
                                    "        \u0027-.\\/.--.\\/.-\u0027",
                                    "  \u003c========( .  . )========\u003e",
                                    "  \u003c========( \\__/ )========\u003e",
                                    "        .-\u0027/\\\u0027--\u0027/\\\u0027-.",
                                    "   \u003c===\u0027  /  \\  /  \\  \u0027===\u003e",
                                    "          \\  /||\\  /",
                                    "           \\/ || \\/",
                                    "              ||",
                                    "          \\___||___/"
                                ]
                    },
    "Power lime":  {
                       "text":  [
                                    "Your drawing: a glowing lime with wild, crackling eyes and a huge toothy grin.",
                                    "Total sun: 125",
                                    "Toughness: 300 · Damage: none",
                                    "Ability: makes 25 sun every 24 s, and makes it faster for every other Power lime next to it: each neighbour cuts the wait by 10%, up to 8 neighbours (about 5 s with all 8) (numbers are a guess)"
                                ],
                       "art":  [
                                   "    \u0027    .  \u0027    .",
                                   "  .     .-\u0027\u0027\u0027-.     \u0027",
                                   "      .\u0027       \u0027.",
                                   " \u0027   /  .-. .-.  \\   .",
                                   "    |   (@) (@)   |",
                                   " .  |   \u0027-\u0027 \u0027-\u0027   |  \u0027",
                                   "    | \\_________/ |",
                                   " \u0027  |  \\_|_|_|_/  |  .",
                                   "     \\           /",
                                   "  .   \u0027.       .\u0027   \u0027",
                                   "        \u0027-...-\u0027"
                               ]
                   },
    "Tall-nut":  {
                     "text":  [
                                  "Total sun: 100",
                                  "Toughness: 8000 · Damage: none",
                                  "Ability: twice as tough as a Wall-nut, and too tall for zombies to jump or vault over"
                              ],
                     "art":  [
                                 "     _______",
                                 "    /       \\",
                                 "   |  -   -  |",
                                 "   |  o   o  |",
                                 "   |         |",
                                 "   |   ---   |",
                                 "   |         |",
                                 "   |         |",
                                 "    \\_______/"
                             ]
                 },
    "Explode-o-nut":  {
                          "text":  [
                                       "Total sun: 75",
                                       "Toughness: 4000 · Damage: 1800 in the 3 x 3 square around it",
                                       "Ability: a wall that blows up when it\u0027s finally eaten (guess)"
                                   ],
                          "art":  [
                                      "     _______",
                                      "    / \\   / \\",
                                      "   | (o) (o) |",
                                      "   |    ^    |",
                                      "   |  \\___/  |",
                                      "    \\_______/"
                                  ]
                      },
    "Mag-nut":  {
                    "text":  [
                                 "Your drawing: a Wall-nut split down the middle like a magnet, blue on the left and red on the right, with a magnet tip of each colour on top and scratch marks. (It replaces the PvZ Fusion look.)",
                                 "Total sun: 150",
                                 "Toughness: 4000 · Damage: none",
                                 "Ability: pulls metal off zombies within 3 tiles like a Magnet-shroom, but instead of slowly dissolving it, wears it as armour: each piece adds 1000 toughness (number is a guess)"
                             ],
                    "art":  [
                                "        .-.    .  .",
                                "        | |    |__|",
                                "     .--\u0027-\u0027--.-\u0027--\u0027--.",
                                "    /   ~~~  |  ////  \\",
                                "   |   .-.   |   .-.   |",
                                "   |  ( o )  |  ( o )  |",
                                "   |   \u0027-\u0027   |   \u0027-\u0027   |",
                                "   |   \\     |     /  /|",
                                "   |    \u0027----+----\u0027  / |",
                                "    \\        |     _/ /",
                                "     \u0027-.     |     .-\u0027",
                                "        \u0027----\u0027----\u0027"
                            ]
                },
    "Endurian":  {
                     "text":  [
                                  "Total sun: 125",
                                  "Toughness: 4000 · Damage: 20 to a zombie each time it bites",
                                  "Ability: a spiky wall that hurts whatever eats it"
                              ],
                     "art":  [
                                 "    /\\/\\/\\/\\/\\",
                                 "   \u003c  _______  \u003e",
                                 "   \u003c | o   o | \u003e",
                                 "   \u003c |  ___  | \u003e",
                                 "   \u003c  \\_____/  \u003e",
                                 "    \\/\\/\\/\\/\\/"
                             ]
                 },
    "Wal and chain":  {
                          "text":  [
                                       "Your drawing: a tall green plant with a blue cap, wide eyes and gritted teeth, swinging a Wall-nut on a chain from the top of its head.",
                                       "Total sun: 200",
                                       "Toughness: 1000 · Damage: 100 per swing, every 3 s (numbers are a guess)",
                                       "Range: the 3 x 3 square around it",
                                       "Ability: swings a Wall-nut on a chain around itself, hitting everything in the 3 x 3 square hard"
                                   ],
                          "art":  [
                                      "    .----.",
                                      "   /      \\",
                                      "  |        |-o-o-o-o.",
                                      "  |        |        o",
                                      "   \\      /         |",
                                      "    \u0027----\u0027     .----\u0027----.",
                                      "              (~~~~~~~~~~~)",
                                      "              |.---. .---.|",
                                      "              || o | | o ||",
                                      "              |\u0027---\u0027 \u0027---\u0027|",
                                      "              |    .-.-.-.-.",
                                      "              |    |_|_|_|_|",
                                      "              |    \u0027-\u0027-\u0027-\u0027-\u0027",
                                      "              |           |",
                                      "             /\\/\\/\\/\\/\\/\\/\\/"
                                  ]
                      },
    "Macadamia":  {
                      "text":  [
                                   "Look: Murkadamia Nut (PvZ2), a small, lumpy brown nut with big googly eyes and a little open mouth. In PvZ2 it\u0027s a shadow plant too.",
                                   "Total sun: 175",
                                   "Toughness: 4000 · Damage: none",
                                   "Ability: a shadow wall: gives off moon power like a Moonflower, so shadow plants next to it get stronger (guess)"
                               ],
                      "art":  [
                                  "      .-~~~-.",
                                  "    .\u0027       \u0027.",
                                  "   /  .-. .-.  \\",
                                  "  (  (o ) ( o)  )",
                                  "  (   \u0027-\u0027  \u0027-\u0027  )",
                                  "   \\     o     /",
                                  "    \u0027.       .\u0027",
                                  "      \u0027-~~~-\u0027"
                              ]
                  },
    "Heal-nut":  {
                     "text":  [
                                  "Your drawing: a big, round, smiling green nut with health crosses floating around it.",
                                  "Total sun: 150",
                                  "Toughness: 4000 · Damage: none",
                                  "Ability: heals itself slowly: 40 toughness per second (number is a guess)"
                              ],
                     "art":  [
                                 "     _|_        _|_",
                                 "      |.-------. |",
                                 "    .-\u0027         \u0027-.   _|_",
                                 "   /   .-.   .-.   \\   |",
                                 "  |   ( o ) ( o )   |",
                                 "  |    \u0027-\u0027   \u0027-\u0027    |",
                                 "  |   \\         /   |",
                                 "  |    \u0027-.___.-\u0027    |",
                                 "   \\               /",
                                 "    \u0027-.         .-\u0027",
                                 "       \u0027-------\u0027"
                             ]
                 },
    "Torch-wood":  {
                       "text":  [
                                    "Look: Torchwood (PvZ), a burning tree stump.",
                                    "Total sun: 200",
                                    "Toughness: 2000 (guess) · Damage: none of its own",
                                    "Ability: bulky, and sets some peas on fire: every other pea shot through it becomes a fire pea that does double damage (guess)"
                                ],
                       "art":  [
                                   "     ( )  ( )",
                                   "    ) (  ) ( )",
                                   "   .~~~~~~~~~~.",
                                   "   |  \\    /  |",
                                   "   |  (o)(o)  |",
                                   "   |    __    |",
                                   "   |   /  \\   |",
                                   "   |__________|"
                               ]
                   },
    "Mine pult":  {
                      "text":  [
                                   "Look: Tater-pult (PvZ3: Evolved), a grumpy potato wrapped in cabbage leaves, holding an armed Potato Mine (red light on top) in a leafy cup on its arm.",
                                   "Total sun: 125",
                                   "Toughness: 300 · Damage: 1800 to everything on the tile it lands on (guess)",
                                   "Range: its whole lane; lobs over walls and shields",
                                   "Ability: lobs an armed Potato Mine onto the first zombie in its lane every 20 s (guess: you haven\u0027t said what it does yet)"
                               ],
                      "art":  [
                                  "               (*)",
                                  "                |",
                                  "             .-\u0027\u0027\u0027-.",
                                  "            ( o   o )",
                                  "          ~~~\u0027-----\u0027~~~",
                                  "            //",
                                  "  .~~~~~~. //",
                                  " ( \\    / )/",
                                  " {  o  o  }",
                                  " {  \u0027--\u0027  }",
                                  "  \u0027~~~~~~\u0027",
                                  "   \\_||_/"
                              ]
                  },
    "Bulk lobber":  {
                        "text":  [
                                     "Your drawing: an angry, spiky cabbage bush with a long wooden catapult arm and a wide basket, lobbing a cabbage.",
                                     "Total sun: 200",
                                     "Toughness: 300 · Damage: 100 per giant cabbage, plus 30 to everything around where it lands (guess)",
                                     "Range: its whole lane; lobs over walls and shields",
                                     "Ability: throws one huge cabbage every 4 s (guess)"
                                 ],
                        "art":  [
                                    "   +          .--.",
                                    "   |          |  |",
                                    "   |__________|  |",
                                    "   \u0027----\u0027\u0027-------\u0027   .-^^-.",
                                    "        ||          (~~~~~~)",
                                    "        ||           \u0027----\u0027",
                                    "        ||       /\\    /\\    /\\",
                                    "        ||      /  \\  /  \\  /  \\",
                                    "        \u0027======|    \\/    \\/    |",
                                    "               |  \\        /    |",
                                    "               |   [o]   [o]    |",
                                    "               \u0027~~~~~~~~~~~~~~~~\u0027"
                                ]
                    },
    "Kernel pult":  {
                        "text":  [
                                     "Look: Kernel-pult (PvZ), a corn cob with a catapult holding a pat of butter.",
                                     "Total sun: 200",
                                     "Toughness: 300 · Damage: 20 per kernel, 40 per butter (guess)",
                                     "Range: its whole lane; lobs over walls and shields",
                                     "Ability: lobs kernels every 3 s; every 4th throw is butter, which stops the zombie in place for 4 s (guess)"
                                 ],
                        "art":  [
                                    "            [==]",
                                    "           //",
                                    "     .-.  //",
                                    "    (o o)//",
                                    "    |###|",
                                    "    |###|",
                                    "    \u0027-.-\u0027",
                                    "   _|___|_"
                                ]
                    },
    "Pepper pult":  {
                        "text":  [
                                     "Look: Pepper-pult (PvZ2), a catapult that throws flaming peppers.",
                                     "Total sun: 250",
                                     "Toughness: 300 · Damage: 40 per pepper, plus 20 fire to everything in the 3 x 3 square where it lands (guess)",
                                     "Range: its whole lane; lobs over walls and shields",
                                     "Ability: fiery splash damage; melts frozen zombies"
                                 ],
                        "art":  [
                                    "         ) ) )",
                                    "         (@@@\u003e",
                                    "           //",
                                    "    .--.  //",
                                    "   ( \u003e\u003c )//",
                                    "    \\__/",
                                    "   _|__|_"
                                ]
                    },
    "Cold slaw":  {
                      "text":  [
                                   "Look: Cold Slaw (PvZ3: Evolved), a frosty blue Cabbage-pult that lobs an icy cabbage.",
                                   "Total sun: 100",
                                   "Toughness: 300 · Damage: 40 per frozen cabbage (guess)",
                                   "Range: its whole lane; lobs over walls and shields",
                                   "Ability: the zombie it hits is slowed to half speed for 5 s (guess)"
                               ],
                      "art":  [
                                  "            .**.",
                                  "            \u0027**\u0027",
                                  "           //",
                                  "    .*^*. //",
                                  "   ( o o )/",
                                  "   (*^*^*)",
                                  "    \u0027---\u0027",
                                  "   _|___|_"
                              ]
                  },
    "Beat choy":  {
                      "text":  [
                                   "Look: Beat Choy (PvZ3: Evolved), a dark green Bonk Choy with a leaf headband and big red boxing gloves.",
                                   "Total sun: 300",
                                   "Toughness: 300 · Damage: 30 per punch, 4 punches a second (guess)",
                                   "Range: the tile in front and the tile behind",
                                   "Ability: punches twice as fast as Bonk Choy (guess)"
                               ],
                      "art":  [
                                  "        \\\\|//",
                                  "      .-------.",
                                  "      |=======|",
                                  " [##] | \\   / | [##]",
                                  "   \\__|  o o  |__/",
                                  "      |  ---  |",
                                  "      \u0027-------\u0027",
                                  "          ||",
                                  "       \\__||__/"
                              ]
                  },
    "Buz choy":  {
                     "text":  [
                                  "Look: Buzz Choy (PvZ3: Evolved), a glowing Bonk Choy with lightning-bolt leaves, buck teeth and crackling fists.",
                                  "Total sun: 225",
                                  "Toughness: 300 · Damage: 30 per punch, plus 15 to up to 2 zombies close by (guess)",
                                  "Range: the tile in front and the tile behind",
                                  "Ability: electric punches that zap nearby zombies too (guess)"
                              ],
                     "art":  [
                                 "      _/  \\|/  \\_",
                                 "      /  .---.  \\",
                                 "  (@)~~ | \u003e \u003c | ~~(@)",
                                 "        | [|] |",
                                 "        \u0027-----\u0027",
                                 "          ||",
                                 "       \\__||__/"
                             ]
                 },
    "Nippy cabbage":  {
                          "text":  [
                                       "Look: Nippy Cabbage (PvZ3: Evolved), an angry cabbage with a crown of ice crystals and ice-crystal fists.",
                                       "Total sun: 150",
                                       "Toughness: 300 · Damage: 30 per punch, 2 punches a second (guess)",
                                       "Range: the tile in front and the tile behind",
                                       "Ability: icy punches: each one slows the zombie to half speed for 3 s (guess)"
                                   ],
                          "art":  [
                                      "      /\\ /\\/\\ /\\",
                                      "      \\ V    V /",
                                      "       .------.",
                                      "  \u003c*\u003e | \u003e    \u003c | \u003c*\u003e",
                                      "   \\__|  ----  |__/",
                                      "       \u0027------\u0027",
                                      "          ||",
                                      "       \\__||__/"
                                  ]
                      },
    "Brawlia":  {
                    "text":  [
                                 "Your drawing: a magenta flower with a double ring of petals and a calm smile, holding a club with a clump of pollen on top in a purple haze.",
                                 "Total sun: 200",
                                 "Toughness: 300 · Damage: 30 per swing, 2 swings a second (guess)",
                                 "Range: the tile in front and the tile behind",
                                 "Ability: swings a pollen club; the pollen weakens: a zombie it hits bites at half strength and takes 50% more damage for 5 s (numbers are a guess)"
                             ],
                    "art":  [
                                "         .-.   .-.   .-.",
                                "      .-(   )-(   )-(   )-.         .-~~-.",
                                "     (    \u0027.---------.\u0027    )      .\u0027  .@@.  \u0027.",
                                "  .-(     |           |     )-.   (  (@@@@)  )",
                                "  (       | (O)   (O) |       )   \u0027.  |  |  .\u0027",
                                "  \u0027-(     |   \\___/   |     )-\u0027     \u0027-|  |-\u0027",
                                "     (     \\         /     )          |  |",
                                "      \u0027-.   \u0027-------\u0027   .-\u0027           |  |",
                                "        \\/\\/\\/\\/\\/\\/\\/\\/              |__|"
                            ]
                },
    "Iceweed":  {
                    "text":  [
                                 "Look: the official Iceweed (PvZ2 and PvZ3: Evolved), a low clump of icy blue crystals with one tall crystal in the middle and sly, half-closed yellow eyes.",
                                 "Total sun: 75",
                                 "Toughness: can\u0027t be eaten · Damage: 20 per second to anything standing on it",
                                 "Ability: zombies walking over it are also slowed to half speed (guess)"
                             ],
                    "art":  [
                                "           /\\",
                                "      /\\  /  \\  /\\",
                                "   /\\/  \\/    \\/  \\/\\",
                                "  /  \\__        __/  \\",
                                " \u003c    (o)      (o)    \u003e",
                                "  \\/\\___/\\____/\\___/\\/",
                                " ~~~~~~~~~~~~~~~~~~~~~~"
                            ]
                },
    "Electro magnet-shroom":  {
                                  "text":  [
                                               "Your drawing: a shiny teal horseshoe magnet standing on a lightning-bolt stem.",
                                               "Total sun: 175",
                                               "Toughness: 300 · Damage: 20 per zap, 80 to metal targets (guess)",
                                               "Range: 3 tiles around it (guess)",
                                               "Ability: zaps a zombie every 2 s, doing much more damage to anything metal (buckets, helmets, robot zombies) (guess)"
                                           ],
                                  "art":  [
                                              "   .-.         .---.",
                                              "   |\u0027|         |\u0027\u0027 |",
                                              "   |\u0027|         |\u0027\u0027 |",
                                              "   | |         |\u0027\u0027 |",
                                              "   |  \u0027-------\u0027    |",
                                              "    \\             /",
                                              "     \u0027----. .----\u0027",
                                              "          | |",
                                              "          | \u0027--.",
                                              "          \u0027--. |",
                                              "             | |",
                                              "              V"
                                          ]
                              },
    "Ninja star flower":  {
                              "text":  [
                                           "Your drawing: a purple flower shaped like a throwing star, with an angry frown.",
                                           "Total sun: 225",
                                           "Toughness: 300 · Damage: 20 on the way out and 20 on the way back (guess)",
                                           "Range: its whole lane, hitting every zombie in it (guess)",
                                           "Ability: throws a spinning spiky star every 2 s that flies down the lane and back, cutting everything it passes and popping tires (guess)"
                                       ],
                              "art":  [
                                          "              /\\",
                                          "     ._      /  \\      _.",
                                          "       \u0027-._/ \\  / \\_.-\u0027",
                                          "          \u003e        \u003c",
                                          "       _.-\u0027\\ .--. /\u0027-._",
                                          "     .\u0027     \\    /     \u0027.",
                                          "             \\  /",
                                          "              \\/",
                                          "       \\      ||      /",
                                          "        \\_____||_____/"
                                      ]
                          },
    "Ice snapdragon":  {
                           "text":  [
                                        "Look: Cold Snapdragon (PvZ2), a Snapdragon that breathes frost.",
                                        "Total sun: 150",
                                        "Toughness: 300 · Damage: 20 per breath, every 1.5 s (guess)",
                                        "Range: the 2 tiles ahead, in its lane and the lanes above and below",
                                        "Ability: frost breath slows every zombie it hits to half speed for 5 s (guess)"
                                    ],
                           "art":  [
                                       "        /\\/\\",
                                       "      _/    \\__",
                                       "     / o      __\u003e* *",
                                       "    |      __/  * *",
                                       "     \\____/",
                                       "       ||",
                                       "    \\__||__/"
                                   ]
                       },
    "Cloud reed":  {
                       "text":  [
                                    "Your drawing: a grumpy grey storm cloud with glaring eyes and a wobbly mouth, trailing down into two leaves.",
                                    "Total sun: 200",
                                    "Toughness: 300 · Damage: 20 per zap",
                                    "Range: its whole lane; when stormy, anywhere on the lawn (guess)",
                                    "Ability: zaps like a Lightning Reed. When a Moonflower powers it up (a Moonflower within 1 tile, like the shadow plants), it turns stormy and fires erratically: 3 zaps a second at random zombies (numbers are a guess)"
                                ],
                       "art":  [
                                   "        .--~~~--.",
                                   "     .-\u0027         \u0027-.___",
                                   "    (    \\     /       \u0027-.",
                                   "    (   (o)   (O)         )",
                                   "     (   _/\\__/\\_     .--\u0027",
                                   "      \u0027-.         .-\u0027",
                                   "         )     .\u0027",
                                   "        (    .\u0027",
                                   "         \\  /",
                                   "     \\    \\/    /",
                                   "      \\___||___/"
                               ]
                   },
    "Atmospear":  {
                      "text":  [
                                   "Your drawing: a calm green pear inside a see-through bubble of atmosphere, with grid lines running across it.",
                                   "Total sun: 375 (Sunflower + Lightning Reed + Magnet-shroom + Wall-nut, plus 100)",
                                   "Toughness: 4000 (guess) · Damage: none",
                                   "Range: the 3 x 3 square around it (its \"atmosphere\")",
                                   "Ability: inside its atmosphere:"
                               ],
                      "art":  [
                                  "        .-~~~~~~~~~~~-.",
                                  "      .\u0027  :         :  \u0027.",
                                  "     /....:...~|....:....\\",
                                  "    |     :   /\u0027\\   :     |",
                                  "    |.....:../   \\..:.....|",
                                  "    |     : /     \\ :     |",
                                  "    |.....:/ () () \\:.....|",
                                  "    |     |    o    |     |",
                                  "    |.....|         |.....|",
                                  "     \\    \\_________/    /",
                                  "      \u0027.  :         :  .\u0027",
                                  "        \u0027-~~~~~~~~~~~-\u0027"
                              ]
                  },
    "Plant of all trades":  {
                                "text":  [
                                             "Your drawing: all four plants in one. A big lumpy Wall-nut body with sunflower petals along its back, and a Peashooter head poking out the top with one big eye and a Potato Mine light on its head.",
                                             "Solar pea + Explode-o-nut + 50 sun (Peashooter + Sunflower, Wall-nut + Potato Mine)",
                                             "Pea-nut + Sunny mine + 50 sun (Peashooter + Wall-nut, Potato Mine + Sunflower)",
                                             "Total sun: 275 either way",
                                             "Toughness: 6000 (guess) · Damage: 40 per pea, plus 40 to everything in the 3 x 3 square where it explodes (guess)",
                                             "Range: its whole lane",
                                             "Ability: fires exploding peas every 2 s, and each explosion drops 10 sun (numbers are a guess). Has lots of health, and is too tall for zombies to jump, vault, hop or float over (like Tall-nut)"
                                         ],
                                "art":  [
                                            "                  (@)",
                                            "    .^.^.^.^.      |",
                                            "   /         \\.----\u0027-----.__",
                                            "  /          /    .-.     __)",
                                            " /          |    ( o )   (",
                                            "|           |     \u0027-\u0027     \\",
                                            "|            \\    ~~ ~~    |",
                                            "|             \u0027-.______.-\u0027",
                                            "|    (                    \\",
                                            "|     \\              \\     |",
                                            "|      \u0027-.            )    |",
                                            " \\                        /",
                                            "  \u0027-.__________________.-\u0027"
                                        ]
                            },
    "Kale storm":  {
                       "text":  [
                                    "Look: Kalestorm (the pre-2021 version of PvZ3), a frilly green kale plant, here with its hail cloud above.",
                                    "Total sun: 350 (Lightning Reed + Moonflower + Spikeweed + Iceberg Lettuce, plus 75)",
                                    "Toughness: 300 (guess) · Damage: 40 per hailstorm (guess)",
                                    "Range: anywhere on the lawn (guess)",
                                    "Ability: summons clouds of hail that chill and damage: every 5 s a hail cloud hits a 3 x 3 square with zombies in it, slowing them to half speed for 5 s (numbers are a guess)"
                                ],
                       "art":  [
                                   "      .-~~~~~-.",
                                   "     ( ~  ~  ~ )",
                                   "      \u0027-~~~~~-\u0027",
                                   "       o  .  o",
                                   "    .~~~~~~~~~.",
                                   "   ( \u003e  \\_/  \u003c )",
                                   "  ~(~~~~~~~~~~~)~",
                                   "    \u0027~~~~~~~~~\u0027",
                                   "        ||",
                                   "     \\__||__/"
                               ]
                   },
    "Basic Zombie":  {
                         "text":  [
                                      "Toughness: 200 · Speed: Normal",
                                      "Ability: none. Walks in and eats.",
                                      "Base plants that work: anything that attacks."
                                  ],
                         "art":  [
                                     "     .---.",
                                     "    ( o  x)",
                                     "     \\_mm/",
                                     "   --/|  |\\",
                                     "      |__|",
                                     "      /  \\",
                                     "     _|  |_"
                                 ]
                     },
    "Conehead Zombie":  {
                            "text":  [
                                         "Toughness: 570 (the cone is 370 of it) · Speed: Normal",
                                         "Ability: none, just tougher.",
                                         "Base plants that work: anything that attacks."
                                     ],
                            "art":  [
                                        "       /\\",
                                        "      /  \\",
                                        "     /____\\",
                                        "    ( o  x)",
                                        "     \\_mm/",
                                        "   --/|  |\\",
                                        "      |__|",
                                        "      /  \\",
                                        "     _|  |_"
                                    ]
                        },
    "Buckethead Zombie":  {
                              "text":  [
                                           "Toughness: 1300 (the metal bucket is 1100 of it) · Speed: Normal",
                                           "Ability: the bucket is metal.",
                                           "Base plants that work: Magnet-shroom pulls the bucket off; any attacker gets through it in time.",
                                           "Fusions that shine: Mag-nut wears the bucket as armour, Electro magnet-shroom zaps the bucket for 4x damage, and every bucket pulled boosts nearby Scrap-shooters."
                                       ],
                              "art":  [
                                          "     _____",
                                          "    |     |",
                                          "    |_____|",
                                          "    ( o  x)",
                                          "     \\_mm/",
                                          "   --/|  |\\",
                                          "      |__|",
                                          "      /  \\",
                                          "     _|  |_"
                                      ]
                          },
    "Flag Zombie":  {
                        "text":  [
                                     "Toughness: 200 · Speed: Normal",
                                     "Ability: it leads a huge wave. When it shows up, lots of zombies come at once.",
                                     "Base plants that work: anything that attacks; area damage (Snapdragon, Potato Mine) helps against the crowd."
                                 ],
                        "art":  [
                                    "              __",
                                    "     .---.   |##|\u003e",
                                    "    ( o  x)  |~~",
                                    "     \\_mm/   |",
                                    "   --/|  |\\__|",
                                    "      |__|   |",
                                    "      /  \\",
                                    "     _|  |_"
                                ]
                    },
    "Imp":  {
                "text":  [
                             "Toughness: 150 · Speed: Fast",
                             "Ability: small and quick.",
                             "Base plants that work: anything that attacks."
                         ],
                "art":  [
                            "     .--.",
                            "    (o x )",
                            "   --/||\\",
                            "     /  \\"
                        ]
            },
    "Pole Vaulting Zombie":  {
                                 "text":  [
                                              "Toughness: 500 · Speed: Fast until it jumps, then Normal",
                                              "Ability: jumps over the first plant it reaches, then walks normally.",
                                              "Base plants that work: let it jump a cheap plant (a Potato Mine or Spikeweed) and fight it behind.",
                                              "Fusions that shine: Tall-nut and Plant of all trades are too tall to jump; it stops and has to eat through."
                                          ],
                                 "art":  [
                                             "     .---.",
                                             "    ( o  x)",
                                             "     \\_mm/",
                                             " ====/|##|\\====",
                                             "      |##|",
                                             "      /  \\",
                                             "     _|  |_"
                                         ]
                             },
    "Screen Door Zombie":  {
                               "text":  [
                                            "Toughness: 1300 (the metal door is 1100 of it) · Speed: Normal",
                                            "Ability: the door blocks straight shots from the front until it breaks.",
                                            "Base plants that work: lobbed shots go over the door, Spikeweed hits from below, zaps jump past it, and Magnet-shroom pulls the door off.",
                                            "Fusions that shine: Piercing plants (Cactus, Ninja star flower, Solar flare) go straight through, and Mag-nut wears the door as armour."
                                        ],
                               "art":  [
                                           "  +---+.---.",
                                           "  |###|( o  x)",
                                           "  |###| \\_mm/",
                                           "  |###|/|  |\\",
                                           "  |###| |__|",
                                           "  +---+ /  \\",
                                           "       _|  |_"
                                       ]
                           },
    "Football Zombie":  {
                            "text":  [
                                         "Toughness: 1600 (the metal helmet is 1400 of it) · Speed: Fast",
                                         "Ability: tough and fast.",
                                         "Base plants that work: Magnet-shroom pulls the helmet off; Iceberg Lettuce stops it in its tracks.",
                                         "Fusions that shine: Mag-nut (helmet becomes armour) and anything Ice + damage, like Snow pea or Cold slaw, which slow it and hurt it."
                                     ],
                            "art":  [
                                        "     .===.",
                                        "    (|o  x)",
                                        "    |#_mm/",
                                        "   --/[##]\\",
                                        "      [##]",
                                        "      /  \\",
                                        "     _|  |_"
                                    ]
                        },
    "Ladder Zombie":  {
                          "text":  [
                                       "Toughness: 1000 (the metal ladder is 500 of it) · Speed: Normal",
                                       "Ability: props its ladder on the first wall it reaches; every zombie in the lane can then climb over that wall.",
                                       "Base plants that work: kill it before it reaches the wall, or Magnet-shroom pulls the ladder (even one already on a wall).",
                                       "Fusions that shine: Mag-nut can\u0027t be laddered: it rips the ladder off and wears it."
                                   ],
                          "art":  [
                                      "  |-|  .---.",
                                      "  |-| ( o  x)",
                                      "  |-|  \\_mm/",
                                      "  |-|--/|  |\\",
                                      "  |-|   |__|",
                                      "  |-|   /  \\",
                                      "       _|  |_"
                                  ]
                      },
    "Balloon Zombie":  {
                           "text":  [
                                        "Toughness: 200 · Speed: Normal",
                                        "Ability: floats over every plant except tall ones (see \"Flying\" above). Once the balloon pops, it walks like a Basic Zombie.",
                                        "Base plants that work: Cabbage-pult, Lightning Reed and Bloomerang all hit it.",
                                        "Fusions that shine: Cactus and Ninja star flower pop the balloon in one hit."
                                    ],
                           "art":  [
                                       "      .-.",
                                       "     (   )",
                                       "      \u0027-\u0027",
                                       "       |",
                                       "     .---.",
                                       "    ( o  x)",
                                       "     \\_mm/",
                                       "   --/|  |\\",
                                       "      /  \\"
                                   ]
                       },
    "Digger Zombie":  {
                          "text":  [
                                       "Toughness: 300 · Speed: Normal",
                                       "Ability: tunnels under the lawn to your side, comes up in the first column and eats plants from behind.",
                                       "Weak to: Melee",
                                       "Base plants that work: Bonk Choy punches behind it too; a Potato Mine in the first column catches it. Magnet-shroom pulls its metal pickaxe, which stops it digging.",
                                       "Fusions that shine: Beat choy, Brawlia, Nippy cabbage, Buz choy: Melee fusions near the back."
                                   ],
                          "art":  [
                                      "     .-*-.",
                                      "    ( o  x)",
                                      "     \\_mm/",
                                      "  T--/|  |\\",
                                      "  |   |__|",
                                      "      /  \\",
                                      "     _|  |_"
                                  ]
                      },
    "Parasol Zombie":  {
                           "text":  [
                                        "Toughness: 500 · Speed: Normal",
                                        "Ability: the parasol blocks everything coming from above (lobs and hail) for itself and the zombie right behind it.",
                                        "Base plants that work: straight shooters and zaps hit it normally.",
                                        "Fusions that shine: Pea fusions and Shock fusions; it\u0027s a good reason to mix your pults with shooters."
                                    ],
                           "art":  [
                                       "    .-~~~~~-.",
                                       "   /_________\\",
                                       "       |.---.",
                                       "       ( o  x)",
                                       "       |\\_mm/",
                                       "     --/|  |\\",
                                       "        /  \\",
                                       "       _|  |_"
                                   ]
                       },
    "Explorer Zombie":  {
                            "text":  [
                                         "Toughness: 300 · Speed: Normal",
                                         "Ability: its torch burns the first plant it reaches in one go.",
                                         "Base plants that work: any Ice hit puts the torch out, and then it\u0027s a Basic Zombie. Iceberg Lettuce does it.",
                                         "Fusions that shine: Ice fusions (Snow pea, Cold slaw, Ice snapdragon, Iceweed, Kale storm) put it out while still doing their normal job."
                                     ],
                            "art":  [
                                        "      .---.",
                                        "    _(_____)_",
                                        "     ( o  x)",
                                        "  )   \\_mm/",
                                        " (#)--/|  |\\",
                                        "  |    |__|",
                                        "       /  \\",
                                        "      _|  |_"
                                    ]
                        },
    "Disco Zombie":  {
                         "text":  [
                                      "Toughness: 500 · Speed: Normal",
                                      "Ability: every 10 s it calls up to 4 Backup Dancers (200 each), in front, behind, above and below it.",
                                      "Base plants that work: anything; Snapdragon hits the group.",
                                      "Fusions that shine: area hitters: Wal and chain, Pepper pult, Bulk lobber, Explode-o-nut, Kale storm."
                                  ],
                         "art":  [
                                     "     @@@@@",
                                     "    @( o x)@",
                                     "     \\_mm/",
                                     "    \\/|**|\\/",
                                     "      |__|",
                                     "      /  \\",
                                     "     /    \\"
                                 ]
                     },
    "Pigeon Feeder Zombie":  {
                                 "text":  [
                                              "Toughness: 300 · Speed: Normal",
                                              "Ability: every 8 s throws breadcrumbs 2 tiles ahead, and 2 Zombie Pigeons (50 toughness, flying, Fast) land there and peck the plant.",
                                              "Base plants that work: Lightning Reed\u0027s zaps jump between pigeons; Cabbage-pult hits them.",
                                              "Fusions that shine: Electric pea and Cloud reed clear whole flocks; Buz choy punches them as they land."
                                          ],
                                 "art":  [
                                             "  v      .---.",
                                             "     v  ( o  x)",
                                             "         \\_mm/",
                                             "  . . .--/|  |\\",
                                             "          |__|(o)",
                                             "          /  \\",
                                             "         _|  |_"
                                         ]
                             },
    "Stealth Imp":  {
                        "text":  [
                                     "Toughness: 150 · Speed: Fast",
                                     "Ability: invisible while it moves, so shooters can\u0027t aim at it. It shows up while it\u0027s eating.",
                                     "Base plants that work: Spikeweed hits whatever walks over it; Snapdragon and Potato Mine hit an area.",
                                     "Fusions that shine: Iceweed and Endurian (hit it without aiming), Wal and chain (area)."
                                 ],
                        "art":  [
                                    "    .  .",
                                    "   :(OO):",
                                    "  -\u0027 :: \u0027-",
                                    "    :  :"
                                ]
                    },
    "Flapjack Zombie":  {
                            "text":  [
                                         "Toughness: 700 · Speed: Normal",
                                         "Ability: swings a frying pan that hits the plant in front of it and the plants above and below.",
                                         "Weak to: Shock",
                                         "Base plants that work: Lightning Reed.",
                                         "Fusions that shine: Shock fusions, especially Buz choy (Melee + Shock) and Electric pea."
                                     ],
                            "art":  [
                                        "     .---.",
                                        "    ( o  x)",
                                        "     \\_mm/",
                                        "(==)--/|  |\\",
                                        "      |__|",
                                        "      /  \\",
                                        "     _|  |_"
                                    ]
                        },
    "Nacho-Naut Imp":  {
                           "text":  [
                                        "Toughness: 300 · Speed: Normal",
                                        "Ability: flies over your plants on a cheese jetpack, stunning the plants in the 3 x 3 square below it for 3 s every 2 s.",
                                        "Weak to: Ice",
                                        "Base plants that work: Cabbage-pult and Lightning Reed hit it (it\u0027s flying).",
                                        "Fusions that shine: Cold slaw (Lobbed + Ice: hits flying zombies and uses its weakness), Kale storm."
                                    ],
                           "art":  [
                                       "     .--.",
                                       "    [o x ]",
                                       "   --/||\\[]",
                                       "     /  \\[]",
                                       "    ~~~~~~"
                                   ]
                       },
    "Magma Zombie":  {
                         "text":  [
                                      "Toughness: 2400 (its hot cheese armour is 2200 of it) · Speed: Normal",
                                      "Ability: very tough, and bites twice as hard (200 per second).",
                                      "Weak to: Ice",
                                      "Base plants that work: Iceberg Lettuce freezes it; any attackers in numbers.",
                                      "Fusions that shine: Ice + damage fusions (Snow pea, Cold slaw, Ice snapdragon, Nippy cabbage)."
                                  ],
                         "art":  [
                                     "    .~~~~~.",
                                     "   ( o   x )",
                                     "   (~\\_mm/~)",
                                     "  --/~|  |~\\",
                                     "    ~~|__|~~",
                                     "      /  \\",
                                     "     _|  |_"
                                 ]
                     },
    "Treasure Yeti":  {
                          "text":  [
                                       "Toughness: 1500 · Speed: Normal",
                                       "Ability: turns up rarely and runs back off the lawn after 10 s. If you beat it first, it drops 300 sun. It doesn\u0027t eat plants.",
                                       "Base plants that work: lots of attackers in its lane.",
                                       "Fusions that shine: big hitters (Repeater, Solar flare, Wal and chain, Bulk lobber, Plant of all trades); Solar pea also adds its own 100 sun for the finishing hit."
                                   ],
                          "art":  [
                                      "     .wWWw.",
                                      "    ( o  o )",
                                      "    ( \\==/ )",
                                      "   /WW    WW\\",
                                      "  [$$]WWWWWW",
                                      "      W  W"
                                  ]
                      },
    "Buzz-Box":  {
                     "text":  [
                                  "Toughness: 1500 · Speed: Slow",
                                  "Ability: 4 to 10 ZomBees (50 toughness, flying, Fast) circle it and soak up shots. Every 10 s it sends them flying down random lanes. It can change lanes.",
                                  "Base plants that work: Lightning Reed and Bloomerang hit several bees at once.",
                                  "Fusions that shine: Cloud reed and Electric pea (chain zaps), Buz choy, and Atmospear, which slows the swarm."
                              ],
                     "art":  [
                                 "   *   .----.  *",
                                 "     * |::::|",
                                 "   *   |::::| *",
                                 "       ( o x)",
                                 "     --/|  |\\",
                                 "        /  \\",
                                 "       _|  |_"
                             ]
                 },
    "Gong Zombie":  {
                        "text":  [
                                     "Toughness: 600 · Speed: Slow",
                                     "Ability: every 10 s it bangs its gong and an Exploding Zombie (200 toughness) comes in its lane, up to 4. An Exploding Zombie blows up the first plant it reaches. The Gong Zombie stops calling them once it\u0027s down to half toughness (it loses the arm holding the stick).",
                                     "Base plants that work: hit the Gong Zombie hard early; Potato Mines catch the Exploding Zombies.",
                                     "Fusions that shine: any Fire hit lights an Exploding Zombie\u0027s fuse so it blows up where it stands, hurting the zombies around it, so Pepper pult and Fire pea turn them into weapons. Big hitters (Repeater, Solar flare) shut the gong down fast."
                                 ],
                        "art":  [
                                    "     .---.    _____",
                                    "    ( o  x)  | .-. |",
                                    "     \\_mm/   |( O )|",
                                    "   --/|  |\\--| \u0027-\u0027 |",
                                    "      |__|   |_____|",
                                    "      /  \\     | |",
                                    "     _|  |_"
                                ]
                    },
    "Qigong Zombie":  {
                          "text":  [
                                       "Toughness: 600 · Speed: Normal",
                                       "Ability: every 12 s it pushes out its palm and pulls every plant in its lane one tile toward it.",
                                       "Base plants that work: a Wall-nut can\u0027t be pulled, and it anchors the plants behind it too. Iceberg Lettuce stops it before it starts.",
                                       "Fusions that shine: every Wall-nut fusion is an anchor, so Pea-nut, Sun-nut and Heal-nut hold the lane and keep doing their job."
                                   ],
                          "art":  [
                                      "      .---.",
                                      "     ( -  -)",
                                      "      \\_oo/",
                                      " (((  =/|  |\\",
                                      "       |__|",
                                      "       /  \\",
                                      "     _/    \\_"
                                  ]
                      },
    "Drinking Zombie":  {
                            "text":  [
                                         "Toughness: 600 · Speed: Normal, then Fast",
                                         "Ability: once it has taken 300 damage it stops for 2 s to drink, then turns muscly: it moves and bites twice as fast and takes half damage.",
                                         "Base plants that work: lots of attackers in the lane to finish it in the 2 s it spends drinking; Iceberg Lettuce.",
                                         "Fusions that shine: big burst damage (Repeater, Solar flare, Bulk lobber, Wal and chain) to beat it before it drinks, and Ice + damage (Snow pea, Cold slaw) to slow it down after."
                                     ],
                            "art":  [
                                        "     .---.",
                                        "    ( o  x)  _",
                                        "     \\_mm/  [ ]",
                                        "   --/|  |\\/|_|",
                                        "      |__|",
                                        "      /  \\",
                                        "     _|  |_"
                                    ]
                        },
    "Cart Hawker":  {
                        "text":  [
                                     "Toughness: 600 · Speed: Slow",
                                     "Ability: pushes a cart full of Zombie Piggies and lets 2 of them out every 5 s. A piggy has 90 toughness and is Fast. A beaten piggy turns into a ham worth 10 sun (guess: in the original it just turns into ham).",
                                     "Base plants that work: Snapdragon and Lightning Reed hit several piggies at once; Spikeweed hurts every one that runs over it.",
                                     "Fusions that shine: Electric pea, Cloud reed and Buz choy chain through whole herds and collect the ham; Wal and chain swats a group at once."
                                 ],
                        "art":  [
                                    "     .---.     ___________",
                                    "    ( o  x)   | @   @   @ |",
                                    "     \\_mm/    |___________|",
                                    "   --/|  |\\---\u0027  O     O",
                                    "      |__|",
                                    "      /  \\",
                                    "     _|  |_"
                                ]
                    },
    "Hammer Zombie":  {
                          "text":  [
                                       "Toughness: 600 · Speed: Normal",
                                       "Ability: spins its hammer for 8 s, knocking straight shots back at the plant that fired them. Then it\u0027s tired for 6 s and takes double damage. Lobbed shots, zaps and ground attacks aren\u0027t knocked back.",
                                       "Weak to: Fire",
                                       "Base plants that work: Snapdragon, Spikeweed, Cabbage-pult and Lightning Reed all ignore the spin; shooters can wait for it to tire.",
                                       "Fusions that shine: Pepper pult (Lobbed + Fire, so it\u0027s never knocked back and uses the weakness), Iceweed and Endurian."
                                   ],
                          "art":  [
                                      "     .---.",
                                      "    ( o  x)",
                                      "     \\_mm/",
                                      " @==--/|  |\\",
                                      "      |__|",
                                      "      /  \\",
                                      "     _|  |_"
                                  ]
                      },
    "Magician Zombie":  {
                            "text":  [
                                         "Toughness: 555 · Speed: Normal",
                                         "Ability: every 8 s pulls a Zombie Dove (50 toughness, flying) out of its hat, up to 7. Every 15 s it waves its wand and teleports itself and the zombie in front of it 2 tiles forward. Any Ice hit interrupts a trick.",
                                         "Base plants that work: Iceberg Lettuce freezes it before its tricks; Cabbage-pult and Lightning Reed hit the doves.",
                                         "Fusions that shine: Cold slaw (lobs hit the doves and the ice stops its tricks), Kale storm, Snow pea."
                                     ],
                            "art":  [
                                        "      _____",
                                        "     |     |",
                                        "    _|_____|_",
                                        "     ( o  x)",
                                        "      \\_mm/",
                                        "  *---/|  |\\",
                                        "       |__|",
                                        "       /  \\",
                                        "      _|  |_"
                                    ]
                        },
    "Red Boy Imp":  {
                        "text":  [
                                     "Toughness: 800 · Speed: Normal",
                                     "Ability: every 6 s throws 4 fireballs (100 damage each) at the plant in front of it. At half toughness it throws one giant fireball down its lane that burns every plant it touches.",
                                     "Weak to: Ice",
                                     "Base plants that work: any Ice hit puts the giant fireball out, so Iceberg Lettuce does it; Aloe heals the fireball damage.",
                                     "Fusions that shine: Ice fusions with damage (Snow pea, Ice snapdragon, Cold slaw) put the fire out and use its weakness; Heal-nut soaks the small fireballs."
                                 ],
                        "art":  [
                                    "       ,^,",
                                    "      (o x)",
                                    "    ~~/||\\----\u003e*",
                                    "      /  \\"
                                ]
                    },
    "Shield Guardian Zombie":  {
                                   "text":  [
                                                "Toughness: 1700 (its bronze shield, painted with a zombie face and a brain, is 1500 of it) · Speed: Slow",
                                                "Ability: the shield blocks straight and lobbed shots from the front.",
                                                "Base plants that work: zaps, Spikeweed, explosions and Bonk Choy all get past the shield, and Magnet-shroom pulls it off (it\u0027s metal).",
                                                "Fusions that shine: Electro magnet-shroom (Shock + 4x damage to metal), Piercing plants (Cactus, Ninja star flower, Solar flare), and Mag-nut, which wears the shield."
                                            ],
                                   "art":  [
                                               "   .-----.  .---.",
                                               "   | ._. | ( o  x)",
                                               "   |(o o)|  \\_mm/",
                                               "   | {B} |--/|  |\\",
                                               "   \u0027-----\u0027   |__|",
                                               "             /  \\",
                                               "            _|  |_"
                                           ]
                               },
    "Newspaper Zombie":  {
                             "text":  [
                                          "Toughness: 350 (the newspaper is 150 of it) · Speed: Normal, then Fast",
                                          "Ability: reads its newspaper as it walks. Once the paper is shot away it gets angry and fast.",
                                          "Base plants that work: anything that attacks; a Wall-nut slows it down after it gets angry.",
                                          "Fusions that shine: big hitters (Repeater, Fire pea) finish it quickly once it\u0027s angry."
                                      ],
                             "art":  [
                                         "     .---.",
                                         "    ( o  x)",
                                         " [##]\\_mm/",
                                         " [##]/|  |\\",
                                         " [##] |__|",
                                         "      /  \\",
                                         "     _|  |_"
                                     ]
                         },
    "Ducky Tube Zombie":  {
                              "text":  [
                                           "Toughness: 200 · Speed: Normal",
                                           "Ability: swims down the water lanes in a rubber duck tube.",
                                           "Base plants that work: anything that attacks, on a Lily Pad."
                                       ],
                              "art":  [
                                          "     .---.",
                                          "    ( o  x)",
                                          "     \\_mm/",
                                          "   --/|  |\\",
                                          "  .~~~~~~~~.",
                                          " (  @@@@@@  )",
                                          "~~\u0027~~~~~~~~\u0027~~"
                                      ]
                          },
    "Snorkel Zombie":  {
                           "text":  [
                                        "Toughness: 300 · Speed: Normal",
                                        "Ability: swims under the water, where plants can\u0027t hit it. It only comes up to eat.",
                                        "Base plants that work: Bonk Choy and Potato Mine on a Lily Pad, and anything that hits it while it\u0027s eating.",
                                        "Fusions that shine: Melee fusions (Beat choy, Buz choy) hit it as soon as it surfaces."
                                    ],
                           "art":  [
                                       "          o",
                                       "          |",
                                       "    ~~~~~~|~~~~",
                                       "     .---.|",
                                       "    ( o  x)",
                                       "~~~~~~~~~~~~~~~~"
                                   ]
                       },
    "Dolphin Rider Zombie":  {
                                 "text":  [
                                              "Toughness: 500 · Speed: Fast until it jumps, then Normal",
                                              "Ability: rides a dolphin down the water lanes and jumps over the first plant it reaches.",
                                              "Base plants that work: let it jump a cheap plant on a Lily Pad.",
                                              "Fusions that shine: Tall-nut and Plant of all trades are too tall to jump."
                                          ],
                                 "art":  [
                                             "     .---.",
                                             "    ( o  x)",
                                             "     \\_mm/",
                                             "   --/|  |\\_",
                                             "  \u003c=========\u003e",
                                             " ~~~\\_/~~~~~~~~"
                                         ]
                             },
    "Zomboni":  {
                    "text":  [
                                 "Toughness: 1350 · Speed: Slow",
                                 "Ability: a vehicle: flattens every plant it reaches, and leaves a trail of ice that nothing can be planted on. Bobsled Teams ride on the ice.",
                                 "Base plants that work: Spikeweed pops its tires and wrecks it.",
                                 "Fusions that shine: Iceweed pops it too; big hitters stop it before it reaches your plants."
                             ],
                    "art":  [
                                "      .---.______",
                                "     ( o  x)     |",
                                "      \\_mm/      |",
                                "   [===========] |",
                                "   [===========]-\u0027",
                                "   (O)       (O)"
                            ]
                },
    "Bobsled Team":  {
                         "text":  [
                                      "Toughness: 600 for the sled, then 4 zombies of 200 · Speed: Fast",
                                      "Ability: races along a Zomboni\u0027s ice. When the ice ends, the four riders jump off and walk.",
                                      "Base plants that work: Spikeweed pops the sled; area damage (Snapdragon) hits all four riders.",
                                      "Fusions that shine: area hitters (Wal and chain, Pepper pult) and chain lightning."
                                  ],
                         "art":  [
                                     "   .-.  .-.  .-.  .-.",
                                     "  (x o)(x o)(x o)(x o)",
                                     "  _|_|__|_|__|_|__|_|_",
                                     "  \\__________________/="
                                 ]
                     },
    "Jack-in-the-Box Zombie":  {
                                   "text":  [
                                                "Toughness: 500 · Speed: Normal",
                                                "Ability: winds its box as it walks. Some time after it reaches the lawn, the box pops and flattens every plant in the 3 x 3 square around it.",
                                                "Base plants that work: Magnet-shroom pulls the box away; anything that kills it fast.",
                                                "Fusions that shine: Mag-nut and Electro magnet-shroom (the box is metal)."
                                            ],
                                   "art":  [
                                               "     .---.   ___",
                                               "    ( o  x) | ? |",
                                               "     \\_mm/  |___|",
                                               "   --/|  |\\--\u0027",
                                               "      |__|",
                                               "      /  \\",
                                               "     _|  |_"
                                           ]
                               },
    "Pogo Zombie":  {
                        "text":  [
                                     "Toughness: 500 · Speed: Fast",
                                     "Ability: bounces over every plant it reaches on its pogo stick.",
                                     "Base plants that work: Magnet-shroom pulls the stick, and then it walks.",
                                     "Fusions that shine: Tall-nut and Plant of all trades knock it off its stick; Mag-nut wears the stick."
                                 ],
                        "art":  [
                                    "     .---.",
                                    "    ( o  x)",
                                    "     \\_mm/",
                                    "   --/|  |\\",
                                    "      |__|",
                                    "       ||",
                                    "      (\\/)"
                                ]
                    },
    "Bungee Zombie":  {
                          "text":  [
                                       "Toughness: 450 · Speed: doesn\u0027t walk",
                                       "Ability: drops from the sky onto one of your plants, waits 3 s, then flies off with it.",
                                       "Base plants that work: anything that hits it in those 3 s.",
                                       "Fusions that shine: Lobbed and Shock fusions, which reach it from anywhere in the lane."
                                   ],
                          "art":  [
                                      "        |",
                                      "        |",
                                      "      .---.",
                                      "     ( o  x)",
                                      "   \\/ \\_mm/ \\/",
                                      "      |##|"
                                  ]
                      },
    "Catapult Zombie":  {
                            "text":  [
                                         "Toughness: 650 · Speed: Slow",
                                         "Ability: a vehicle: parks near the edge of the roof and lobs 20 basketballs (75 each) at the plant furthest back in its lane, then drives on, flattening plants.",
                                         "Base plants that work: Spikeweed pops it; lobbers and Lightning Reed reach it where it parks.",
                                         "Fusions that shine: Bulk lobber and Pepper pult hit it hard from far away."
                                     ],
                            "art":  [
                                        "              @",
                                        "      .---.  /",
                                        "     ( o  x)/",
                                        "   .-\\_mm/-\u0027__",
                                        "   |=========|",
                                        "   (O)     (O)"
                                    ]
                        },
    "Gargantuar":  {
                       "text":  [
                                    "Toughness: 3000 · Speed: Slow",
                                    "Ability: smashes the plant in front of it flat in one hit (a Tall-nut or Plant of all trades takes two). When it\u0027s down to half toughness it throws its Imp 3 tiles ahead.",
                                    "Base plants that work: Potato Mines, Iceberg Lettuce to stop it, and lots of attackers.",
                                    "Fusions that shine: Tall-nut buys time; Ice + damage fusions slow it while they hit; Explode-o-nut blows up as it\u0027s smashed (the smash counts as eating it)."
                                ],
                       "art":  [
                                   "          .--.",
                                   "         (o x )   \u003c- Imp on its back",
                                   "     .---\u0027||\u0027--.",
                                   "    ( O     X  )",
                                   "     \\ ====== /",
                                   "  H--/|      |\\",
                                   "  H   |      |",
                                   "  H   |__  __|",
                                   "  H   /  ||  \\",
                                   "     /__/  \\__\\"
                               ]
                   },
    "Es-Garg-ot":  {
                       "text":  [
                                    "Toughness: 4000 · Speed: Slow",
                                    "Ability: spits slime on the plants in its lane and the lane beside it, 6 tiles ahead (20 damage per second while they stand in it). Every 15 s it hides in its shell and rolls forward 3 tiles, flattening plants, then crawls back. It can change lanes.",
                                    "Weak to: Fire (guess)",
                                    "Base plants that work: Snapdragon (Fire), and Aloe to heal slimed plants.",
                                    "Fusions that shine: Fire fusions (Pepper pult, Solar flare, Fire pea) and Heal-nut, which out-heals the slime."
                                ],
                       "art":  [
                                   "        .-\"\"\"\"-.",
                                   "       /  .--.  \\",
                                   "      |  ( @@ )  |",
                                   "       \\  \u0027--\u0027  /",
                                   "  ( o x)\u0027-.__.-\u0027",
                                   "  /\\_mm/__________",
                                   " ~~~~~~~~~~~~~~~~~~~"
                               ]
                   },
    "Dr. Zomboss\u0027s Zombot":  {
                                      "text":  [
                                                   "Toughness: 20000 (guess) · Speed: doesn\u0027t move; stands at the far end of the lawn",
                                                   "Ability: the final boss of the update. Drops zombies onto the lawn, and stomps the back two columns every 30 s. Rolls a fireball down a lane (burns every plant it touches) or an iceball (freezes them for 10 s).",
                                                   "Base plants that work: any Ice hit puts a fireball out; any Fire hit melts an iceball. Iceberg Lettuce and Snapdragon cover both.",
                                                   "Fusions that shine: having both Fire and Ice fusions on the lawn; Ice snapdragon and Torch-wood are good partners."
                                               ],
                                      "art":  [
                                                  "      ._________.",
                                                  "     / [o]   [x] \\",
                                                  "    |   _______   |",
                                                  "    |  |vvvvvvv|  |",
                                                  "    |  |^^^^^^^|  |",
                                                  "     \\___________/",
                                                  "     /|    |    |\\",
                                                  "    /_|____|____|_\\"
                                              ]
                                  }
};