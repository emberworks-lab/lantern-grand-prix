// Headless playthrough checks for Lantern Grand Prix.
// Usage: node sim.mjs
import { launch, GAME, sleep } from './cdp.mjs';

const { evaluate, goto, problems, close } = await launch(1280, 720);
let pass = 0, fail = 0;
const check = (name, cond, extra) => {
  if (cond) { pass++; console.log('  ok  ' + name); }
  else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); }
};

await goto(GAME);
await sleep(600);
let s = JSON.parse(await evaluate('JSON.stringify(__game.summary())'));
check('boots to menu attract mode', s.screen === 'menu', JSON.stringify(s));

// full race, player auto-driven by the AI controller, track 1
await evaluate('__game.startRace(0,false); __game.setPlayerAuto(true); __game.beginRace();' +
  'document.querySelector("canvas").dispatchEvent(new KeyboardEvent("keydown",{key:"p"}))');
// countdown is screen state; jump straight to racing for the sim
await evaluate('__game.fastForward(1)');
s = JSON.parse(await evaluate('JSON.stringify(__game.summary())'));
console.log(' after start:', JSON.stringify(s));

// race in 20s chunks until the player finishes (cap 240s sim time)
let finished = false;
for (let i = 0; i < 12 && !finished; i++) {
  await evaluate('__game.fastForward(20)');
  s = JSON.parse(await evaluate('JSON.stringify(__game.summary())'));
  console.log('  t=' + s.raceTime + ' rank=' + s.player.rank +
    ' lap=' + s.player.lap + ' prog=' + s.player.prog +
    ' item=' + s.player.item + ' boxes=' + s.boxesActive);
  finished = s.player.finished;
}
check('player completes 3 laps track 1', finished, JSON.stringify(s.player));
check('finish time sane (50-200s)', s.player.finishTime > 50 && s.player.finishTime < 200,
  'finish=' + s.player.finishTime);
check('best lap recorded', s.player.bestLap && s.player.bestLap > 15,
  'bestLap=' + s.player.bestLap);
check('all 8 racers ranked', s.standings.length === 8, s.standings.join(','));

// items: give + use each
for (const id of ['chili', 'shield', 'cracker', 'tofu']) {
  await evaluate(`__game.giveItem('${id}'); __game.useItem(); __game.fastForward(0.5)`);
  s = JSON.parse(await evaluate('JSON.stringify(__game.summary())'));
  check('item usable: ' + id, s.player.item === null);
}

// track 2 also completable
await evaluate('__game.startRace(1,false); __game.setPlayerAuto(true); __game.beginRace()');
finished = false;
for (let i = 0; i < 14 && !finished; i++) {
  await evaluate('__game.fastForward(20)');
  s = JSON.parse(await evaluate('JSON.stringify(__game.summary())'));
  finished = s.player.finished;
}
check('player completes 3 laps track 2', finished,
  't=' + s.raceTime + ' lap=' + s.player.lap + ' prog=' + s.player.prog);
console.log(' track2 finish:', s.player.finishTime, 'rank:', s.player.rank);

check('no console errors', problems.length === 0, problems.join(' | '));
console.log(`\nsim: ${pass} passed, ${fail} failed`);
close();
process.exit(fail ? 1 : 0);
