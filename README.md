# Starfall Survey — Chart the Veridian Reach

[![make.fun · best-space-exploration-game-20261204-1200](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/sahin99chy/starfall-survey/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/sahin99chy/starfall-survey/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)

A 2D canvas space exploration game, entered in the [make.fun bounty "Make the best space exploration game"](https://make.fun/bounty/best-space-exploration-game-20261204-1200).

Fly the survey ship **Kestrel** through the **Veridian Reach** and scan all **8 planets** before the 300-second survey window closes. Fuel is life: thrust burns it, HELIOS GATE refills it, and ice asteroids carry fuel cells. The star's corona and the asteroid belts eat your hull. Three hidden sites wait in the outer dark, each holding an artifact that changes how the ship flies.

## How to play

```sh
node serve.ts        # serves game/ on http://localhost:8080
```

Then open http://localhost:8080 in a desktop browser. No build step, no network, no libraries — plain static files.

| Key | What it does |
| --- | --- |
| W / ↑, A / ←, D / → | Thrust and turn (Newtonian drift) |
| S / ↓ | Brake |
| Click | Set a navigation target (nav line + distance) |
| Space | Start / fly again |
| P | Pause |
| M | Mute |

## The game

- **8 planets** to scan — hold inside scan range for 4 seconds each. Every scan pays its value plus ore × 2 and data × 3.
- **3 hidden sites** — scanning LYSSARA, NYX PRIME, and KORRATH reveals the DERELICT STATION, ANCIENT BEACON, and CRASHED PROBE. Each holds an artifact worth 250 points: Efficient Thrusters (−20% fuel burn), Long-Range Scanner (+60 scan range), Reinforced Hull (+40 hull on pickup).
- **Resources** — mine small asteroids for ore (+5) and fuel cells (+25 fuel); HELIOS GATE refuels at 30/s.
- **Hazards** — big asteroids (−10 hull, knockback, 2 s invulnerability) and the star's corona (14 hull/s inside radius 260).
- **HUD** — fuel/hull bars, time, score, ore/data/artifacts, worlds charted, a Survey Log, and a minimap of the Reach.
- **Feel** — particle thrust bursts, scan pulse rings, impact bursts, procedural WebAudio beeps, a drifting starfield and nebulae.

## Files

- `game/index.html` — the page, canvas, and status line.
- `game/src/config.js` — every constant, planet, site, belt, and colour.
- `game/src/random.js` — the seeded generator (mulberry32).
- `game/src/world.js` — the rules and state: physics, scanning, fuel, time, score.
- `game/src/input.js` — keyboard and mouse.
- `game/src/particles.js` — the pooled particle system.
- `game/src/sound.js` — procedural WebAudio.
- `game/src/render.js` — the canvas renderer: system, ship, HUD, log, minimap, screens.
- `game/src/shots.js` — the staged screenshot scenes, driven by an autopilot.
- `game/src/main.js` — boot and the fixed 1/60 s loop.
- `main.ts` — the hand-in program (copies `game/` + `screenshots/` to `/output`, writes `dossier.json`).
- `serve.ts` — a tiny static server for local testing.
- `shots.json` — the four staged shots (seed 7).
- `screenshots/` — the four staged JPEGs.

## License

MIT — see [LICENSE](LICENSE).
