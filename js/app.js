/*-------------------------------- Constants --------------------------------*/
const winning = [
  [0,1,2], [3,4,5], [6,7,8], 
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]           
];



/*---------------------------- Variables (state) ----------------------------*/

let board = ["", "", "", "", "", "", "", "", ""];
let turn = "X"
let winner = null;

/*------------------------ Cached Element References ------------------------*/
const squares = document.querySelectorAll('.sqr');
console.log(squares);

const message = document.querySelector('#message');
console.log(message);

const resetBtn = document.getElementById("reset");


/*-------------------------------- Functions --------------------------------*/
function handleClick (event) {
    const index = event.target.id;
    if (board[index] !== "" || winner )
    return;

board[index] = turn;
event.target.textContent = turn;
turn = turn === "X" ? "O" : "X";
}


function checkWinner (){
    for (let combo of winning) {
        if(
            board[combo[0]] !== '' &&
            board[combo[0]] === board [combo[1]] &&
            board[combo[1]] === board [comb[2]]
        ) {
            winner = board [combo[0]];
            message.textContent = ` ${winner} YOU WIN ! `;
        }
    return
    }
}


if (!board.includes('')) {
    winner = 'T';
    message.textContent= `TIE!`;
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  turn = "X";
  winner = null;
  
  squares.forEach(square => square.textContent = "");
  
  message.textContent = `It's ${turn}'s turn`;
}




/*----------------------------- Event Listeners -----------------------------*/

squares.forEach(function(square){
    square.addEventListener('click',handleClick);
});

resetBtn.addEventListener("click", resetGame);
