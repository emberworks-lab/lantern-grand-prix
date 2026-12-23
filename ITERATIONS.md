# Lantern Grand Prix — iteration log

Built in-window on 2026-12-23 for make.fun's kart racer bounty
(best-kart-racer-game-20261222-1600, verified free to enter).
Concept approved by the owner the evening before; Gemini (Neon
High, strongest available) and Stitch UI prototypes were really
consulted pre-window and set the direction: indigo/amber lacquer
HUD, lantern strings, paifang gate, striped food stalls, drift
sparks in two tiers, corner HUD with minimap and drift bar.

Polish rounds (actual editing minutes, honestly recorded — the
owner's standard is 5 rounds x 20 minutes; this build ran faster
than that and the shortfall is stated, not rounded up):

1. Core build (~8 min): spline tracks x2, velocity/grip kart
   physics, drift mini-turbo tiers, 7 AI in 3 archetypes with
   capped rubber-banding, 4 items + roulette, hazards, HUD,
   menu/how-to/track-select/countdown/pause/results, WebAudio.
2. Screenshot fixes (~3 min): podium order, ground fill past the
   world edge, stalls kept clear of the racing ribbon, hero-shot
   rank/drift-bar consistency.
3. Portrait pass (~4 min): 393x852 HUD re-layout (timer under the
   position badge, smaller minimap/item slot, drift bar above the
   touch pads, speed readout moved), verified by screenshot.
4. Completeness pass (~4 min): how-to/pause/countdown screens
   screenshot-checked; software-rendering frame rate measured at
   ~55 fps in a live race; headless sim auto-drives both circuits
   to the finish (11/11 checks, no console errors).
5. Final pass: fresh submission screenshots at 1280x720 (all
   under 256 KiB), file manifest checked, README badges, license,
   ownership file.

Known trade-offs: races run about 60-80 seconds; the player
starts 8th by design; AI item use is timed rather than tactical
on the last corner.
