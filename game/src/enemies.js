// Enemy roster for Cinderpath. Each enemy cycles a readable move pattern;
// the next move is always shown as its intent before it happens.

export const ENEMIES = {
  ash_imp: {
    name: 'Ash Imp', art: 'imp', hp: 34, gold: [12, 20],
    moves: [
      { kind: 'attack', dmg: 7, hits: 1 },
      { kind: 'attack', dmg: 4, hits: 2 },
      { kind: 'buff', str: 2 },
    ],
  },
  cinder_hound: {
    name: 'Cinder Hound', art: 'hound', hp: 40, gold: [14, 22],
    moves: [
      { kind: 'attack', dmg: 9, hits: 1 },
      { kind: 'debuff', weak: 1 },
      { kind: 'attack', dmg: 6, hits: 2 },
    ],
  },
  smoke_wraith: {
    name: 'Smoke Wraith', art: 'wraith', hp: 46, gold: [16, 26],
    moves: [
      { kind: 'debuff', poison: 3 },
      { kind: 'attack', dmg: 9, hits: 1 },
      { kind: 'debuff', vuln: 1 },
      { kind: 'attack', dmg: 12, hits: 1 },
    ],
  },
  magma_serpent: {
    name: 'Magma Serpent', art: 'serpent', hp: 58, gold: [18, 28],
    moves: [
      { kind: 'attack', dmg: 10, hits: 1 },
      { kind: 'debuff', poison: 2 },
      { kind: 'attack', dmg: 6, hits: 2 },
    ],
  },
  obsidian_golem: {
    name: 'Obsidian Golem', art: 'golem', hp: 68, gold: [20, 30],
    moves: [
      { kind: 'attack', dmg: 13, hits: 1 },
      { kind: 'block', block: 12, str: 1 },
      { kind: 'attack', dmg: 9, hits: 1 },
    ],
  },
  thorn_brute: {
    name: 'Thorn Brute', art: 'brute', hp: 98, gold: [38, 52], elite: true,
    moves: [
      { kind: 'attack', dmg: 14, hits: 1 },
      { kind: 'block', block: 10, str: 2 },
      { kind: 'attack', dmg: 8, hits: 2 },
      { kind: 'debuff', weak: 1, vuln: 1 },
    ],
  },
  crowned_wraith: {
    name: 'Crowned Wraith', art: 'wraith', hp: 86, gold: [38, 52], elite: true, crown: true,
    moves: [
      { kind: 'debuff', poison: 4 },
      { kind: 'attack', dmg: 13, hits: 1 },
      { kind: 'buff', str: 2 },
      { kind: 'attack', dmg: 8, hits: 2 },
    ],
  },
  pyre_sovereign: {
    name: 'Pyre Sovereign', art: 'sovereign', hp: 158, gold: [90, 90], boss: true,
    moves: [
      { kind: 'attack', dmg: 15, hits: 1 },
      { kind: 'debuff', vuln: 2 },
      { kind: 'attack', dmg: 7, hits: 3 },
      { kind: 'buff', str: 2 },
      { kind: 'attack', dmg: 19, hits: 1 },
    ],
  },
};

export const BATTLE_POOLS = [
  ['ash_imp'],
  ['cinder_hound'],
  ['ash_imp', 'ash_imp'],
  ['smoke_wraith'],
  ['magma_serpent'],
  ['cinder_hound', 'ash_imp'],
  ['obsidian_golem'],
  ['smoke_wraith', 'ash_imp'],
];

export const ELITE_POOL = [['thorn_brute'], ['crowned_wraith'], ['obsidian_golem', 'ash_imp']];

export function spawnEnemy(id, floor, rng) {
  const base = ENEMIES[id];
  const scale = 1 + Math.max(0, floor - 1) * 0.06;
  const hp = Math.round(base.hp * scale * (0.94 + rng() * 0.12));
  return {
    id, name: base.name, art: base.art, crown: Boolean(base.crown),
    hp, maxHp: hp, block: 0, poison: 0, vuln: 0, weak: 0, str: 0,
    moves: base.moves, moveIdx: Math.floor(rng() * base.moves.length),
    gold: base.gold, elite: Boolean(base.elite), boss: Boolean(base.boss),
  };
}

export function currentIntent(enemy) {
  return enemy.moves[enemy.moveIdx % enemy.moves.length];
}

// The intent line the player plans around. Damage already includes Strength
// and is reduced by Weak, exactly as it will land.
export function intentLabel(enemy) {
  const move = currentIntent(enemy);
  if (move.kind === 'attack') {
    let dmg = move.dmg + enemy.str;
    if (enemy.weak > 0) dmg = Math.floor(dmg * 0.75);
    const times = move.hits > 1 ? ` ×${move.hits}` : '';
    return { text: `⚔ ATTACK ${dmg}${times}`, cls: '' };
  }
  if (move.kind === 'block') return { text: `⛨ BLOCK ${move.block}`, cls: 'calm' };
  if (move.kind === 'buff') return { text: `▲ STRENGTH +${move.str}`, cls: 'buff' };
  const bits = [];
  if (move.poison) bits.push(`${move.poison} POISON`);
  if (move.weak) bits.push('WEAK');
  if (move.vuln) bits.push('VULNERABLE');
  return { text: `☠ ${bits.join(' + ')}`, cls: 'buff' };
}
