let selected = null;

// Convertit les indices en notation d'échecs (0,0 -> a8)
function indexToChessNotation(row, col) {
  const files = ["a","b","c","d","e","f","g","h"];
  return files[col] + (8 - row);
}

boardElement.addEventListener("click", (e) => {
  const square = e.target.closest(".square");
  if (!square) return;

  const row = parseInt(square.dataset.row);
  const col = parseInt(square.dataset.col);

  if (!selected) {
    // Sélection de la pièce
    if (!board[row][col]) return; // ignore si case vide
    selected = { row, col };
    square.style.outline = "2px solid cyan";
  } else {
    const prevSquare = document.querySelector(`.square[data-row='${selected.row}'][data-col='${selected.col}']`);
    if(prevSquare) prevSquare.style.outline = "";

    // Vérifie si capture
    const targetPiece = board[row][col];
    if (targetPiece) {
      statusElement.textContent = `${targetPiece} capturée!`;
    } else {
      statusElement.textContent = "";
    }

    // Déplacement
    board[row][col] = board[selected.row][selected.col];
    board[selected.row][selected.col] = "";

    // Historique lisible
    const moveNotation = `${board[row][col]}: ${indexToChessNotation(selected.row, selected.col)} -> ${indexToChessNotation(row, col)}`;
    history.push(moveNotation);

    selected = null;

    renderBoard();
    renderHistory();
  }
});

document.getElementById("new-game").addEventListener("click", () => {
  newGame();
  selected = null;
});
