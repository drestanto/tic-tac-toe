# Tic-Tac-Toe (1 Player vs Unbeatable Bot)

Entry point for context on this project. Read this first, then follow links below as needed.

## What this is
A single-player Tic-Tac-Toe game: human vs. bot. The bot uses an optimal algorithm (minimax with alpha-beta pruning), so it never loses — only wins or draws.

## Project checkpoints
This project is built in small steps. Each step/substep is saved to a markdown file in this folder as it's completed, so work can be resumed or audited at any point, even in a fresh session.

- [DECISIONS.md](./DECISIONS.md) — tech stack and other choices made, with rationale.
- [ARCHITECTURE.md](./ARCHITECTURE.md) — file structure, how the code is organized (filled in as code is written).
- [PROGRESS.md](./PROGRESS.md) — checkpoint log of completed steps, in order.
- [TESTING.md](./TESTING.md) — automated test scenarios and how to run them.

## Current status
Feature-complete and tested. Session ended 2026-12-18 with no pending work. See PROGRESS.md for the full checkpoint log.

## Resuming this project
1. Open `index.html` in a browser to play.
2. Run `node tests/test-scenarios.js` to verify bot behavior (see TESTING.md).
3. Read PROGRESS.md top to bottom for what's been done; ARCHITECTURE.md for how files fit together; DECISIONS.md for why choices were made.
