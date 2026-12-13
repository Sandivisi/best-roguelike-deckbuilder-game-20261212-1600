// The spire map: 9 floors of branching rooms ending in the boss.
// Row 0 is the foot of the spire; the last row holds only the Pyre Sovereign.

export const NODE_TYPES = {
  battle: { icon: '⚔', label: 'BATTLE' },
  elite: { icon: '♛', label: 'ELITE' },
  rest: { icon: '☾', label: 'REST' },
  shop: { icon: '⬢', label: 'SHOP' },
  event: { icon: '?', label: 'EVENT' },
  boss: { icon: '☠', label: 'BOSS' },
};

const ROW_PLAN = [
  ['battle', 'battle', 'battle'],
  ['battle', 'event', 'battle', 'shop'],
  ['event', 'battle', 'elite', 'battle'],
  ['battle', 'rest', 'battle', 'event'],
  ['elite', 'battle', 'shop', 'battle'],
  ['battle', 'event', 'battle', 'rest'],
  ['shop', 'elite', 'battle', 'event'],
  ['rest', 'battle', 'rest'],
  ['boss'],
];

export function generateMap(rng) {
  const rows = ROW_PLAN.map((types, row) => {
    const shuffled = [...types];
    if (row > 0 && row < ROW_PLAN.length - 1) {
      for (let i = shuffled.length - 1; i > 0; i -= 1) {
        const j = Math.floor(rng() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
    }
    return shuffled.map((type, col) => ({
      id: `${row}-${col}`,
      row,
      col,
      type,
      x: shuffled.length === 1 ? 50 : 14 + (72 * col) / (shuffled.length - 1) + (rng() * 4 - 2),
      y: 95 - row * 11.4,
      next: [],
      done: false,
    }));
  });

  // Each room connects upward to the nearest rooms on the next floor,
  // so every path is a real choice and no room is a dead end.
  for (let row = 0; row < rows.length - 1; row += 1) {
    const here = rows[row];
    const above = rows[row + 1];
    for (const node of here) {
      const sorted = [...above].sort((a, b) => Math.abs(a.x - node.x) - Math.abs(b.x - node.x));
      node.next = [sorted[0].id];
      if (sorted[1] && rng() < 0.72) node.next.push(sorted[1].id);
    }
    // Guarantee every room above can be reached from somewhere.
    for (const up of above) {
      if (!here.some((node) => node.next.includes(up.id))) {
        const nearest = [...here].sort((a, b) => Math.abs(a.x - up.x) - Math.abs(b.x - up.x))[0];
        nearest.next.push(up.id);
      }
    }
  }
  return rows;
}

export function nodeById(rows, id) {
  for (const row of rows) {
    const found = row.find((node) => node.id === id);
    if (found) return found;
  }
  return null;
}

export function reachableNodes(rows, currentId) {
  if (!currentId) return rows[0];
  const current = nodeById(rows, currentId);
  if (!current) return [];
  return current.next.map((id) => nodeById(rows, id)).filter(Boolean);
}
