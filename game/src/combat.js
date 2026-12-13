// Turn-based card combat: draw, energy, block, statuses and enemy intents.
// Pure state transitions — main.js renders and animates what happens here.

import { cardDef, needsTarget } from './cards.js';
import { currentIntent, spawnEnemy } from './enemies.js';

export function shuffle(list, rng) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function startCombat(run, enemyIds, rng) {
  const enemies = enemyIds.map((id) => spawnEnemy(id, run.floor, rng));
  if (run.relics.includes('venom_vial')) enemies.forEach((e) => { e.poison += 3; });
  const combat = {
    enemies,
    drawPile: shuffle(run.deck, rng),
    hand: [],
    discard: [],
    exhausted: [],
    energy: 0,
    maxEnergy: run.relics.includes('brass_lung') ? 4 : 3,
    turn: 0,
    block: run.relics.includes('iron_boots') ? 8 : 0,
    str: 0, poison: 0, vuln: 0, weak: 0, regen: 0,
    thorns: run.relics.includes('thorn_crown') ? 4 : 0,
    selected: -1,
    log: [],
    over: false,
    won: false,
  };
  beginPlayerTurn(run, combat, rng);
  return combat;
}

export function drawCards(combat, count, rng) {
  for (let i = 0; i < count; i += 1) {
    if (combat.hand.length >= 10) return;
    if (combat.drawPile.length === 0) {
      if (combat.discard.length === 0) return;
      combat.drawPile = shuffle(combat.discard, rng);
      combat.discard = [];
    }
    combat.hand.push(combat.drawPile.pop());
  }
}

function tickStatuses(fighter) {
  for (const key of ['vuln', 'weak']) {
    if (fighter[key] > 0) fighter[key] -= 1;
  }
}

export function beginPlayerTurn(run, combat, rng) {
  combat.turn += 1;
  combat.block = combat.turn === 1 ? combat.block : 0;
  if (combat.poison > 0) {
    run.hp -= combat.poison;
    combat.log.push(`Poison bites you for ${combat.poison}.`);
    combat.poison -= 1;
  }
  if (combat.regen > 0 && run.hp > 0) {
    run.hp = Math.min(run.maxHp, run.hp + combat.regen);
    combat.log.push(`Regen restores ${combat.regen} HP.`);
  }
  combat.energy = combat.maxEnergy;
  const draw = 5 + (combat.turn === 1 && run.relics.includes('storm_quill') ? 1 : 0);
  drawCards(combat, draw, rng);
  combat.selected = -1;
  checkEnd(run, combat);
}

// Damage to an enemy: Strength adds, Weak cuts the attacker, Vulnerable
// amplifies what lands, Block soaks first. Returns HP actually lost.
export function damageEnemy(combat, enemy, raw) {
  let dmg = raw + combat.str;
  if (combat.weak > 0) dmg = Math.floor(dmg * 0.75);
  if (enemy.vuln > 0) dmg = Math.floor(dmg * 1.5);
  return soak(enemy, dmg);
}

function soak(fighter, dmg) {
  const blocked = Math.min(fighter.block, dmg);
  fighter.block -= blocked;
  const lost = dmg - blocked;
  fighter.hp -= lost;
  return lost;
}

export function damagePlayer(run, combat, raw, source) {
  let dmg = raw + (source ? source.str : 0);
  if (source && source.weak > 0) dmg = Math.floor(dmg * 0.75);
  if (combat.vuln > 0) dmg = Math.floor(dmg * 1.5);
  const holder = { hp: run.hp, block: combat.block };
  const lost = soak(holder, dmg);
  run.hp = holder.hp;
  combat.block = holder.block;
  if (source && combat.thorns > 0 && lost >= 0) {
    source.hp -= combat.thorns;
    combat.log.push(`Thorns sting ${source.name} for ${combat.thorns}.`);
  }
  return lost;
}

export function canPlay(combat, handIndex) {
  const entry = combat.hand[handIndex];
  if (!entry || combat.over) return false;
  return cardDef(entry).cost <= combat.energy;
}

