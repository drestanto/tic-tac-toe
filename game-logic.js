// Pure game logic, no DOM dependency. Usable in the browser (as GameLogic global)
// and in Node (via module.exports) for automated testing.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GameLogic = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  function checkResult(b) {
    for (const line of WIN_LINES) {
      const [a, c, d] = line;
      if (b[a] && b[a] === b[c] && b[a] === b[d]) {
        return { winner: b[a], line };
      }
    }
    if (b.every(cell => cell !== null)) {
      return { winner: null, line: null };
    }
    return null;
  }

  // Minimax with alpha-beta pruning. `bot` and `human` are the symbols
  // ('X' or 'O') assigned to each side for this game.
  function minimax(b, depth, isMaximizing, alpha, beta, bot, human) {
    const result = checkResult(b);
    if (result) {
      if (result.winner === bot) return 10 - depth;
      if (result.winner === human) return depth - 10;
      return 0;
    }

    if (isMaximizing) {
      let maxEval = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (b[i] === null) {
          b[i] = bot;
          const evalScore = minimax(b, depth + 1, false, alpha, beta, bot, human);
          b[i] = null;
          maxEval = Math.max(maxEval, evalScore);
          alpha = Math.max(alpha, evalScore);
          if (beta <= alpha) break;
        }
      }
      return maxEval;
    } else {
      let minEval = Infinity;
      for (let i = 0; i < 9; i++) {
        if (b[i] === null) {
          b[i] = human;
          const evalScore = minimax(b, depth + 1, true, alpha, beta, bot, human);
          b[i] = null;
          minEval = Math.min(minEval, evalScore);
          beta = Math.min(beta, evalScore);
          if (beta <= alpha) break;
        }
      }
      return minEval;
    }
  }

  const CENTER = 4;
  const CORNERS = [0, 2, 6, 8];
  const OPPOSITE_CORNER = { 0: 8, 2: 6, 6: 2, 8: 0 };

  // Among moves tied for the best minimax score, prefer corners, then
  // center, then edges. Many tic-tac-toe positions have several equally
  // optimal moves (e.g. any move leads to a draw with perfect opponent
  // play); this tie-break keeps the bot's play matching classic
  // corner-first optimal strategy instead of an arbitrary index pick.
  const TIE_BREAK_PRIORITY = [0, 2, 6, 8, 4, 1, 3, 5, 7];

  function pickByPriority(candidates) {
    for (const index of TIE_BREAK_PRIORITY) {
      if (candidates.includes(index)) return index;
    }
    return candidates[0];
  }

  // Early-game opening book: minimax alone leaves many first/second moves
  // tied in score (several openings all lead to an optimal result), so
  // without guidance the tie-break would pick an arbitrary index. These
  // rules make the bot follow classic optimal tic-tac-toe opening theory:
  //   - Bot moving first always opens in a corner.
  //   - Bot replying to a human's first move takes the corner if the
  //     human took center, otherwise takes the center.
  //   - Bot's second move, replying to a human move after bot opened in
  //     a corner, takes the opposite (crossing) corner if the human took
  //     center; otherwise minimax + corner tie-break decides (which
  //     already favors another corner, building toward a fork).
  function openingBookMove(b, bot, human) {
    const filled = b.filter(cell => cell !== null).length;

    if (filled === 0) {
      return CORNERS[0];
    }

    if (filled === 1 && b[CENTER] === human) {
      return CORNERS[0];
    }

    if (filled === 1 && b.includes(human) && !b.includes(bot)) {
      return CENTER;
    }

    if (filled === 2) {
      const botMoveIndex = b.findIndex(cell => cell === bot);
      if (botMoveIndex !== -1 && CORNERS.includes(botMoveIndex) && b[CENTER] === human) {
        return OPPOSITE_CORNER[botMoveIndex];
      }
    }

    return null;
  }

  // Returns the best move index for `bot` to play on board `b`.
  function findBestMove(b, bot, human) {
    const bookMove = openingBookMove(b, bot, human);
    if (bookMove !== null && b[bookMove] === null) {
      return bookMove;
    }

    let bestScore = -Infinity;
    let candidates = [];

    for (let i = 0; i < 9; i++) {
      if (b[i] === null) {
        b[i] = bot;
        const score = minimax(b, 0, false, -Infinity, Infinity, bot, human);
        b[i] = null;
        if (score > bestScore) {
          bestScore = score;
          candidates = [i];
        } else if (score === bestScore) {
          candidates.push(i);
        }
      }
    }

    return pickByPriority(candidates);
  }

  return { WIN_LINES, checkResult, findBestMove, minimax };
});
