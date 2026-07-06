const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const gameMode = document.getElementById("gameMode");

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach(cell=>{
    cell.addEventListener("click",handleClick);
});

resetBtn.addEventListener("click",resetGame);
gameMode.addEventListener("change",resetGame);

function handleClick(){

    const index=this.dataset.index;

    if(board[index]!=="" || !gameActive)
        return;

    board[index]=currentPlayer;
    this.textContent=currentPlayer;

    if(checkWinner(currentPlayer)){
        statusText.textContent=currentPlayer+" Wins!";
        gameActive=false;
        return;
    }

    if(board.every(cell=>cell!="")){
        statusText.textContent="It's a Draw!";
        gameActive=false;
        return;
    }

    if(gameMode.value==="player"){

        currentPlayer=currentPlayer==="X" ? "O" : "X";
        statusText.textContent="Player "+currentPlayer+"'s Turn";

    }
    else{

        currentPlayer="O";
        statusText.textContent="Computer's Turn";

        setTimeout(computerMove,500);

    }

}

function computerMove(){

    if(!gameActive) return;

    let empty=[];

    board.forEach((value,index)=>{
        if(value==="")
            empty.push(index);
    });

    let random=empty[Math.floor(Math.random()*empty.length)];

    board[random]="O";
    cells[random].textContent="O";

    if(checkWinner("O")){
        statusText.textContent="Computer Wins!";
        gameActive=false;
        return;
    }

    if(board.every(cell=>cell!="")){
        statusText.textContent="It's a Draw!";
        gameActive=false;
        return;
    }

    currentPlayer="X";
    statusText.textContent="Player X's Turn";

}

function checkWinner(player){

    for(let pattern of winPatterns){

        let a=pattern[0];
        let b=pattern[1];
        let c=pattern[2];

        if(board[a]===player &&
           board[b]===player &&
           board[c]===player){

            cells[a].classList.add("win");
            cells[b].classList.add("win");
            cells[c].classList.add("win");

            return true;
        }
    }

    return false;
}

function resetGame(){

    board=["","","","","","","","",""];

    currentPlayer="X";

    gameActive=true;

    cells.forEach(cell=>{
        cell.textContent="";
        cell.classList.remove("win");
    });

    statusText.textContent="Player X's Turn";

}
