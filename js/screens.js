/* =====================================================================
   screens.js: everything outside the lawn itself. The title, the level
   list, picking seeds, the almanac, the win / lose box, pausing and
   How to play.

   Only one screen shows at a time; the others have the `hidden`
   attribute. show('levels') hides every screen and shows that one.
   ===================================================================== */

let currentScreen = 'title';
let paused = false;
let pickLevel = 0;          // the level whose seeds are being picked
let picked = [];            // the seeds picked so far
let almanacTab = 'plants';
let almanacSel = 'peashooter';

function show(name) {
  for (const s of ['title', 'levels', 'seeds', 'game', 'almanac']) $('scr-' + s).hidden = s !== name;
  currentScreen = name;
  $('overlay').hidden = true;
  if (name === 'levels') buildLevels();
  if (name === 'almanac') buildAlmanac();
}

// ---- The level list --------------------------------------------------------------
function buildLevels() {
  $('levelList').innerHTML = LEVELS.map((L, i) => {
    // A heading where each area starts.
    const head = i === 0 || LEVELS[i - 1].area !== L.area ? `<h3 class="area-head">${esc(AREAS[L.area].name)}</h3>` : '';
    const locked = i > progress.level;
    const beaten = !locked && i < (progress.beaten || 0);
    const news = L.newZ.map(id => ZOMBIES[id].name).join(', ');
    return head + `<button class="level ${locked ? 'locked' : ''} ${beaten ? 'beaten' : ''}" data-level="${i}" ${locked ? 'disabled' : ''}>`
      + `<span class="lv-num">${i + 1}</span><span class="lv-name">${locked ? '???' : esc(L.name)}</span>`
      + `<span class="lv-info">${locked ? 'Locked' : (news ? 'New: ' + esc(news) : 'A bit of everything')}`
      + `${!locked && L.reward ? ` &middot; Wins: ${esc(PLANTS[L.reward].name)}` : ''}${beaten ? ' &middot; <b>done</b>' : ''}</span></button>`;
  }).join('');
  const fusions = FUSION_IDS.filter(id => progress.found.includes(id)).length;
  $('levelsFound').textContent = `Fusions found: ${fusions} / ${FUSION_IDS.length}`;
}

function chooseLevel(i) {
  if (i > progress.level) return;
  // The first level teaches the basics with Peashooter alone.
  if (LEVELS[i].seeds) return beginLevel(i, LEVELS[i].seeds);
  pickLevel = i;
  const owned = ownedSeeds();
  const last = store.get('lastSeeds', []).filter(id => owned.includes(id));
  picked = (last.length ? last : owned).slice(0, slotCount());
  show('seeds');
  buildSeeds();
}

const ownedSeeds = () => BASE_IDS.filter(id => progress.found.includes(id));
const slotCount = () => Math.min(slotsFor(Math.max(pickLevel, progress.level)), ownedSeeds().length);

// ---- Picking seeds ----------------------------------------------------------------
function buildSeeds() {
  const L = LEVELS[pickLevel];
  $('seedsTitle').textContent = `${AREAS[L.area].name} ${pickLevel + 1}. ${L.name}`;
  $('seedsSlots').textContent = `Pick ${slotCount()} seeds (${picked.length} picked)`;
  $('seedsPicked').innerHTML = picked.map(id => seedCard(id, true)).join('') || '<span class="dim">None yet</span>';
  $('seedsOwned').innerHTML = ownedSeeds().map(id => seedCard(id, false, picked.includes(id))).join('');
  const pool = L.boss ? ['zombot'] : poolFor(pickLevel);
  $('seedsZombies').innerHTML = pool.map(id => {
    const z = ZOMBIES[id];
    return `<div class="zprev ${L.newZ.includes(id) ? 'new' : ''}"><pre style="color:${z.color}">${esc(z.mini.join('\n'))}</pre>`
      + `<span>${esc(z.name)}${L.newZ.includes(id) ? ' <b>NEW</b>' : ''}</span></div>`;
  }).join('');
  $('seedsHint').textContent = L.hint || '';
  $('btnStart').disabled = !picked.length;
}

function seedCard(id, inBar, used) {
  const p = PLANTS[id];
  return `<button class="seedpick ${used ? 'used' : ''}" data-pick="${id}" data-bar="${inBar ? 1 : 0}" title="${esc(p.tip || '')}">`
    + `<pre style="color:${p.color}">${esc(p.mini.join('\n'))}</pre><span>${esc(p.name)}</span><span class="sun-cost">${p.cost}</span></button>`;
}

function togglePick(id) {
  if (picked.includes(id)) picked = picked.filter(x => x !== id);
  else if (picked.length < slotCount()) picked.push(id);
  buildSeeds();
}

function beginLevel(i, seeds) {
  if (!LEVELS[i].seeds) store.set('lastSeeds', seeds);
  startLevel(i, seeds);
  show('game');
  buildLawn();
  paused = false;
  $('pauseBox').hidden = true;
  if (LEVELS[i].hint) { toast(LEVELS[i].hint); G.toast.t = 8; }
  wakeLoop();
}

