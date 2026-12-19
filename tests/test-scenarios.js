// Automated tests for bot behavior scenarios.
// Run with: node tests/test-scenarios.js
const { checkResult, findBestMove } = require('../game-logic.js');

const HUMAN = 'X';
const BOT = 'O';
const CORNERS = [0, 2, 6, 8];
const CENTER = 4;
const OPPOSITE_CORNER = { 0: 8, 2: 6, 6: 2, 8: 0 };

let passCount = 0;
let failCount = 0;

function assert(condition, message) {
  if (condition) {
    passCount++;
    console.log(`  PASS: ${message}`);
  } else {
    failCount++;
    console.log(`  FAIL: ${message}`);
  }
}

function emptyBoard() {
  return Array(9).fill(null);
}

// --- Scenario 1: starting-side option exists ---
// This is a UI feature (who-starts dropdown in index.html / script.js),
// verified here by confirming both game flows are playable:
// bot-can-move-first, and human-can-move-first, via findBestMove directly.
console.log('Scenario 1: either side can start');
{
  const board = emptyBoard();
  const botFirstMove = findBestMove(board, BOT, HUMAN);
  assert(botFirstMove !== null, 'bot can produce a move when starting first');

  const board2 = emptyBoard();
  board2[0] = HUMAN; // human starts first
  const botReply = findBestMove(board2, BOT, HUMAN);
  assert(botReply !== null, 'bot can produce a move when human started first');
}

// --- Scenario 2: if bot starts first, it must take a corner ---
console.log('Scenario 2: bot starting first takes a corner');
{
  const board = emptyBoard();
  const move = findBestMove(board, BOT, HUMAN);
  assert(CORNERS.includes(move), `bot's opening move (${move}) is a corner`);
}

// --- Scenario 3: bot starts in a corner, human takes center,
// bot must take the opposite corner (crossing) ---
console.log('Scenario 3: human takes center after bot corner -> bot takes opposite corner');
{
  const board = emptyBoard();
  const botFirst = findBestMove(board, BOT, HUMAN);
  board[botFirst] = BOT;

  board[CENTER] = HUMAN;

  const botSecond = findBestMove(board, BOT, HUMAN);
  const expectedOpposite = OPPOSITE_CORNER[botFirst];
  assert(
    botSecond === expectedOpposite,
    `bot's opening corner ${botFirst}, human center, bot plays opposite corner ${expectedOpposite} (actual: ${botSecond})`
  );
}

// --- Scenario 4: bot starts first, human does NOT take center ->
// bot should aim for another corner, setting up a fork / win,
// and ultimately should not lose (win or draw) against a non-center reply ---
console.log('Scenario 4: human avoids center after bot corner -> bot aims for another corner and does not lose');
{
  const board = emptyBoard();
  const botFirst = findBestMove(board, BOT, HUMAN);
  board[botFirst] = BOT;

  // Human plays an edge (not center, not a corner) as the "not center" reply.
  const edges = [1, 3, 5, 7];
  const humanMove = edges[0];
  board[humanMove] = HUMAN;

  const botSecond = findBestMove(board, BOT, HUMAN);
  assert(CORNERS.includes(botSecond), `bot's second move (${botSecond}) aims for another corner`);
  board[botSecond] = BOT;

  // Play out the rest of the game: bot always optimal, human always
  // picks the first available empty cell (a deliberately weak, non-center strategy).
  let currentPlayer = HUMAN;
  let result = checkResult(board);
  while (!result) {
    if (currentPlayer === BOT) {
      const move = findBestMove(board, BOT, HUMAN);
      board[move] = BOT;
    } else {
      const move = board.findIndex(c => c === null);
      board[move] = HUMAN;
    }
    result = checkResult(board);
    currentPlayer = currentPlayer === BOT ? HUMAN : BOT;
  }

  assert(result.winner !== HUMAN, `bot does not lose when human avoids center (result winner: ${result.winner})`);
}

// --- Scenario 5: human starts first anywhere -> bot responds with a corner
// (when center/corner is available; the classic optimal reply is center if
// human didn't take it, otherwise a corner) ---
console.log('Scenario 5: human starts first -> bot takes a corner when center is already taken, or center otherwise');
{
  // 5a: human opens in the center -> optimal bot reply is a corner.
  {
    const board = emptyBoard();
    board[CENTER] = HUMAN;
    const botMove = findBestMove(board, BOT, HUMAN);
    assert(CORNERS.includes(botMove), `human opens center, bot replies with corner (actual: ${botMove})`);
  }

  // 5b: human opens in a corner -> optimal bot reply is the center.
  {
    const board = emptyBoard();
    board[0] = HUMAN;
    const botMove = findBestMove(board, BOT, HUMAN);
    assert(botMove === CENTER, `human opens corner, bot replies with center (actual: ${botMove})`);
  }

  // 5c: human opens on an edge -> optimal bot reply is the center.
  {
    const board = emptyBoard();
    board[1] = HUMAN;
    const botMove = findBestMove(board, BOT, HUMAN);
    assert(botMove === CENTER, `human opens edge, bot replies with center (actual: ${botMove})`);
  }
}

console.log(`\n${passCount} passed, ${failCount} failed`);
process.exit(failCount > 0 ? 1 : 0);
