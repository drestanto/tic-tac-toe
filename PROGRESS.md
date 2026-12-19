# Progress Checkpoints

## Step 1: Tech stack decided — DONE (2026-12-18)
- Chose HTML + CSS + vanilla JS, minimax w/ alpha-beta pruning for bot.
- Saved in DECISIONS.md.

## Step 2: index.html created — DONE (2026-12-18)
- Board (3x3 buttons), status line, reset button, score tracker.

## Step 3: style.css created — DONE (2026-12-18)
- Dark theme, grid board, cell states (x/o/win highlight), reset button, score display.

## Step 4: script.js created — DONE (2026-12-18)
- Game state, click handling, win/draw detection, score tally.
- Bot AI: minimax with alpha-beta pruning, depth-adjusted scoring. Unbeatable.
- ARCHITECTURE.md written to describe file structure and flow.

## Status: Game complete
All three files (index.html, style.css, script.js) are in place. Open index.html in a browser to play.

## Step 5: who-starts option added — DONE (2026-12-18)
- Added `starterSelect` dropdown (You / Bot) in index.html, wired in script.js.
- Choosing "Bot" triggers bot's first move automatically on reset.

## Step 6: game logic extracted to game-logic.js — DONE (2026-12-18)
- Moved `checkResult`, `minimax`, `findBestMove` out of script.js into DOM-free `game-logic.js` (UMD-style: `window.GameLogic` in browser, `module.exports` in Node).
- `minimax`/`findBestMove` now take `bot`/`human` symbol params, so either side can be computed as "to move" first.
- script.js updated to call `GameLogic.*` instead of local functions.

## Step 7: automated scenario tests added — DONE (2026-12-18)
- Added `tests/test-scenarios.js` (plain Node, no framework) covering all 5 requested scenarios:
  1. either side can start
  2. bot starting first takes a corner
  3. human takes center after bot corner -> bot takes opposite (crossing) corner
  4. human avoids center after bot corner -> bot aims for another corner, never loses
  5. human starts anywhere -> bot responds with corner/center correctly
- Added an opening-book tie-break (`openingBookMove` in game-logic.js) so minimax's tied-score early moves match classic optimal opening theory instead of an arbitrary index. Documented in TESTING.md.
- Verified: `node tests/test-scenarios.js` → 9/9 passed.
- Extra sanity check (not committed as a script): 2000 randomized full games, bot lost 0 times.

## Status: Feature complete + tested
Run the game: open `index.html`. Run tests: `node tests/test-scenarios.js` (see TESTING.md).

## Session end (2026-12-18)
User terminated the session here. Project is feature-complete and tested; no pending work.

## Next step (if any)
- None pending. Optional future work (not started): difficulty levels, UI polish, visual "who moves first" indicator.
