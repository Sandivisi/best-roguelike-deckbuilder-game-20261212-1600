// Every screen of Cinderpath as DOM. main.js owns state and input;
// this file only turns state into readable HTML (data-action = click verb).

import { cardDef, RELICS } from './cards.js';
import { intentLabel } from './enemies.js';
import { NODE_TYPES, nodeById, reachableNodes } from './map.js';
import { cardGlyph, creatureArt, scenerySvg } from './art.js';

export function esc(text) {
  return String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

export function sceneryHtml() {
  return `<div class="scenery">${scenerySvg()}</div>`;
}

export function topbarHtml(run, screen) {
  if (!run || screen === 'title') {
    return `<span class="logo">◆ CINDERPATH</span><span class="stat">a roguelike deckbuilder</span>
      <span class="spacer"></span><span class="stat">climb the spire · build the deck · slay the Sovereign</span>`;
  }
  const pct = Math.max(0, Math.round((100 * run.hp) / run.maxHp));
  const relics = run.relics.map((id) =>
    `<span class="relic-chip" title="${esc(RELICS[id].name)}: ${esc(RELICS[id].text)}">${RELICS[id].icon} ${esc(RELICS[id].name)}</span>`).join('');
  return `
    <span class="logo">◆ CINDERPATH</span>
    <span class="stat">♥ HP <b>${run.hp}/${run.maxHp}</b></span>
    <span class="hpbar"><i style="width:${pct}%"></i></span>
    <span class="stat">⬢ Gold <b>${run.gold}</b></span>
    <span class="stat">Floor <b>${run.floor}/9</b></span>
    <span class="stat">Deck <b>${run.deck.length}</b> cards</span>
    <span class="spacer"></span>${relics}
    <button class="smallbtn" data-action="view-deck">View Deck</button>`;
}

export function cardHtml(entry, opts = {}) {
  const def = cardDef(entry);
  const cls = ['card', `rarity-${def.rarity}`];
  if (def.up) cls.push('upgraded');
  if (opts.selected) cls.push('selected');
  if (opts.unaffordable) cls.push('unaffordable');
  const action = opts.action || 'play-card';
  const arg = opts.arg ?? '';
  return `<button class="${cls.join(' ')}" data-action="${action}" data-arg="${arg}"
      aria-label="${esc(def.name)}, cost ${def.cost}. ${esc(def.text.replace(/<[^>]+>/g, ''))}">
    <span class="cost">${def.cost}</span>
    <span class="cname">${esc(def.name)}</span>
    <span class="ctype">${def.type} · ${def.rarity}</span>
    <span class="cart" style="background:linear-gradient(150deg,#2a1420,${def.hue}55)">${cardGlyph(def.icon, def.hue)}</span>
    <span class="ctext">${def.text}</span>
    ${opts.key ? `<span class="ckey">key ${opts.key}</span>` : ''}
  </button>`;
}

function statusChips(f) {
  const chips = [];
  if (f.poison > 0) chips.push(`<span class="status st-poison">☠ Poison ${f.poison}</span>`);
  if (f.vuln > 0) chips.push(`<span class="status st-vulnerable">Vulnerable ${f.vuln}</span>`);
  if (f.weak > 0) chips.push(`<span class="status st-weak">Weak ${f.weak}</span>`);
  if (f.str > 0) chips.push(`<span class="status st-strength">▲ Strength ${f.str}</span>`);
  if (f.regen > 0) chips.push(`<span class="status st-regen">♥ Regen ${f.regen}</span>`);
  if (f.thorns > 0) chips.push(`<span class="status st-thorns">Thorns ${f.thorns}</span>`);
  return `<div class="statusrow">${chips.join('')}</div>`;
}

function hpBar(hp, maxHp) {
  const pct = Math.max(0, Math.round((100 * hp) / maxHp));
  return `<div class="fhp"><i style="width:${pct}%"></i><span>${Math.max(0, hp)} / ${maxHp} HP</span></div>`;
}

export function titleHtml(best) {
  return `${sceneryHtml()}<div class="screen">
    <h1 class="big">CINDERPATH</h1>
    <p class="tagline">One Warden. One burning spire. A deck you build as you climb.</p>
    <p class="sub">Fight room by room up 9 floors of branching paths — battles, elites, rests, shops and strange events —
      drafting a new card after every victory, until the <b>Pyre Sovereign</b> waits at the summit. Death ends the run.</p>
    <button class="bigbtn" data-action="start-run">▶ &nbsp;START THE CLIMB</button>
    <button class="ghostbtn" data-action="toggle-help">How to play</button>
    <div class="howto" id="howto" hidden>
      <b>Combat:</b> you draw 5 cards and get 3 Energy each turn. Click a card (or press 1–9);
      attacks then ask you to click their target. Enemy <b>intent</b> above each foe shows exactly what it will do next —
      block the big hits, race the buffs.<br>
      <b>Statuses:</b> Poison ticks every turn, Vulnerable takes +50% damage, Weak deals −25%, Strength adds to every hit.<br>
      <b>The climb:</b> after each fight, draft 1 of 3 cards. Rest to heal or upgrade, spend gold in shops, gamble on events.
      Your HP and deck persist between rooms. Beat the boss on floor 9 to win the run.
    </div>
    ${best ? `<p class="sub" style="margin-top:16px">Best climb so far: floor ${best}</p>` : ''}
  </div>`;
}

export function mapHtml(run) {
  const reachable = reachableNodes(run.map, run.currentId);
  const reachIds = new Set(reachable.map((n) => n.id));
  let edges = '';
  for (const row of run.map) {
    for (const node of row) {
      for (const nextId of node.next) {
        const up = nodeById(run.map, nextId);
        const hot = node.id === run.currentId || (!run.currentId && node.row === 0);
        edges += `<line x1="${node.x}" y1="${node.y}" x2="${up.x}" y2="${up.y}"
          stroke="${hot && reachIds.has(up.id) ? '#ffb347' : '#8a5a33'}" stroke-width="${hot && reachIds.has(up.id) ? 0.55 : 0.3}"
          stroke-dasharray="1.6 1.1" opacity="${hot ? 0.95 : 0.55}"/>`;
      }
    }
  }
  let nodes = '';
  for (const row of run.map) {
    for (const node of row) {
      const meta = NODE_TYPES[node.type];
      const cls = ['mapnode'];
      if (node.type === 'boss') cls.push('boss');
      if (node.done) cls.push('done');
      if (node.id === run.currentId) cls.push('current');
      if (reachIds.has(node.id)) cls.push('reachable');
      const label = node.type === 'boss' ? 'PYRE SOVEREIGN' : meta.label;
      nodes += `<button class="${cls.join(' ')}" style="left:${node.x}%;top:${node.y}%"
        data-action="enter-node" data-arg="${node.id}" ${reachIds.has(node.id) ? '' : 'disabled'}
        aria-label="Floor ${node.row + 1}: ${label}">
        <span class="nicon">${meta.icon}</span> <span class="nlab">${label}</span>
        <span style="font-size:11px;color:#c9b294">·${node.row + 1}</span></button>`;
    }
  }
  const legend = Object.values(NODE_TYPES)
    .map((m) => `<span><b>${m.icon}</b> ${m.label.toLowerCase()}</span>`).join('');
  return `${sceneryHtml()}<div id="mapwrap">
    <h2>THE ASHEN SPIRE</h2>
    <p class="hint">${run.currentId ? 'Choose your next room — the glowing paths are open.' : 'Choose a door at the foot of the spire.'}
      HP, gold and deck carry through the whole climb.</p>
    <div id="mapboard"><svg class="edges" viewBox="0 0 100 100" preserveAspectRatio="none">${edges}</svg>${nodes}</div>
    <div class="maplegend">${legend}</div>
  </div>`;
}

export function combatHtml(run, combat, nodeType) {
  const selectedDef = combat.selected >= 0 ? cardDef(combat.hand[combat.selected]) : null;
  const targeting = Boolean(selectedDef);
  const title = nodeType === 'boss' ? '☠ BOSS — THE SUMMIT'
    : nodeType === 'elite' ? '♛ ELITE FIGHT' : `⚔ FLOOR ${run.floor} — BATTLE`;

  const player = `<div class="fighter player" id="fighter-player" style="left:6%;bottom:256px;width:280px">
    <div class="art">${creatureArt('warden')}</div>
    <div class="nameplate"><div class="fname">THE WARDEN</div>${hpBar(run.hp, run.maxHp)}
    ${combat.block > 0 ? `<span class="blockbadge">⛨ Block ${combat.block}</span>` : ''}
    ${statusChips(combat)}</div></div>`;

  const spots = combat.enemies.length === 1
    ? [{ left: '58%', bottom: '252px', width: '360px' }]
    : [{ left: '44%', bottom: '252px', width: '320px' }, { left: '71%', bottom: '252px', width: '320px' }];
  const foes = combat.enemies.map((enemy, i) => {
    if (enemy.hp <= 0) return '';
    const intent = intentLabel(enemy);
    const spot = spots[i] || spots[0];
    return `<div class="fighter enemy ${targeting ? 'targetable' : ''}" id="fighter-enemy-${i}"
        data-action="target-enemy" data-arg="${i}" role="button" tabindex="0"
        style="left:${spot.left};bottom:${spot.bottom};width:${spot.width}">
      <span class="intent ${intent.cls}">${intent.text}</span>
      <div class="art">${creatureArt(enemy.art, enemy.crown)}</div>
      <div class="nameplate"><div class="fname">${esc(enemy.name.toUpperCase())}</div>${hpBar(enemy.hp, enemy.maxHp)}
      ${enemy.block > 0 ? `<span class="blockbadge">⛨ Block ${enemy.block}</span>` : ''}
      ${statusChips(enemy)}</div></div>`;
  }).join('');

  const hand = combat.hand.map((entry, i) => cardHtml(entry, {
    arg: i, key: i + 1, selected: i === combat.selected,
    unaffordable: cardDef(entry).cost > combat.energy,
  })).join('');

  const log = combat.log.slice(-4).map((line) => `<div>${line}</div>`).join('');
  const banner = targeting
    ? `Choose a target for ${esc(selectedDef.name)} — or press Esc`
    : `${title} · TURN ${combat.turn}`;

  return `${sceneryHtml()}<div id="combat">
    <div id="turnbanner">${banner}</div>
    <div id="combatlog">${log || '<div>The spire holds its breath…</div>'}</div>
    ${player}${foes}
    <div id="handzone">
      <div id="energyorb"><span class="enum">${combat.energy}/${combat.maxEnergy}</span><span class="elab">ENERGY</span></div>
      <div class="pile" id="drawpile"><div class="pdeck">◆</div><div class="pcount">${combat.drawPile.length}</div><div class="plab">DRAW PILE</div></div>
      <div id="hand">${hand || '<p style="color:#c9b294;font-size:19px;padding-bottom:80px">No cards in hand.</p>'}</div>
      <div class="pile" id="discardpile"><div class="pdeck" style="opacity:.55">◇</div><div class="pcount">${combat.discard.length}</div><div class="plab">DISCARD</div></div>
      <button id="endturn" data-action="end-turn">END TURN ▸</button>
    </div>
  </div>`;
}

export function rewardHtml(run, reward) {
  const cards = reward.choices.map((id, i) =>
    cardHtml({ id, up: false }, { action: 'take-card', arg: i })).join('');
  const relicLine = reward.relic
    ? `<p class="plead">Elite spoils: <b style="color:#ffd34d">${RELICS[reward.relic].icon} ${esc(RELICS[reward.relic].name)}</b> — ${esc(RELICS[reward.relic].text)}</p>`
    : '';
  return `${sceneryHtml()}<div class="panel">
    <h2>VICTORY!</h2>
    <p class="plead">The room falls silent. You gather <b style="color:#ffd34d">⬢ ${reward.gold} gold</b>${reward.healed ? ` and mend <b>${reward.healed} HP</b>` : ''}.
      Draft <b>one card</b> into your deck (${run.deck.length} cards) — or skip to keep it lean.</p>
    ${relicLine}
    <div class="choices">${cards}</div>
    <button class="ghostbtn" data-action="skip-card">Skip — take no card</button>
  </div>`;
}

export function restHtml(run, mode) {
  if (mode === 'upgrade') {
    const list = run.deck.map((entry, i) => {
      const def = cardDef(entry);
      return `<button class="deckmini" data-action="upgrade-card" data-arg="${i}" ${entry.up ? 'disabled style="opacity:.45"' : ''}>
        <b>${esc(def.name)}</b> · ${def.cost}⚡<br>${def.text}</button>`;
    }).join('');
    return `${sceneryHtml()}<div class="panel">
      <h2>UPGRADE A CARD</h2>
      <p class="plead">Forge one card into its stronger form, permanently.</p>
      <div class="decklist">${list}</div>
      <button class="ghostbtn" data-action="rest-back">Back</button></div>`;
  }
  const heal = Math.round(run.maxHp * 0.3);
  return `${sceneryHtml()}<div class="panel">
    <h2>☾ EMBER REST</h2>
    <p class="plead">A sheltered ledge, a low fire. HP ${run.hp}/${run.maxHp}. Choose one:</p>
    <div class="choices">
      <button class="choicebtn" data-action="rest-heal"><span class="cicon">♥</span>
        <h3>Rest</h3>Heal <b>${heal} HP</b> by the fire.</button>
      <button class="choicebtn" data-action="rest-upgrade"><span class="cicon">⚒</span>
        <h3>Forge</h3>Upgrade one card in your deck, permanently.</button>
    </div></div>`;
}

export function shopHtml(run, shop) {
  const cards = shop.cards.map((item, i) => item.sold
    ? `<div class="choicebtn" style="width:182px"><span class="cicon">✓</span><h3>Sold</h3></div>`
    : `<div style="text-align:center">${cardHtml({ id: item.id, up: false }, { action: 'buy-card', arg: i })}
       <div style="margin-top:10px;font-size:21px;color:#ffd34d;font-weight:bold">⬢ ${item.price} gold</div></div>`).join('');
  const relicBtn = shop.relic
    ? `<button class="choicebtn" data-action="buy-relic" ${run.gold < shop.relic.price ? 'disabled' : ''}>
        <span class="cicon" style="color:#ffd34d">${RELICS[shop.relic.id].icon}</span>
        <h3>${esc(RELICS[shop.relic.id].name)}</h3>${esc(RELICS[shop.relic.id].text)}
        <br><span class="price">⬢ ${shop.relic.price} gold</span></button>`
    : `<div class="choicebtn"><span class="cicon">✓</span><h3>Relic sold</h3></div>`;
  return `${sceneryHtml()}<div class="panel">
    <h2>⬢ THE CINDER MARKET</h2>
    <p class="plead">A masked peddler fans out her wares. You carry <b style="color:#ffd34d">⬢ ${run.gold} gold</b>.</p>
    <div class="choices">${cards}${relicBtn}</div>
    <div class="choices" style="margin-top:20px">
      <button class="choicebtn" data-action="shop-remove" ${run.gold < 60 || shop.removed ? 'disabled' : ''}>
        <h3>Burn a card</h3>Remove one card from your deck. <span class="price">⬢ 60 gold</span></button>
      <button class="choicebtn" data-action="shop-heal" ${run.gold < 45 ? 'disabled' : ''}>
        <h3>Ember tonic</h3>Heal 18 HP now. <span class="price">⬢ 45 gold</span></button>
      <button class="choicebtn" data-action="leave-shop"><h3>Leave ▸</h3>Back to the climb.</button>
    </div></div>`;
}

export function removeHtml(run) {
  const list = run.deck.map((entry, i) => {
    const def = cardDef(entry);
    return `<button class="deckmini" data-action="remove-card" data-arg="${i}">
      <b>${esc(def.name)}</b> · ${def.cost}⚡<br>${def.text}</button>`;
  }).join('');
  return `${sceneryHtml()}<div class="panel">
    <h2>BURN A CARD</h2><p class="plead">Choose a card to remove from your deck forever.</p>
    <div class="decklist">${list}</div>
    <button class="ghostbtn" data-action="shop-back">Back</button></div>`;
}

export function eventHtml(event) {
  const opts = event.options.map((opt, i) =>
    `<button class="choicebtn" data-action="event-choice" data-arg="${i}">
      <span class="cicon">${opt.icon}</span><h3>${esc(opt.label)}</h3>${esc(opt.hint)}</button>`).join('');
  return `${sceneryHtml()}<div class="panel">
    <h2>? ${esc(event.title.toUpperCase())}</h2>
    <p class="plead">${esc(event.text)}</p>
    <div class="choices">${opts}</div></div>`;
}

export function deckHtml(run) {
  const list = run.deck.map((entry) => {
    const def = cardDef(entry);
    return `<div class="deckmini"><b>${esc(def.name)}</b> · ${def.cost}⚡ · ${def.type}<br>${def.text}</div>`;
  }).join('');
  return `${sceneryHtml()}<div class="panel">
    <h2>YOUR DECK (${run.deck.length})</h2>
    <p class="plead">Every card you will draw on this climb.</p>
    <div class="decklist">${list}</div>
    <button class="bigbtn" data-action="close-deck">Back</button></div>`;
}

export function endHtml(run, won) {
  return `${sceneryHtml()}<div class="screen">
    <h1 class="big" style="color:${won ? '#ffd34d' : '#e5484d'}">${won ? 'THE SPIRE IS YOURS' : 'THE CLIMB ENDS'}</h1>
    <p class="tagline">${won
      ? 'The Pyre Sovereign crumbles to ash. Dawn breaks over a quiet mountain.'
      : `The cinders claim another Warden on floor ${run.floor}. The deck scatters to the wind.`}</p>
    <div class="endstats">
      <span><b>${run.floor}/9</b>floor reached</span>
      <span><b>${run.kills}</b>foes slain</span>
      <span><b>${run.deck.length}</b>cards drafted</span>
      <span><b>${run.relics.length}</b>relics held</span>
      <span><b>⬢ ${run.gold}</b>gold carried</span>
    </div>
    <button class="bigbtn" data-action="start-run">▶ &nbsp;NEW RUN</button>
    <button class="ghostbtn" data-action="to-title">Title screen</button>
  </div>`;
}
