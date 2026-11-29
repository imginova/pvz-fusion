# PvZ Fusion: handoff for Claude

A PvZ fan game with plant fusion, drawn in ASCII: a design notebook (the `.md` files) plus the game built from it (2026-11-28). Start with [README.md](README.md), which has the rules, the stat key, the recipe list and what each game file does.

## The game

- **Plain browser game, same layout as the owner's other games** (Backyard Brawl, Lawn Legends): `index.html` is a page fragment (no doctype/html/head/body; the Artifact publisher adds them, and double-clicking still works), `style.css`, and classic scripts in `js/` that share one global scope, so **load order matters and top-level names must be unique across files**. Every file has a beginner-friendly header comment; keep that style.
- **Owner's choices (2026-11-28):** Adventure levels (23, ending with the Zombot), everything from the notebook in the first version, and fusions are **discovered** by trying (the almanac shows ??? until found).
- **Fusing:** planting a seed on a plant fuses them if `fuseResult` (`plants.js`) finds a recipe; otherwise nothing is spent. Ultra fusions are made with the **Glove** (pick up a fusion, drop it on another; pays the ultra's `extra` sun). The glove also moves plants, 10 s cooldown (a guess).
- **The notebook is the source of truth.** Numbers are copied into `js/plants.js` / `js/zombies.js` by hand; the almanac pictures and card text are copied automatically by `tools/make-cards.ps1` into `js/cards.js` (this computer has PowerShell but no Node.js or Python). When a card changes, update both.
- **Choices Claude made that aren't in the notebook** (tell the owner if asked): lawn mowers (`MOWERS`), sun from the sky, wave sizes (`wavePoints` in `levels.js`), zombie speeds (Slow 1/8, Fast 1/2.5 tiles per s), birds peck at 50/s, Lightning Reed zaps every 2 s, Gong's lit Exploding Zombie does 300 to its 3 x 3, Red Boy's giant fireball burns every plant it reaches (an Ice plant puts it out), the Zombot drops a zombie every 9-13 s, stomps columns 8-9 every 30 s and rolls a ball every 12 s.
- **Balance (2026-11-28):** tested only with a simple bot that barely fuses. After easing (start sun 50 → 100, sky sun every 9 → 7 s, smaller waves, flag waves ×2, boss drops slower, boss level 800 sun + sun every 4 s) it wins levels 1-3 every time, about a quarter to half of the middle levels, and the boss about 1 in 6. A person who fuses should do better. Not play-tested by a person; sounds never heard by Claude.
- **Testing:** the browser pane can't run local files, so serve the folder with a small PowerShell `HttpListener` script on localhost (there's no Node/Python here) and open it there. `window.pvz` gives the level (`pvz.G`) and `pvz.speed`. Test saves land in that test browser, not the owner's.
- **Save:** `store` key `pvzfusion:progress` = `{ level, beaten, found, seenZ }`. It only ever grows; keep unknown keys. The seeds you picked last are `pvzfusion:lastSeeds`.
- **Private Artifact link:** see "Publishing" below.

## Hosting (the public website)

- **Repository:** https://github.com/imginova/pvz-fusion (public, made by the owner on github.com; this computer has no `gh`). **Website:** https://imginova.github.io/pvz-fusion/ once Pages is on.
- One-time setting on github.com: repo **Settings → Pages → Source = GitHub Actions**. A deploy that ran before that was set fails; "Run workflow" on the Actions tab (or any later merge) deploys.
- `.github/workflows/deploy.yml` and `tools/build.js` are copied from Backyard Brawl: every push and pull request checks that each script parses, builds `dist/` (gitignored) by wrapping the `index.html` fragment in a real page, and a push to `main` deploys it. The build adds `?v=<commit>` to each file link so browsers don't keep old scripts. It isn't run locally (no Node.js here); GitHub runs it.
- **Workflow (like the owner's other games):** after the first push, every change goes on a new branch from the latest `origin/main` (`git fetch` first: the owner may commit in the browser). Push the branch and give the owner the compare link `https://github.com/imginova/pvz-fusion/compare/main...<branch>?expand=1` to click **Create pull request**, then **Merge**. Never push straight to `main` after the first push. Commit only when asked, as `imginova <107283216+imginova@users.noreply.github.com>` (set in this repo's local git config).

## Publishing (the private Artifact link)

- **Link:** https://claude.ai/artifact/DfFepkfGEhqEzgQYprbWgw (private: only the owner and people they share it with through the page's Share menu).
- **After every game change, republish it** so the owner can play right away. The Artifact tool only takes files under the session's working directory or scratchpad, so when the session starts somewhere else (like `C:\git\bbcn`), copy `index.html`, `style.css` and `js\*.js` into a scratchpad folder and publish from there with `root` set to it. Publish `index.html` and pass every other file in `files` (`style.css` and all twelve `js/...` scripts). From a new session, first `read` the link, then publish with that `url`, or a separate link is made.

## Working agreements

- **The owner draws new plants; Claude turns the drawings into ASCII.** Plants that already exist in an official PvZ game other than PvZ3: Evolved are drawn by Claude from their in-game look; the owner won't send drawings for those. When the owner names an existing design to use instead (a PvZ3: Evolved plant, a PvZ Fusion plant), look it up (the PvZ wiki at plantsvszombies.wiki.gg, the PvZ Fusion wiki at pvzfusion.wiki.gg) and draw that; borrow only the look, never the abilities.
- Every plant gets an ASCII picture and a stat card in the same format as the others. Stats Claude made up are marked *(guess)* until the owner confirms them.
- **Zombies are official only** (any PvZ game; https://plantsvszombies.wiki.gg/wiki/Gallery_of_zombies is a good place to look), drawn by Claude. Zombies should make fusing worth it (weaknesses, two problems at once, things fusions can use), but **never just punish unfused plants**: every zombie must be beatable with base plants alone.
- Keep the ASCII to plain ASCII characters so it lines up if it goes into a game later.
- When a plant is added or changed, update its card, the "Fuses into" line of each parent in `plants/base.md`, and the recipe list in `README.md`.
- The owner is young and new to programming: plain language, no jargon.
- Commit only when asked. Commit as `imginova <107283216+imginova@users.noreply.github.com>`, never a work email. Changes land as pull requests (see "Hosting").
- **It stays a free fan game:** no price, ads or donations, and the title screen says it's not affiliated with PopCap Games or Electronic Arts.
