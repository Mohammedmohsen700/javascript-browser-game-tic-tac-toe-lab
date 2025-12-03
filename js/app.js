// /*-------------------------------- Constants --------------------------------*/
// const winning = [
//   [0,1,2], [3,4,5], [6,7,8], 
//   [0,3,6], [1,4,7], [2,5,8],
//   [0,4,8], [2,4,6]           
// ];



// /*---------------------------- Variables (state) ----------------------------*/

// let board = ["", "", "", "", "", "", "", "", ""];
// let turn = "X"
// let winner = null;

// /*------------------------ Cached Element References ------------------------*/
// const squares = document.querySelectorAll('.sqr');
// console.log(squares);

// const message = document.querySelector('#message');
// console.log(message);

// const resetBtn = document.getElementById("reset");


// /*-------------------------------- Functions --------------------------------*/
// function handleClick (event) {
//     const index = event.target.id;
//     if (board[index] !== "" || winner )
//     return;

// board[index] = turn;
// event.target.textContent = turn;
//  checkWinner();
//  if (!winner) {
//     if (turn === "X"){
//         turn = "O";
//     } else {
//         turn = "X"
//     }
//     }
//     message.textContent = `It's ${turn}'s turn`;
//  }

// function checkWinner (){
//     for (let combo of winning) {
//         if(
//             board[combo[0]] !== '' &&
//             board[combo[0]] === board [combo[1]] &&
//             board[combo[1]] === board [combo[2]]
//         ) {
//             winner = board [combo[0]];
//             message.textContent = ` ${winner} Wins! `; return;
//         }
//     if (!board.includes('')) {
//     winner = 'T';
//     message.textContent= `TIE!`;
// }
//     }
// }




// function resetGame() {
//   board = ["", "", "", "", "", "", "", "", ""];
//   turn = "X";
//   winner = null;
  
// squares.forEach(function(square){
//     square.addEventListener("click",handleClick);
// })  
//   message.textContent = "Its" + turn + "turn"; 
// }




// /*----------------------------- Event Listeners -----------------------------*/

// squares.forEach(function(square){
//     square.addEventListener('click',handleClick);
// });

// resetBtn.addEventListener("click", resetGame);
/*-------------------------------- Constants --------------------------------*/
const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8],        // rows
  [0,3,6], [1,4,7], [2,5,8],        // columns
  [0,4,8], [2,4,6]                  // diagonals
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

  // Convert the square id to an index (0–8)
  const index = event.target.id;

  // If the square already has X/O OR the game already has a winner → stop
  if (board[index] !== "" || winner !== null) {
    return;
  }

  // Update the board array
  board[index] = turn;

  // Update the screen
  event.target.textContent = turn;

  // Check for winner
  checkWinner();

  // If there is no winner yet, switch turns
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

  // Loop through each winning combination
  for (let i = 0; i < winningCombos.length; i++) {

    const combo = winningCombos[i];

    const a = combo[0];
    const b = combo[1];
    const c = combo[2];

    // Make sure square "a" is not empty AND all 3 match
    if (board[a] !== "" &&
        board[a] === board[b] &&
        board[b] === board[c]) {

      winner = board[a];   // X or O
      message.textContent = winner + " WINS!";
      return;
    }
  }

  // If no empty squares remain → tie
  if (!board.includes("")) {
    winner = "T";
    message.textContent = "TIE!";
  }
}

function resetGame() {

  // Reset the game board array
  board = ["", "", "", "", "", "", "", "", ""];

  // Reset turn and winner
  turn = "X";
  winner = null;

  // Clear the displayed squares
  for (let i = 0; i < squares.length; i++) {
    squares[i].textContent = "";
  }

  // Reset message
  message.textContent = "It's X's turn";
}

/*----------------------------- Event Listeners -----------------------------*/
for (let i = 0; i < squares.length; i++) {
  squares[i].addEventListener("click", handleClick);
}

resetBtn.addEventListener("click", resetGame);