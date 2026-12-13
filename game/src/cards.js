// Card pool, starting deck and relics for Cinderpath.
// Every card is plain data; combat.js interprets the effect fields.
//   dmg      damage per hit (before Strength / Weak / Vulnerable)
//   hits     how many times dmg lands
//   block    Block gained        poison   Poison applied to the target
//   vuln     Vulnerable applied  weak     Weak applied to the target
//   str      Strength gained     draw     cards drawn     energy   Energy gained
//   heal     HP restored         thorns   Thorns gained   all      hits every enemy
//   exhaust  card leaves the fight after use

export const CARDS = {
  ember_strike: { name: 'Ember Strike', cost: 1, type: 'Attack', rarity: 'starter', icon: 'blade', hue: '#ff7a2f',
    text: 'Deal <b>7</b> damage.', dmg: 7, up: { text: 'Deal <b>10</b> damage.', dmg: 10 } },
  ash_guard: { name: 'Ash Guard', cost: 1, type: 'Skill', rarity: 'starter', icon: 'shield', hue: '#39d0c4',
    text: 'Gain <b>6</b> Block.', block: 6, up: { text: 'Gain <b>9</b> Block.', block: 9 } },
  kindle: { name: 'Kindle', cost: 0, type: 'Skill', rarity: 'starter', icon: 'flame', hue: '#ffb347',
    text: 'Gain <b>1</b> Energy. Draw <b>1</b> card.', energy: 1, draw: 1,
    up: { text: 'Gain <b>1</b> Energy. Draw <b>2</b> cards.', energy: 1, draw: 2 } },

  twin_fangs: { name: 'Twin Fangs', cost: 1, type: 'Attack', rarity: 'common', icon: 'fangs', hue: '#e5484d',
    text: 'Deal <b>4</b> damage <b>twice</b>.', dmg: 4, hits: 2,
    up: { text: 'Deal <b>6</b> damage <b>twice</b>.', dmg: 6, hits: 2 } },
  venom_dart: { name: 'Venom Dart', cost: 1, type: 'Attack', rarity: 'common', icon: 'dart', hue: '#84cc16',
    text: 'Deal <b>3</b> damage. Apply <b>4 Poison</b>.', dmg: 3, poison: 4,
    up: { text: 'Deal <b>5</b> damage. Apply <b>6 Poison</b>.', dmg: 5, poison: 6 } },
  stone_skin: { name: 'Stone Skin', cost: 1, type: 'Skill', rarity: 'common', icon: 'rock', hue: '#a8a29e',
    text: 'Gain <b>9</b> Block.', block: 9, up: { text: 'Gain <b>13</b> Block.', block: 13 } },
  trip_wire: { name: 'Trip Wire', cost: 1, type: 'Skill', rarity: 'common', icon: 'wire', hue: '#f0abfc',
    text: 'Apply <b>2 Vulnerable</b> and <b>1 Weak</b>.', vuln: 2, weak: 1,
    up: { text: 'Apply <b>3 Vulnerable</b> and <b>2 Weak</b>.', vuln: 3, weak: 2 } },
  cinder_wave: { name: 'Cinder Wave', cost: 2, type: 'Attack', rarity: 'common', icon: 'wave', hue: '#ff7a2f',
    text: 'Deal <b>8</b> damage to <b>ALL</b> enemies.', dmg: 8, all: true,
    up: { text: 'Deal <b>12</b> damage to <b>ALL</b> enemies.', dmg: 12, all: true } },
  deep_breath: { name: 'Deep Breath', cost: 1, type: 'Skill', rarity: 'common', icon: 'wind', hue: '#7dd3fc',
    text: 'Draw <b>3</b> cards.', draw: 3, up: { cost: 0, text: 'Draw <b>3</b> cards.', draw: 3 } },
  briar_coat: { name: 'Briar Coat', cost: 1, type: 'Skill', rarity: 'common', icon: 'briar', hue: '#65a30d',
    text: 'Gain <b>5</b> Block and <b>3 Thorns</b>.', block: 5, thorns: 3,
    up: { text: 'Gain <b>8</b> Block and <b>5 Thorns</b>.', block: 8, thorns: 5 } },
  blood_price: { name: 'Blood Price', cost: 0, type: 'Skill', rarity: 'common', icon: 'drop', hue: '#e5484d',
    text: 'Lose <b>3</b> HP. Gain <b>2</b> Energy.', selfdmg: 3, energy: 2,
    up: { text: 'Lose <b>2</b> HP. Gain <b>2</b> Energy. Draw <b>1</b>.', selfdmg: 2, energy: 2, draw: 1 } },

  magma_hammer: { name: 'Magma Hammer', cost: 2, type: 'Attack', rarity: 'uncommon', icon: 'hammer', hue: '#ff5a1f',
    text: 'Deal <b>16</b> damage. Apply <b>1 Vulnerable</b>.', dmg: 16, vuln: 1,
    up: { text: 'Deal <b>22</b> damage. Apply <b>2 Vulnerable</b>.', dmg: 22, vuln: 2 } },
  toxic_cloud: { name: 'Toxic Cloud', cost: 1, type: 'Skill', rarity: 'uncommon', icon: 'cloud', hue: '#84cc16',
    text: 'Apply <b>5 Poison</b> to <b>ALL</b> enemies.', poison: 5, all: true,
    up: { text: 'Apply <b>8 Poison</b> to <b>ALL</b> enemies.', poison: 8, all: true } },
  iron_stance: { name: 'Iron Stance', cost: 1, type: 'Power', rarity: 'uncommon', icon: 'stance', hue: '#fbbf24',
    text: 'Gain <b>2 Strength</b>.', str: 2, up: { text: 'Gain <b>3 Strength</b>.', str: 3 } },
  mirror_guard: { name: 'Mirror Guard', cost: 2, type: 'Skill', rarity: 'uncommon', icon: 'mirror', hue: '#7dd3fc',
    text: 'Gain <b>14</b> Block. Draw <b>1</b> card.', block: 14, draw: 1,
    up: { text: 'Gain <b>19</b> Block. Draw <b>1</b> card.', block: 19, draw: 1 } },
  siphon: { name: 'Siphon Soul', cost: 1, type: 'Attack', rarity: 'uncommon', icon: 'soul', hue: '#a78bfa',
    text: 'Deal <b>6</b> damage. Heal <b>4</b> HP.', dmg: 6, heal: 4,
    up: { text: 'Deal <b>9</b> damage. Heal <b>6</b> HP.', dmg: 9, heal: 6 } },
  second_wind: { name: 'Second Wind', cost: 1, type: 'Skill', rarity: 'uncommon', icon: 'heart', hue: '#6ee7b7',
    text: 'Heal <b>7</b> HP. <i>Exhaust.</i>', heal: 7, exhaust: true,
    up: { text: 'Heal <b>11</b> HP. <i>Exhaust.</i>', heal: 11, exhaust: true } },
  shrapnel: { name: 'Shrapnel Burst', cost: 1, type: 'Attack', rarity: 'uncommon', icon: 'burst', hue: '#fbbf24',
    text: 'Deal <b>3</b> damage <b>3 times</b> to a random enemy.', dmg: 3, hits: 3, random: true,
    up: { text: 'Deal <b>4</b> damage <b>3 times</b> to a random enemy.', dmg: 4, hits: 3, random: true } },
  war_drum: { name: 'War Drum', cost: 1, type: 'Skill', rarity: 'uncommon', icon: 'drum', hue: '#fb923c',
    text: 'Gain <b>1</b> Energy. Draw <b>2</b> cards. <i>Exhaust.</i>', energy: 1, draw: 2, exhaust: true,
    up: { text: 'Gain <b>2</b> Energy. Draw <b>2</b> cards. <i>Exhaust.</i>', energy: 2, draw: 2, exhaust: true } },

  pyre_judgment: { name: 'Pyre Judgment', cost: 3, type: 'Attack', rarity: 'rare', icon: 'pyre', hue: '#ff3d00',
    text: 'Deal <b>28</b> damage to <b>ALL</b> enemies.', dmg: 28, all: true,
    up: { text: 'Deal <b>38</b> damage to <b>ALL</b> enemies.', dmg: 38, all: true } },
  phoenix_heart: { name: 'Phoenix Heart', cost: 2, type: 'Power', rarity: 'rare', icon: 'phoenix', hue: '#ffb347',
    text: 'Gain <b>3 Regen</b> and <b>10</b> Block.', regen: 3, block: 10,
    up: { text: 'Gain <b>5 Regen</b> and <b>14</b> Block.', regen: 5, block: 14 } },
  executioner: { name: 'Executioner', cost: 2, type: 'Attack', rarity: 'rare', icon: 'axe', hue: '#e5484d',
    text: 'Deal <b>14</b> damage. <b>Double</b> if the enemy is Vulnerable.', dmg: 14, execute: true,
    up: { text: 'Deal <b>19</b> damage. <b>Double</b> if the enemy is Vulnerable.', dmg: 19, execute: true } },
  time_spark: { name: 'Time Spark', cost: 0, type: 'Skill', rarity: 'rare', icon: 'spark', hue: '#39d0c4',
    text: 'Gain <b>2</b> Energy. Draw <b>2</b> cards. <i>Exhaust.</i>', energy: 2, draw: 2, exhaust: true,
    up: { text: 'Gain <b>3</b> Energy. Draw <b>2</b> cards. <i>Exhaust.</i>', energy: 3, draw: 2, exhaust: true } },
};

