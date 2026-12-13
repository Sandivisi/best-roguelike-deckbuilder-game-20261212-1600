// Cinderpath — climb the Ashen Spire, draft your deck, slay the Pyre Sovereign.
// This file owns the run state machine and all input; rendering is render.js,
// combat rules are combat.js, and the card / enemy / map data live beside them.

import { CARDS, RELICS, REWARD_POOL, STARTER_DECK, cardDef, makeCard, needsTarget } from './cards.js';
import { BATTLE_POOLS, ELITE_POOL } from './enemies.js';
import { generateMap, nodeById, reachableNodes } from './map.js';
import { canPlay, combatGold, endPlayerTurn, playCard, startCombat } from './combat.js';
import { EVENTS } from './events.js';
import {
  combatHtml, deckHtml, endHtml, eventHtml, mapHtml, removeHtml,
  restHtml, rewardHtml, shopHtml, titleHtml, topbarHtml,
} from './render.js';

const stage = document.getElementById('stage');
const topbar = document.getElementById('topbar');
const toastEl = document.getElementById('toast');

// Seeded RNG so a run can be replayed with ?seed=1234.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const seedParam = new URLSearchParams(location.search).get('seed');
let rng = mulberry32(seedParam ? Number(seedParam) : (Date.now() % 2147483647));

let screen = 'title';
let run = null;
let combat = null;
let nodeType = 'battle';
let reward = null;
let shop = null;
let event = null;
let restMode = 'choose';
let returnScreen = 'map';
let toastTimer = 0;

function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

// Tiny synth blips; created lazily on the first user gesture.
let audioCtx = null;
function blip(freq, dur = 0.09, type = 'triangle', gain = 0.05) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const amp = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, audioCtx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    osc.connect(amp).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch { /* sound is decoration only */ }
}

function bestFloor() {
  try { return Number(localStorage.getItem('cinderpath-best') || 0); } catch { return 0; }
}
function recordBest(floor) {
  try {
    if (floor > bestFloor()) localStorage.setItem('cinderpath-best', String(floor));
  } catch { /* private mode */ }
}

function render() {
  topbar.innerHTML = topbarHtml(run, screen);
  if (screen === 'title') stage.innerHTML = titleHtml(bestFloor());
  else if (screen === 'map') stage.innerHTML = mapHtml(run);
  else if (screen === 'combat') stage.innerHTML = combatHtml(run, combat, nodeType);
  else if (screen === 'reward') stage.innerHTML = rewardHtml(run, reward);
  else if (screen === 'rest') stage.innerHTML = restHtml(run, restMode);
  else if (screen === 'shop') stage.innerHTML = shopHtml(run, shop);
  else if (screen === 'remove') stage.innerHTML = removeHtml(run);
  else if (screen === 'event') stage.innerHTML = eventHtml(event);
  else if (screen === 'deck') stage.innerHTML = deckHtml(run);
  else if (screen === 'over') stage.innerHTML = endHtml(run, false);
  else if (screen === 'victory') stage.innerHTML = endHtml(run, true);
}

function startRun() {
  if (!seedParam) rng = mulberry32(Date.now() % 2147483647);
  run = {
    hp: 72, maxHp: 72, gold: 60,
    deck: STARTER_DECK.map((id) => makeCard(id)),
    relics: [], map: generateMap(rng), currentId: null,
    floor: 0, kills: 0,
  };
  combat = null;
  screen = 'map';
  blip(392, 0.14);
  render();
}

function pickWeightedCard() {
  const roll = rng();
  const rarity = roll < 0.58 ? 'common' : roll < 0.88 ? 'uncommon' : 'rare';
  const pool = REWARD_POOL.filter((id) => CARDS[id].rarity === rarity);
  return pool[Math.floor(rng() * pool.length)];
}

function draftChoices(count = 3) {
  const out = new Set();
  while (out.size < count) out.add(pickWeightedCard());
  return [...out];
}

function unownedRelic() {
  const pool = Object.keys(RELICS).filter((id) => !run.relics.includes(id));
  return pool.length ? pool[Math.floor(rng() * pool.length)] : null;
}

function gainRelic(id) {
  if (!id) return null;
  run.relics.push(id);
  if (id === 'ember_heart') {
    run.maxHp += 8;
    run.hp = Math.min(run.maxHp, run.hp + 8);
  }
  return id;
}

