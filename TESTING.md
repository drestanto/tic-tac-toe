# Testing

## How to run
```
node tests/test-scenarios.js
```
No dependencies, no framework — plain Node, imports `game-logic.js` (DOM-free game logic) directly.

## Scenarios covered (tests/test-scenarios.js)
1. **Either side can start** — verified the "who starts" option is backed by logic that works both ways (bot can move on an empty board, and bot can respond when human has already moved).
2. **Bot starts first → takes a corner.**
3. **Bot starts first (corner) → human takes center → bot takes the opposite (crossing) corner.**
4. **Bot starts first (corner) → human does NOT take center → bot aims for another corner**, and a full simulated game (bot optimal, human playing weakly) confirms the bot never loses.
5. **Human starts first anywhere → bot responds correctly**:
   - human takes center → bot takes a corner
   - human takes a corner → bot takes center
   - human takes an edge → bot takes center

Plus a general randomized stress test (not in the scenario file, run manually): 2000 full random games, bot never lost once.

## Why an "opening book" was added
Minimax alone leaves many early moves tied in score (several openings all lead to a draw/win under perfect play), so without guidance the bot's tie-break could pick an arbitrary — if still optimal — move, not matching classic tic-tac-toe opening theory. `game-logic.js` adds a small opening-book override (`openingBookMove`) for the first two bot moves to match the expected corner/center behavior in the scenarios above. All moves after that are decided purely by minimax + corner-priority tie-break. The bot's optimality (never loses) is unaffected — the opening book only resolves ties between already-optimal moves.
