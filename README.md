# PilahCepat — Indonesian Waste Sorting Arcade

**Arbiter Hacks V1 — Theme track: "Rethinking Waste"** · Sort falling waste into the
right bin in 60 seconds. 40 real Indonesian waste items, 19 traps, 5 levels,
local leaderboard, practice mode. Bilingual (Bahasa Indonesia / English).
Zero dependencies, zero network calls — runs fully offline.

**Play:** https://rahmatjibran04-byte.github.io/arbiter-pilahcepat/
(open `index.html` directly, or `python3 -m http.server` — no build step)

## Results (measured, not claimed)

| Check | Result |
|---|---|
| Independent QA, final round (QA-4) | **10/10, ZERO known defects** |
| QA history | QA-1 9.0 (fail: 3 defects) → QA-2 9.5 → QA-3 9.5 → **QA-4 10/10 PASS** |
| Full 60-second rounds played in real Chromium | 10+ rounds, desktop + mobile, up to 100% accuracy |
| Waste-item data | **40/40 items verified** against Indonesian sources; `items.js` deep-equal to verified data |
| Facts | **5/5 verified** with cited sources (KLHK/SIPSN, Jambeck et al. 2015, *Science*) |
| Console errors / warnings during full play | **0** |
| External network requests while playing | **0** (4 local files only) |
| Input methods tested | Click-select, drag (mouse + touch), keyboard 1–4 — all working |
| Viewports tested | Desktop 1280px, mobile 390px — no overlap, no horizontal scroll |

## Screenshots

![Start screen (desktop)](docs/screenshots/01-start-desktop.png)
![Mid-game (desktop)](docs/screenshots/02-midgame-desktop.png)
![Fact card (mobile)](docs/screenshots/03-fact-mobile.png)
![End screen (desktop)](docs/screenshots/04-end-desktop.png)
![Start screen (mobile)](docs/screenshots/05-start-mobile.png)

## How to play

1. Waste items fall one by one. Put each item in the correct bin:
   **Organik** (green) · **Anorganik / Recyclable** (blue) · **B3 / Hazardous**
   (red) · **Residu / Residual** (grey).
2. Click an item, then click a bin — or drag it — or press `1–4`.
3. Correct: +100 × combo multiplier (×2 at 5 streak, ×3 at 10).
   Wrong or missed: combo resets, and the game shows the right bin + why.
4. 60 seconds per round. Every 12 seconds the level rises: items fall faster
   and trickier (trap items up to ~57%). After each level, a verified fact
   about waste in Indonesia appears.
5. Final score = accuracy + speed. Top 5 local scores are saved on your device.
6. **Practice mode:** no timer, every answer shows the reason — learn all 40
   items, including the traps (e.g. thermal receipt = residual, plastic straw
   = residual, greasy pizza box = residual, mercury thermometer = B3).

## The problem (Theme track)

Indonesia generates roughly **64 million tonnes of waste per year** (KLHK
estimate), and most of it is not sorted at the source — mixed waste makes
recycling expensive and pushes more plastic to landfill and the ocean
(Indonesia was the world's 2nd-largest contributor of plastic waste to the
ocean in the Jambeck et al. 2015 study, 0.48–1.29 million tonnes/year).
Sorting correctly is a skill most people never practise: common items like
thermal receipts, plastic straws, and paper cups lined with plastic are
routinely put in the wrong bin.

PilahCepat makes that skill trainable in 60 seconds: the game *is* the
intervention — every round is a sorting drill with immediate feedback and the
reason for each category. **How we measure success:** player sorting accuracy
from round 1 to round 5, and the percentage of trap items answered correctly.
In QA playthroughs, accuracy reached 97–100% on full rounds; the practice
mode exists specifically so the trap rate can be learned, not just gamed.

## Tech

- Vanilla HTML + CSS + JavaScript. No framework, no CDN, no build step.
- WebAudio sound effects (correct / wrong / level-up) with a persistent mute
  toggle. `localStorage` leaderboard and language preference.
- All 40 items + 5 facts embedded in `items.js` (generated from verified JSON,
  never hand-transcribed).
- Categories follow Indonesian household sorting practice (organik–anorganik–
  B3–residu, per KLHK/DLH/bank sampah guidance; UU No. 18/2008, PP 81/2012,
  Permen LHK P.75/2019). Where sources genuinely conflicted, the item was
  dropped from the game instead of guessed — 15+ items were rejected for
  ambiguity (Tetra Pak, kresek, pecahan kaca, jelantah, …).

## Project structure

```
index.html          Start screen, HUD, play area, 4 bins, overlays
styles.css          Responsive (390px / 1280px), reduced-motion support
game.js             Game logic, i18n (ID/EN), WebAudio, leaderboard
items.js            40 verified items + 5 verified facts (embedded data)
docs/screenshots/   Screenshots from independent QA (desktop + mobile)
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or just open `index.html` in a browser — it also works from `file://`.

## Hackathon

- **Event:** Arbiter Hacks V1 (Devpost) — Theme track "Rethinking Waste"
- **Submission deadline:** 21 Dec 2026, 12:00 WIB
- **Prizes (honest):** $300 real cash in total ($100 1st / $50 2nd per track);
  the "$7,800" headline is mostly vendor credits (Adaption + Deployxa).
- **Status:** repo + game + QA done. Demo video (2–3 min) and Devpost
  submission are still pending — both are the entrant's own actions.

## License

MIT — see `LICENSE`. Built by Jibran Rahmat Madani (UIN Suska Riau, Indonesia).
