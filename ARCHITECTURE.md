# Architecture

## Files
- **index.html** — page structure: who-starts selector, 3x3 board of buttons, status line, reset button, score tracker. Links game-logic.js and script.js.
- **style.css** — dark theme, CSS grid board layout, cell states (`.x`, `.o`, `.win`), starter-select styling.
- **game-logic.js** — pure, DOM-free game logic, shared between the browser and Node tests. Exposed as `window.GameLogic` in the browser, `module.exports` in Node (UMD-style wrapper):
  - `checkResult` — checks all 8 win lines, or reports a draw.
  - `minimax` — alpha-beta pruned minimax, depth-adjusted scoring (prefers faster wins, slower losses), parameterized by which symbol is bot/human (so either side can play first).
  - `findBestMove` — picks the minimax-optimal move; when multiple moves tie in score, applies a corner-first tie-break, plus a small opening-book override for the first two bot moves so early play matches classic optimal tic-tac-toe opening theory (see TESTING.md for rationale).
- **script.js** — DOM/UI wiring only:
  - Board state: `board` array of 9 cells (`null`, `'X'`, or `'O'`).
  - Who-starts dropdown (`starterSelect`) — human or bot may start; changing it resets the game.
  - `onCellClick` / `botTurn` — handles a move, checks for game end, hands off to the other side.
  - `endGame` / `resetGame` — end-of-game UI updates and score tally (wins/losses/draws), new game reset, triggers bot's first move if bot starts.
- **tests/test-scenarios.js** — Node test script exercising `game-logic.js` directly (see TESTING.md).

## Flow
1. Game starts; if bot is set to go first, it moves immediately via `findBestMove`.
2. Human clicks an empty cell → marked `X`. Check for game end.
3. If not over, bot computes its move via `findBestMove` and plays immediately. Check for game end again.
4. Repeat from step 2.

## Why game-logic.js is separate from script.js
Splitting DOM-free logic (board rules + minimax) from DOM wiring lets the logic be imported and tested in plain Node (no browser, no test framework) via `require('../game-logic.js')`, while the browser loads the same file as a `<script>` tag. See TESTING.md.
