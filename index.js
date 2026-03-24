const gameBoard = document.getElementById("gameBoard");
const movesDisplay = document.getElementById("moves");
const restartBtn = document.getElementById("restartBtn");
const symbols = ['🍎', '🍎', '🍌', '🍌', '🍇', '🍇', '🍓', '🍓'];

let moves = 3;
let matchedPairs = 0;
let totalPairs = 4;
let hasFlippedCard = false;
let blockBoard = false;
let firstCard, secondCard;

function shuffle(array){
    return array.sort(() => Math.random() - 0.5);
}

function createBoard(){
    gameBoard.innerHTML = '';
    moves = 3;
    movesDisplay.textContent = moves;
    const shuffledSymbols = shuffle(symbols);
    shuffledSymbols.forEach(symbol => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.symbol = symbol;
        card.innerHTML = `
            <div class="card-inner">
                <div class="card-back">?</div>
                <div class="card-front">${symbol}</div>
            </div>`;
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

function flipCard(){
    if(blockBoard) return;
    if(this === firstCard) return;

    this.classList.add('card-flipped');
    if(!hasFlippedCard){
        hasFlippedCard = true;
        firstCard = this;
        return;
    }
    secondCard = this;
    movesDisplay.textContent = moves;
    checkForMatch();
}

function checkForMatch(){
    let isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;
    if(isMatch){
        disableCards();
        matchedPairs++;
        if(matchedPairs === totalPairs){
            winGame();
        }
    }else{
        moves--;
        movesDisplay.textContent = moves;
        if(moves <= 0){
            gameOver();
        }else{
            unflipCards();
        }
    }
}

function winGame(){
    gameBoard.classList.add('victory');
    setTimeout(() => alert("Победа!"), 500);
}

function gameOver(){
    blockBoard = true;
    setTimeout(() => {
        alert("Ты проиграл(((");
        restartGame();
    }, 500);
}

function disableCards(){
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    resetBoard();
}

function unflipCards(){
    blockBoard = true;
    setTimeout(() => {
        firstCard.classList.remove("card-flipped");
        secondCard.classList.remove("card-flipped");
        resetBoard();
    }, 1000); 
}

function resetBoard(){
    [hasFlippedCard, blockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

function restartGame(){
    moves = 3;
    matchedPairs = 0;
    blockBoard = false;
    movesDisplay.textContent = moves;
    gameBoard.classList.remove("victory");
    resetBoard();
    createBoard();
}

createBoard();