const boardElement = document.getElementById("board");
const historyElement = document.getElementById("history");
const statusElement = document.getElementById("status");

// Plateau initial
let board = [
  ["r","n","b","q","k","b","n","r"],
  ["p","p","p","p","p","p","p","p"],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["P","P","P","P","P","P","P","P"],
  ["R","N","B","Q","K","B","N","R"],
];

let turn = "white";
let history = [];
let players = {white: "Joueur 1", black: "Joueur 2"};

function renderBoard() {
  boardElement.innerHTML = "";
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const square = document.createElement("div");
      square.classList.add("square", (row + col) % 2 === 0 ? "light" : "dark");
      square.dataset.row = row;
      square.dataset.col = col;
      square.textContent = board[row][col];
      boardElement.appendChild(square);
    }
  }
}

function renderHistory() {
  historyElement.innerHTML = history.map((h,i)=>`${i+1}. ${h}`).join("<br>");
}

function newGame() {
  board = [
    ["r","n","b","q","k","b","n","r"],
    ["p","p","p","p","p","p","p","p"],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["P","P","P","P","P","P","P","P"],
    ["R","N","B","Q","K","B","N","R"],
  ];
  history = [];
  renderBoard();
  renderHistory();
  statusElement.textContent = "";
}

// Gestion formulaire joueurs et affichage plateau
document.getElementById("player-form").addEventListener("submit", (e)=>{
  e.preventDefault();
  const p1 = document.getElementById("player1").value || "Joueur 1";
  const p2 = document.getElementById("player2").value || "Joueur 2";
  players.white = p1;
  players.black = p2;

  document.getElementById("start-screen").style.display = "none";
  document.getElementById("board").style.display = "grid";
  document.getElementById("history").style.display = "block";
  document.getElementById("status").style.display = "block";
  document.querySelector(".controls").style.display = "flex";

  renderBoard();
});
