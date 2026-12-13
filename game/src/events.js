// Strange rooms on the spire: each event offers a gamble with a real cost.
// apply(run, rng) mutates the run and returns the outcome line to show.

function randomCardChoice(run, rng) {
  return Math.floor(rng() * run.deck.length);
}

export const EVENTS = [
  {
    title: 'The Whispering Vent',
    text: 'A crack in the rock breathes warm air and half-heard words. Something below is listening.',
    options: [
      { icon: '☠', label: 'Drink the fumes', hint: 'Gain a rare card, lose 6 HP.',
        apply(run, rng, grantRare) { run.hp = Math.max(1, run.hp - 6); return grantRare(); } },
      { icon: '♥', label: 'Rest in the warmth', hint: 'Heal 10 HP.',
        apply(run) { run.hp = Math.min(run.maxHp, run.hp + 10); return 'Warmth seeps into your bones. +10 HP.'; } },
      { icon: '▸', label: 'Walk on', hint: 'Nothing ventured.',
        apply() { return 'The whispering fades behind you.'; } },
    ],
  },
  {
    title: 'A Fallen Warden',
    text: 'Boots, a cracked shield, and a satchel still heavy with coin. The spire keeps its own.',
    options: [
      { icon: '⬢', label: 'Take the satchel', hint: 'Gain 55 gold. Something may object…',
        apply(run, rng) {
          run.gold += 55;
          if (rng() < 0.4) { run.hp = Math.max(1, run.hp - 8); return 'A trap of thorns! +55 gold, −8 HP.'; }
          return 'The coin is yours. +55 gold.';
        } },
      { icon: '⚒', label: 'Reforge your deck', hint: 'Upgrade a random card.',
        apply(run, rng) {
          const i = randomCardChoice(run, rng);
          if (!run.deck[i].up) { run.deck[i] = { ...run.deck[i], up: true }; return 'One of your cards burns brighter now.'; }
          run.gold += 25; return 'Already forged — you take 25 gold instead.';
        } },
      { icon: '▸', label: 'Leave them in peace', hint: 'Heal 5 HP.',
        apply(run) { run.hp = Math.min(run.maxHp, run.hp + 5); return 'A quiet moment. +5 HP.'; } },
    ],
  },
  {
    title: 'The Ember Shrine',
    text: 'A bowl of living coals. Offerings past have melted into the stone: coins, teeth, a wedding ring.',
    options: [
      { icon: '◆', label: 'Offer 40 gold', hint: 'Gain a relic, if you can pay.',
        apply(run, rng, grantRare, grantRelic) {
          if (run.gold < 40) return 'The coals dim. You cannot pay the offering.';
          run.gold -= 40; return grantRelic();
        } },
      { icon: '♥', label: 'Offer your blood', hint: 'Lose 8 HP, gain +6 Max HP.',
        apply(run) {
          run.hp = Math.max(1, run.hp - 8); run.maxHp += 6; run.hp += 6;
          return 'The shrine accepts. +6 Max HP.';
        } },
      { icon: '▸', label: 'Bow and leave', hint: 'Gain 15 gold from the ash.',
        apply(run) { run.gold += 15; return 'Loose coin glints in the ash. +15 gold.'; } },
    ],
  },
  {
    title: 'A Caged Imp',
    text: '"Free me, Warden, and I\'ll teach you the old burn-words. Or… sell me. I\'m worth plenty, probably."',
    options: [
      { icon: '✦', label: 'Free the imp', hint: 'It upgrades two random cards.',
        apply(run, rng) {
          let done = 0;
          for (let tries = 0; tries < 12 && done < 2; tries += 1) {
            const i = randomCardChoice(run, rng);
            if (!run.deck[i].up) { run.deck[i] = { ...run.deck[i], up: true }; done += 1; }
          }
          return done ? `The imp cackles and reforges ${done} card(s).` : 'Your deck already gleams. The imp shrugs.';
        } },
      { icon: '⬢', label: 'Sell the cage', hint: 'Gain 70 gold.',
        apply(run) { run.gold += 70; return 'The peddler pays without asking questions. +70 gold.'; } },
      { icon: '☠', label: 'Poke it with a stick', hint: 'Lose 4 HP. Worth it.',
        apply(run) { run.hp = Math.max(1, run.hp - 4); return 'It bites. −4 HP, but deeply satisfying.'; } },
    ],
  },
];
