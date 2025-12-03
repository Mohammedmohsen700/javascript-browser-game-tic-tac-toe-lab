
/*-------------------------------- Constants --------------------------------*/
const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8],        
  [0,3,6], [1,4,7], [2,5,8],        
  [0,4,8], [2,4,6]                  
];

/*---------------------------- Variables (state) ----------------------------*/
let board = ["", "", "", "", "", "", "", "", ""];
let turn = "X";
let winner = null;

/*------------------------ Cached Element References ------------------------*/
const squares = document.querySelectorAll(".sqr");
const message = document.getElementById("message");
const resetBtn = document.getElementById("reset");

/*-------------------------------- Functions --------------------------------*/
function handleClick(event) {

  
  const index = event.target.id;

  
  if (board[index] !== "" || winner !== null) {
    return;
  }


  board[index] = turn;

  
  event.target.textContent = turn;

  
  checkWinner();

  
  if (winner === null) {
    if (turn === "X") {
      turn = "O";
    } else {
      turn = "X";
    }
    message.textContent = "It's " + turn + "'s turn";
  }
}

function checkWinner() {

 
  for (let i = 0; i < winningCombos.length; i++) {

    const combo = winningCombos[i];

    const a = combo[0];
    const b = combo[1];
    const c = combo[2];

   
    if (board[a] !== "" &&
        board[a] === board[b] &&
        board[b] === board[c]) {

      winner = board[a];   // X or O
      message.textContent = winner + " WINS!";
      return;
    }
  }


  if (!board.includes("")) {
    winner = "T";
    message.textContent = "TIE!";
  }
}

function resetGame() {

 
  board = ["", "", "", "", "", "", "", "", ""];

 
  turn = "X";
  winner = null;

  
  for (let i = 0; i < squares.length; i++) {
    squares[i].textContent = "";
  }


  message.textContent = "It's X's turn";
}

/*----------------------------- Event Listeners -----------------------------*/
for (let i = 0; i < squares.length; i++) {
  squares[i].addEventListener("click", handleClick);
}

resetBtn.addEventListener("click", resetGame);