// ---- Win / lose ---------------------------------------------------------------------
function showResult() {
  const box = $('overlay');
  box.hidden = false;
  if (G.won) {
    let html = `<h2 class="good">LEVEL COMPLETE!</h2>`;
    if (G.reward) {
      const p = PLANTS[G.reward];
      const card = CARDS[p.name];
      html += `<p>You got a new plant: <b>${esc(p.name)}</b></p><pre class="pop-art" style="color:${p.color}">${esc(card ? card.art.join('\n') : '')}</pre>`
        + `<p class="dim small">${esc(p.tip || '')}</p>`;
    }
    if (G.L.boss) html += `<p>You beat Dr. Zomboss! That's the end of the first update. Can you find every fusion?</p>`;
    const next = G.li + 1 < LEVELS.length;
    html += `<div class="row">${next ? '<button data-act="next">Next level</button>' : ''}<button data-act="levels">Level list</button></div>`;
    box.innerHTML = `<div class="panel">${html}</div>`;
  } else {
    box.innerHTML = `<div class="panel"><h2 class="bad">THE ZOMBIES ATE YOUR BRAINS!</h2>`
      + `<p class="dim">${esc(G.eatenBy || 'A zombie')} got into your house.</p>`
      + `<div class="row"><button data-act="retry">Try again</button><button data-act="levels">Level list</button></div></div>`;
  }
}

// ---- Pause ---------------------------------------------------------------------------
function setPaused(on) {
  if (!G || G.over || currentScreen !== 'game') return;
  paused = on;
  $('pauseBox').hidden = !on;
  if (!on) wakeLoop();
}

// ---- The almanac ----------------------------------------------------------------------
function buildAlmanac() {
  document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('picked', b.dataset.tab === almanacTab));
  let html = '';
  if (almanacTab === 'plants') {
    const groups = [['Base plants', BASE_IDS], ['Fusions', FUSION_IDS.filter(id => PLANTS[id].type === 'fusion')],
      ['Ultra fusions', FUSION_IDS.filter(id => PLANTS[id].type === 'ultra')]];
    for (const [title, ids] of groups) {
      const n = ids.filter(id => progress.found.includes(id)).length;
      html += `<h3>${title} <span class="dim">${n} / ${ids.length}</span></h3><div class="agrid">`;
      for (const id of ids) {
        const p = PLANTS[id];
        const known = progress.found.includes(id);
        html += `<button class="acell ${almanacSel === id ? 'picked' : ''}" data-alm="${id}">`
          + `<pre style="color:${known ? p.color : '#445'}">${esc(known ? p.mini.join('\n') : '\n  ???\n')}</pre>`
          + `<span>${known ? esc(p.name) : '???'}</span></button>`;
      }
      html += '</div>';
    }
  } else {
    const ids = Object.values(ZOMBIES).filter(z => !z.hidden).map(z => z.id);
    const n = ids.filter(id => progress.seenZ.includes(id)).length;
    html += `<h3>Zombies <span class="dim">${n} / ${ids.length}</span></h3><div class="agrid">`;
    for (const id of ids) {
      const z = ZOMBIES[id];
      const known = progress.seenZ.includes(id);
      html += `<button class="acell ${almanacSel === id ? 'picked' : ''}" data-alm="${id}">`
        + `<pre style="color:${known ? z.color : '#445'}">${esc(known ? z.mini.join('\n') : '\n  ???\n')}</pre>`
        + `<span>${known ? esc(z.name) : '???'}</span></button>`;
    }
    html += '</div>';
  }
  $('almanacList').innerHTML = html;
  buildAlmanacCard();
}

function buildAlmanacCard() {
  const p = PLANTS[almanacSel];
  const z = ZOMBIES[almanacSel];
  const thing = p || z;
  if (!thing) { $('almanacCard').innerHTML = ''; return; }
  const known = p ? progress.found.includes(p.id) : progress.seenZ.includes(z.id);
  if (!known) {
    $('almanacCard').innerHTML = `<h2>???</h2><p class="dim">${p ? (p.type === 'base'
      ? 'Win it by beating a level.'
      : 'Not found yet. Plant one plant on top of another to find new fusions!') : 'You haven\'t met this zombie yet.'}</p>`;
    return;
  }
  const card = CARDS[thing.name] || { art: thing.mini, text: [] };
  let recipe = '';
  if (p && p.from) {
    const other = p.id === 'allTrades' ? ' (or Pea-nut + Sunny mine)' : '';
    recipe = `<p class="recipe">Made from: ${esc(PLANTS[p.from[0]].name)} + ${esc(PLANTS[p.from[1]].name)}`
      + `${p.extra ? ` + ${p.extra} sun` : ''}${esc(other)}<br>Total sun: ${p.total}</p>`;
  }
  $('almanacCard').innerHTML = `<h2>${esc(thing.name)}</h2><pre class="big-art" style="color:${thing.color}">${esc(card.art.join('\n'))}</pre>`
    + recipe + `<ul>${card.text.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
}
