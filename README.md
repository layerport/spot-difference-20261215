[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/layerport/spot-difference-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/layerport/spot-difference-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# Senja Spots — Cari Bedanya

An original spot-the-difference game, built for the
[make.fun bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
Two near-identical pictures side by side, drawn procedurally on canvas —
no image files, no network, no build step. Open `game/index.html` in a
desktop browser and play with mouse and keyboard.

## How to play

Three hand-drawn scenes in rising difficulty:

1. **Taman Senja** — a dusk garden, 7 differences, 2:30
2. **Pelabuhan Pagi** — a morning harbor, 8 differences, 2:30
3. **Kafe Malam** — a night café, 10 differences, 3:00

Click a difference on either picture to mark it with a golden ring on both
sides. A wrong click costs 25 points and 5 seconds. Streaks build a combo
multiplier; clearing a level banks a time bonus. Press **H** for a hint
(3 per level, 8s cooldown), **R** to restart, **N** for the next level,
**1–3** to pick a level, **Esc** for the menu, **M** to mute. Every sound
is synthesized with WebAudio — no audio files.

| Key | Action |
|-----|--------|
| Click | mark a difference |
| H | hint (3 per level) |
| R | restart level |
| N | next level |
| 1–3 | pick a level |
| Esc | back to menu |
| M | mute sounds |

## Layout

- `main.ts` — the entrypoint: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` via `vendor/makefun-game.ts`
- `game/index.html` — page shell and styles
- `game/src/config.js` — tunable constants
- `game/src/scenes.js` — the three procedural scenes and their differences
- `game/src/render.js` — panels, found rings, hint pulse, particles
- `game/src/audio.js` — synthesized sound effects
- `game/src/input.js` — mouse and keyboard
- `game/src/ui.js` — HUD and overlay screens
- `game/src/main.js` — state machine, timer, scoring, flow
- `screenshots/` — real renders of the game in a browser
- `vendor/makefun-game.ts` — the kit library, unchanged

## Play-test

```sh
node serve.ts   # http://localhost:8080
```

## Hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
