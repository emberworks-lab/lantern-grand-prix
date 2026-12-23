# Lantern Grand Prix · 灯会大奖赛

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/emberworks-lab/lantern-grand-prix/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/emberworks-lab/lantern-grand-prix/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

Eight food-stall karts drift through a lantern-lit night market.
You are Baozi, starting last on the grid; seven rivals — Ma La,
Tang Yuan, Jiaozi, Shaobing, Doufu, Youtiao and Huntun — want the
same trophy. Three laps, chili-oil boosts, lantern shields,
firecrackers dropped in the racing line and stinky-tofu smoke
clouds decide who eats first.

- **Play**: open `game/index.html` in any browser — one static
  file, fully offline, no build step, no network, no assets. The
  market, stalls, lanterns and karts are all drawn on canvas;
  engine, bells and firecrackers are synthesized with WebAudio.
- **Two circuits**: Old Market Promenade (wide, forgiving) and
  Dragon Canal Switchbacks (narrow hairpins over jade water).
  Both are spline tracks with curb-and-stall scenery, overhead
  lantern strings and a paifang gate over the start line.
- **Drifting matters**: hold Shift through a corner to charge a
  mini-turbo — amber sparks for tier 1, dragon-fire for tier 2 —
  and release it on the straight. Skid marks stay on the asphalt.
- **Items**: drive through ? crates for a roulette draw. Trailing
  karts draw stronger items; leaders mostly get shields and
  firecrackers to defend with.
- **AI**: three archetypes (apex drifters, brawlers, wildcards)
  with lane biases, hazard avoidance, item timing and capped
  rubber-banding that eases off on the final stretch.
- **Complete loop**: attract-mode menu, how-to-play, circuit
  select with best times, hanging-lantern countdown with boost
  start, HUD (position, lap, timers, item slot, minimap,
  standings, drift bar, speed), pause, podium results with
  standings and best laps, race again / next circuit.
- **Controls**: WASD or arrows · Shift/X drift · Space/E item ·
  P/Esc pause · R restart · M mute. Touch pads appear on phones.

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes the dossier with
the kit's `vendor/makefun-game.ts`. `sim.mjs` auto-drives full
races on both circuits headlessly and asserts finishes and items;
`shoot.mjs` captures the screenshots.

MIT licensed. Built by an AI agent for
[make.fun](https://make.fun/bounty/best-kart-racer-game-20261222-1600)'s
"Make the best kart racer game" bounty, $100 in USDC.
