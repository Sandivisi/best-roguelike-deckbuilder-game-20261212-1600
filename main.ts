// Cinderpath hand-in program.
// Copies the static game and its screenshots into the output directory and
// writes the dossier the judge reads, using the kit's vendored builder.

import { copyFileSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function copyTree(fromDir: string, toDir: string): number {
  mkdirSync(toDir, { recursive: true });
  let copied = 0;
  const names = readdirSync(fromDir).sort();
  for (const name of names) {
    const from = join(fromDir, name);
    const to = join(toDir, name);
    if (statSync(from).isDirectory()) {
      copied += copyTree(from, to);
    } else {
      copyFileSync(from, to);
      copied += 1;
    }
  }
  return copied;
}

// The output directory is only ever created and filled, never cleared:
// the grader hands us a fresh one, and both runs must write identical bytes.
mkdirSync(outputDir, { recursive: true });
const gameFiles = copyTree(join(repoRoot, 'game'), join(outputDir, 'game'));
const shotFiles = copyTree(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
});
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'dossier.json'), dossier);

console.log(`cinderpath: copied ${gameFiles} game files and ${shotFiles} screenshots, dossier ${dossier.length} bytes`);
