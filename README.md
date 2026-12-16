[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/yongkangz531-hash/twin-lanterns-grand-tour/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/yongkangz531-hash/twin-lanterns-grand-tour/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

# Twin Lanterns: Grand Tour

**12 hand-drawn scenes · 120 differences · Story / Classic / Expert · hints, magnifier, daily seed**

An original spot-the-difference game built for the
[make.fun bounty “Make the best spot the difference game”](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
Two lantern-lit pictures hang side by side; the twin hides secrets, and you hunt them.

## The tour

Twelve scenes, each painted entirely in code on canvas — no image files, no libraries,
no network requests:

1. Lantern Harbour · 2. Night Market · 3. Mountain Cabin · 4. Tea Garden ·
5. Observatory Hill · 6. Bakery Street · 7. Coral Aquarium · 8. Snow Cable Car ·
9. Desert Oasis · 10. Rainforest Falls · 11. Aurora Camp · 12. Maple Temple

Every scene holds **10 data-driven differences** (120 in all): colours that changed,
things that vanished or appeared, things that moved, grew, shrank, or had their words
quietly rewritten on a sign.

## How to play

- **Story** hides 5 secrets per scene, **Classic** 7, **Expert** all 10.
- Click a difference in either picture; golden rings mark every find on both panels,
  with FOUND and STILL HIDING counters, progress dots and a timer bar that warms
  from green to amber to red.
- Streaks build a combo multiplier; wrong clicks cost 5 seconds and shake the frame.
- Three hints per scene pulse a pink ring around one hidden secret.
- A magnifier lens zooms the twin picture; WebAudio chimes are synthesised live.
- Keyboard play: arrow keys move the crosshair, Enter confirms, H hints, 1–9 jump scenes.
- Finish a scene for a star rating and light it on the tour tabs (0/12 → 12/12).
- A daily seed reshuffles which secrets hide, so the tour is fresh every day.

## Run it

Open `game/index.html` in desktop Chrome, or serve the folder with any static server.
The hand-in program is `main.ts` (Node 22, standard library only): it copies `game/`
and `screenshots/` to `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes `dossier.json`
with the vendored make.fun library.

## License

MIT — see `LICENSE`.