function enterNode(id) {
  const reachable = reachableNodes(run.map, run.currentId);
  const node = reachable.find((n) => n.id === id);
  if (!node) return;
  run.currentId = node.id;
  run.floor = node.row + 1;
  node.done = true;
  nodeType = node.type;
  recordBest(run.floor);

  if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
    const pool = node.type === 'boss' ? [['pyre_sovereign']]
      : node.type === 'elite' ? ELITE_POOL : BATTLE_POOLS;
    const ids = pool[Math.floor(rng() * pool.length)];
    combat = startCombat(run, ids, rng);
    screen = 'combat';
    blip(196, 0.16, 'sawtooth', 0.04);
  } else if (node.type === 'rest') {
    restMode = 'choose';
    screen = 'rest';
  } else if (node.type === 'shop') {
    shop = {
      cards: draftChoices(3).map((cardId) => ({
        id: cardId, sold: false,
        price: CARDS[cardId].rarity === 'rare' ? 150 : CARDS[cardId].rarity === 'uncommon' ? 95 : 60,
      })),
      relic: (() => { const id = unownedRelic(); return id ? { id, price: 145 } : null; })(),
      removed: false,
    };
    screen = 'shop';
  } else {
    event = EVENTS[Math.floor(rng() * EVENTS.length)];
    screen = 'event';
  }
  render();
}

function finishCombatIfOver() {
  if (!combat || !combat.over) return false;
  run.kills += combat.enemies.filter((e) => e.hp <= 0).length;
  if (!combat.won) {
    screen = 'over';
    blip(98, 0.5, 'sawtooth', 0.06);
    render();
    return true;
  }
  if (nodeType === 'boss') {
    screen = 'victory';
    blip(784, 0.4);
    render();
    return true;
  }
  let gold = combatGold(combat, rng);
  if (run.relics.includes('lucky_coal')) gold = Math.round(gold * 1.25);
  run.gold += gold;
  let healed = 0;
  if (run.relics.includes('blood_ruby')) {
    healed = Math.min(4, run.maxHp - run.hp);
    run.hp += healed;
  }
  const relic = nodeType === 'elite' ? gainRelic(unownedRelic()) : null;
  reward = { gold, healed, choices: draftChoices(3), relic };
  screen = 'reward';
  blip(659, 0.22);
  render();
  return true;
}

// Floating combat numbers over the fighter that just got hit / healed.
function showEvents(events) {
  for (const ev of events) {
    if (!ev.amount) continue;
    const el = ev.who === 'player'
      ? document.getElementById('fighter-player')
      : document.getElementById(`fighter-enemy-${combat.enemies.indexOf(ev.who)}`);
    if (!el) continue;
    const num = document.createElement('div');
    num.className = `floatnum ${ev.kind === 'dmg' ? '' : ev.kind}`;
    num.textContent = ev.kind === 'heal' ? `+${ev.amount}` : ev.kind === 'blockn' ? `⛨+${ev.amount}` : `-${ev.amount}`;
    num.style.left = `${el.offsetLeft + el.offsetWidth / 2 - 24 + (Math.random() * 36 - 18)}px`;
    num.style.top = `${el.offsetTop + 70}px`;
    stage.appendChild(num);
    el.classList.add('hit');
    setTimeout(() => num.remove(), 1100);
  }
  if (events.some((e) => e.kind === 'dmg')) blip(220, 0.08, 'square', 0.035);
  if (events.some((e) => e.kind === 'hurt')) blip(140, 0.12, 'sawtooth', 0.04);
}

function tryPlayCard(handIndex) {
  if (screen !== 'combat' || !combat || combat.over) return;
  if (!canPlay(combat, handIndex)) {
    toast('Not enough Energy for that card.');
    blip(110, 0.1, 'square', 0.03);
    return;
  }
  const def = cardDef(combat.hand[handIndex]);
  const aliveCount = combat.enemies.filter((e) => e.hp > 0).length;
  if (needsTarget(def) && aliveCount > 1 && combat.selected !== handIndex) {
    combat.selected = handIndex;
    render();
    return;
  }
  const targetIdx = combat.enemies.findIndex((e) => e.hp > 0);
  const events = playCard(run, combat, handIndex, targetIdx, rng);
  blip(520, 0.07);
  if (!finishCombatIfOver()) {
    render();
    showEvents(events);
  }
}

function targetEnemy(index) {
  if (screen !== 'combat' || combat.selected < 0) return;
  const events = playCard(run, combat, combat.selected, index, rng);
  blip(520, 0.07);
  if (!finishCombatIfOver()) {
    render();
    showEvents(events);
  }
}

function endTurn() {
  if (screen !== 'combat' || !combat || combat.over) return;
  const events = endPlayerTurn(run, combat, rng);
  if (!finishCombatIfOver()) {
    render();
    showEvents(events);
  }
}

