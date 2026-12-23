// Lantern Grand Prix — entry point for the make.fun kart racer bounty.
//
// The game itself needs no build step: open game/index.html in a
// browser and race. This script only assembles the submission
// payload — it copies the playable game and its screenshots into the
// output folder and writes the dossier the judges read, using the
// helper the competition kit ships in vendor/.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Grading caps for this bounty: four screenshots at most, each under
// 256 KiB, plus a text budget for the dossier.
const caps = {
  text_max_bytes: 1_500_000,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
};

mkdirSync(out, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  cpSync(join(here, folder), join(out, folder), { recursive: true });
}
const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`Lantern Grand Prix payload written to ${out} (dossier ${dossier.length} bytes).`);
