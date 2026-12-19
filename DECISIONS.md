# Decisions

## Tech stack (2026-12-18)
- **HTML + CSS + vanilla JavaScript**, no framework, no build tooling.
- **Bot AI**: Minimax algorithm with alpha-beta pruning (depth-adjusted scoring so it prefers faster wins / slower losses). This is the provably optimal algorithm for tic-tac-toe — the bot never loses.

**Why**: Tic-tac-toe's state space is tiny (≤9 moves), so minimax runs instantly in-browser. No backend or libraries needed. Plain HTML/CSS/JS keeps the project portable and dependency-free.

**Chosen by user**: confirmed HTML + CSS over other options.
