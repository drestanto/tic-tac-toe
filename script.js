const HUMAN = 'X';
const BOT = 'O';

let board = Array(9).fill(null);
let gameOver = false;
let humanStarts = true;
let score = { wins: 0, losses: 0, draws: 0 };

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const scoreEl = document.getElementById('score');
const cells = Array.from(document.querySelectorAll('.cell'));
const starterSelect = document.getElementById('starterSelect');

cells.forEach(cell => {
  cell.addEventListener('click', () => onCellClick(Number(cell.dataset.index)));
});
document.getElementById('resetBtn').addEventListener('click', resetGame);
starterSelect.addEventListener('change', resetGame);

function onCellClick(index) {
  if (gameOver || board[index] !== null) return;
  makeMove(index, HUMAN);

  const result = GameLogic.checkResult(board);
  if (result) {
    endGame(result);
    return;
  }

  botTurn();
}

function botTurn() {
  const botMove = GameLogic.findBestMove(board, BOT, HUMAN);
  makeMove(botMove, BOT);

  const result = GameLogic.checkResult(board);
  if (result) {
    endGame(result);
    return;
  }

  statusEl.textContent = 'Your turn';
}

function makeMove(index, player) {
  board[index] = player;
  const cell = cells[index];
  cell.textContent = player;
  cell.classList.add(player === HUMAN ? 'x' : 'o');
  cell.disabled = true;
}

function endGame(result) {
  gameOver = true;
  cells.forEach(cell => (cell.disabled = true));

  if (result.winner === HUMAN) {
    statusEl.textContent = 'You win! (that should not happen)';
    score.wins++;
  } else if (result.winner === BOT) {
    statusEl.textContent = 'Bot wins!';
    score.losses++;
  } else {
    statusEl.textContent = "It's a draw!";
    score.draws++;
  }

  if (result.line) {
    result.line.forEach(i => cells[i].classList.add('win'));
  }

  updateScoreDisplay();
}

function updateScoreDisplay() {
  scoreEl.textContent = `Wins: ${score.wins} | Losses: ${score.losses} | Draws: ${score.draws}`;
}

function resetGame() {
  board = Array(9).fill(null);
  gameOver = false;
  humanStarts = starterSelect.value === 'human';
  cells.forEach(cell => {
    cell.textContent = '';
    cell.disabled = false;
    cell.classList.remove('x', 'o', 'win');
  });

  if (humanStarts) {
    statusEl.textContent = 'Your turn';
  } else {
    statusEl.textContent = 'Bot moves first...';
    botTurn();
  }
}

resetGame();