const actions = {
  'start-run': () => startRun(),
  'to-title': () => { screen = 'title'; run = null; render(); },
  'toggle-help': () => {
    const el = document.getElementById('howto');
    if (el) el.hidden = !el.hidden;
  },
  'enter-node': (arg) => enterNode(arg),
  'play-card': (arg) => tryPlayCard(Number(arg)),
  'target-enemy': (arg) => targetEnemy(Number(arg)),
  'end-turn': () => endTurn(),
  'take-card': (arg) => {
    const id = reward.choices[Number(arg)];
    run.deck.push(makeCard(id));
    toast(`${CARDS[id].name} added to your deck (${run.deck.length} cards).`);
    screen = 'map';
    render();
  },
  'skip-card': () => { screen = 'map'; render(); },
  'rest-heal': () => {
    const heal = Math.round(run.maxHp * 0.3);
    run.hp = Math.min(run.maxHp, run.hp + heal);
    toast(`You rest by the fire. +${heal} HP.`);
    screen = 'map';
    render();
  },
  'rest-upgrade': () => { restMode = 'upgrade'; render(); },
  'rest-back': () => { restMode = 'choose'; render(); },
  'upgrade-card': (arg) => {
    const entry = run.deck[Number(arg)];
    if (entry && !entry.up) {
      run.deck[Number(arg)] = { ...entry, up: true };
      toast(`${CARDS[entry.id].name}+ forged!`);
      screen = 'map';
      render();
    }
  },
  'buy-card': (arg) => {
    const item = shop.cards[Number(arg)];
    if (!item || item.sold) return;
    if (run.gold < item.price) { toast('Not enough gold.'); return; }
    run.gold -= item.price;
    item.sold = true;
    run.deck.push(makeCard(item.id));
    toast(`${CARDS[item.id].name} bought for ${item.price} gold.`);
    render();
  },
  'buy-relic': () => {
    if (!shop.relic || run.gold < shop.relic.price) { toast('Not enough gold.'); return; }
    run.gold -= shop.relic.price;
    const id = gainRelic(shop.relic.id);
    shop.relic = null;
    toast(`${RELICS[id].name} is yours: ${RELICS[id].text}`);
    render();
  },
  'shop-remove': () => {
    if (run.gold < 60 || shop.removed) return;
    screen = 'remove';
    render();
  },
  'remove-card': (arg) => {
    const [gone] = run.deck.splice(Number(arg), 1);
    run.gold -= 60;
    shop.removed = true;
    toast(`${CARDS[gone.id].name} burned out of your deck.`);
    screen = 'shop';
    render();
  },
  'shop-back': () => { screen = 'shop'; render(); },
  'shop-heal': () => {
    if (run.gold < 45) return;
    run.gold -= 45;
    run.hp = Math.min(run.maxHp, run.hp + 18);
    toast('The tonic burns pleasantly. +18 HP.');
    render();
  },
  'leave-shop': () => { screen = 'map'; render(); },
  'event-choice': (arg) => {
    const option = event.options[Number(arg)];
    const grantRare = () => {
      const rares = REWARD_POOL.filter((id) => CARDS[id].rarity === 'rare');
      const id = rares[Math.floor(rng() * rares.length)];
      run.deck.push(makeCard(id));
      return `The fumes teach you ${CARDS[id].name}. −6 HP.`;
    };
    const grantRelic = () => {
      const id = gainRelic(unownedRelic());
      return id ? `The coals give up the ${RELICS[id].name}.` : 'The coals are spent. Nothing answers.';
    };
    const outcome = option.apply(run, rng, grantRare, grantRelic);
    toast(outcome);
    screen = 'map';
    render();
  },
  'view-deck': () => {
    if (!run || screen === 'deck') return;
    returnScreen = screen;
    screen = 'deck';
    render();
  },
  'close-deck': () => { screen = returnScreen; render(); },
};

document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (!el || el.disabled) return;
  const fn = actions[el.dataset.action];
  if (fn) fn(el.dataset.arg);
});

document.addEventListener('keydown', (ev) => {
  if (screen === 'combat' && combat) {
    if (ev.key >= '1' && ev.key <= '9') tryPlayCard(Number(ev.key) - 1);
    else if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); endTurn(); }
    else if (ev.key === 'Escape') { combat.selected = -1; render(); }
  } else if (ev.key === 'Enter' && (screen === 'title' || screen === 'over' || screen === 'victory')) {
    startRun();
  }
});

render();

// Small handle for automated playtests and screenshots: the real state objects.
window.__cinderpath = {
  get screen() { return screen; },
  get run() { return run; },
  get combat() { return combat; },
  startRun, enterNode, render, tryPlayCard, endTurn,
  setScreen(next) { screen = next; render(); },
  setNodeType(next) { nodeType = next; },
};