export const STARTER_DECK = [
  'ember_strike', 'ember_strike', 'ember_strike', 'ember_strike',
  'ash_guard', 'ash_guard', 'ash_guard', 'ash_guard',
  'kindle', 'venom_dart',
];

export const REWARD_POOL = Object.keys(CARDS).filter((id) => CARDS[id].rarity !== 'starter');

// A deck entry is { id, up } so upgrades travel with the run.
export function makeCard(id, up = false) {
  return { id, up };
}

export function cardDef(entry) {
  const base = CARDS[entry.id];
  if (!entry.up) return { ...base, id: entry.id, up: false };
  return { ...base, ...base.up, id: entry.id, up: true, name: `${base.name}+` };
}

export function needsTarget(def) {
  if (def.all || def.random) return false;
  return Boolean(def.dmg || def.poison || def.vuln || def.weak);
}

export const RELICS = {
  ember_heart: { name: 'Ember Heart', icon: '◆', text: '+8 Max HP, heal 8.' },
  brass_lung: { name: 'Brass Lung', icon: '◎', text: 'Start each fight with 4 Energy.' },
  thorn_crown: { name: 'Thorn Crown', icon: '♛', text: 'Start each fight with 4 Thorns.' },
  lucky_coal: { name: 'Lucky Coal', icon: '●', text: 'Gain 25% more gold.' },
  venom_vial: { name: 'Venom Vial', icon: '⬢', text: 'Enemies start fights with 3 Poison.' },
  iron_boots: { name: 'Iron Boots', icon: '▲', text: 'Start each fight with 8 Block.' },
  blood_ruby: { name: 'Blood Ruby', icon: '♥', text: 'Heal 4 HP after each fight.' },
  storm_quill: { name: 'Storm Quill', icon: '✦', text: 'Draw 1 extra card on turn 1.' },
};