export function playCard(run, combat, handIndex, targetIdx, rng) {
  const entry = combat.hand[handIndex];
  if (!entry) return [];
  const def = cardDef(entry);
  if (def.cost > combat.energy) return [];
  const events = [];
  combat.energy -= def.cost;
  combat.hand.splice(handIndex, 1);
  combat.selected = -1;

  const alive = () => combat.enemies.filter((e) => e.hp > 0);
  let targets = [];
  if (def.all) targets = alive();
  else if (def.random) targets = alive();
  else if (needsTarget(def)) {
    const chosen = combat.enemies[targetIdx];
    targets = chosen && chosen.hp > 0 ? [chosen] : alive().slice(0, 1);
  }

  if (def.selfdmg) {
    run.hp -= def.selfdmg;
    events.push({ kind: 'hurt', who: 'player', amount: def.selfdmg });
  }
  if (def.block) {
    combat.block += def.block;
    events.push({ kind: 'blockn', who: 'player', amount: def.block });
  }
  if (def.str) combat.str += def.str;
  if (def.regen) combat.regen += def.regen;
  if (def.thorns) combat.thorns += def.thorns;
  if (def.heal) {
    const healed = Math.min(def.heal, run.maxHp - run.hp);
    run.hp += healed;
    if (healed > 0) events.push({ kind: 'heal', who: 'player', amount: healed });
  }
  if (def.energy) combat.energy += def.energy;

  const hits = def.hits || 1;
  for (let h = 0; h < hits; h += 1) {
    const roundTargets = def.random
      ? [alive()[Math.floor(rng() * Math.max(1, alive().length))]].filter(Boolean)
      : targets.filter((e) => e.hp > 0);
    for (const enemy of roundTargets) {
      if (def.dmg) {
        let raw = def.dmg;
        if (def.execute && enemy.vuln > 0) raw *= 2;
        const lost = damageEnemy(combat, enemy, raw);
        events.push({ kind: 'dmg', who: enemy, amount: lost });
      }
    }
  }
  for (const enemy of targets) {
    if (enemy.hp <= 0) continue;
    if (def.poison) enemy.poison += def.poison;
    if (def.vuln) enemy.vuln += def.vuln;
    if (def.weak) enemy.weak += def.weak;
  }
  if (def.draw) drawCards(combat, def.draw, rng);

  combat.log.push(`You play <b>${def.name}</b>.`);
  if (def.exhaust) combat.exhausted.push(entry);
  else combat.discard.push(entry);
  checkEnd(run, combat);
  return events;
}

export function endPlayerTurn(run, combat, rng) {
  if (combat.over) return [];
  const events = [];
  combat.discard.push(...combat.hand);
  combat.hand = [];
  combat.selected = -1;
  tickStatuses(combat);

  for (const enemy of combat.enemies) {
    if (enemy.hp <= 0) continue;
    enemy.block = 0;
    if (enemy.poison > 0) {
      enemy.hp -= enemy.poison;
      events.push({ kind: 'dmg', who: enemy, amount: enemy.poison, poison: true });
      combat.log.push(`Poison burns ${enemy.name} for ${enemy.poison}.`);
      enemy.poison -= 1;
      if (enemy.hp <= 0) continue;
    }
    const move = currentIntent(enemy);
    enemy.moveIdx += 1;
    if (move.kind === 'attack') {
      for (let h = 0; h < move.hits; h += 1) {
        const lost = damagePlayer(run, combat, move.dmg, enemy);
        events.push({ kind: 'hurt', who: 'player', amount: lost });
        if (run.hp <= 0) break;
      }
      combat.log.push(`${enemy.name} attacks.`);
    } else if (move.kind === 'block') {
      enemy.block += move.block;
      if (move.str) enemy.str += move.str;
      combat.log.push(`${enemy.name} braces behind Block.`);
    } else if (move.kind === 'buff') {
      enemy.str += move.str;
      combat.log.push(`${enemy.name} grows stronger.`);
    } else {
      if (move.poison) combat.poison += move.poison;
      if (move.weak) combat.weak += move.weak;
      if (move.vuln) combat.vuln += move.vuln;
      combat.log.push(`${enemy.name} curses you.`);
    }
    tickStatuses(enemy);
    if (run.hp <= 0) break;
  }
  checkEnd(run, combat);
  if (!combat.over) beginPlayerTurn(run, combat, rng);
  return events;
}

export function checkEnd(run, combat) {
  if (run.hp <= 0) {
    run.hp = 0;
    combat.over = true;
    combat.won = false;
  } else if (combat.enemies.every((e) => e.hp <= 0)) {
    combat.over = true;
    combat.won = true;
  }
  return combat.over;
}

export function combatGold(combat, rng) {
  let gold = 0;
  for (const enemy of combat.enemies) {
    const [lo, hi] = enemy.gold;
    gold += lo + Math.floor(rng() * (hi - lo + 1));
  }
  return gold;
}
