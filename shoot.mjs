// Screenshot driver for Lantern Grand Prix.
// Usage: node shoot.mjs [outDir] [shot ...]  (menu race canal results tracks)
// Defaults: screenshots/ with the four submission shots at 1280x720.
import { mkdirSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { launch, GAME, sleep } from './cdp.mjs';

const outDir = process.argv[2] || new URL('./screenshots', import.meta.url).pathname;
const shots = process.argv.slice(3).length ? process.argv.slice(3)
  : ['race', 'canal', 'menu', 'results'];
const W = +(process.env.WIDTH || 1280), H = +(process.env.HEIGHT || 720);
mkdirSync(outDir, { recursive: true });

const { send, goto, evaluate, problems, close } = await launch(W, H);
const names = { race: '1-race', canal: '2-canal', menu: '3-menu',
                results: '4-results', tracks: '5-tracks' };
for (const shot of shots) {
  await goto(GAME + '?shot=' + shot);
  await sleep(1200);
  const state = await evaluate('JSON.stringify(__game.summary())');
  const cap = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 });
  const file = join(outDir, (names[shot] || shot) + '.jpg');
  writeFileSync(file, Buffer.from(cap.result.data, 'base64'));
  console.log(shot, state.slice(0, 140), '->', file,
    Math.round(statSync(file).size / 1024) + 'KiB');
}
console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'no console errors');
close();
process.exit(problems.length ? 1 : 0);
