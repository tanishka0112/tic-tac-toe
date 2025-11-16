const board = document.getElementById('board');
const status = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const themeBtn = document.getElementById('themeBtn');
const body = document.body;

let cells, currentPlayer, gameActive, boardState;

function initializeGame() {
    board.innerHTML = '';
    boardState = Array(9).fill('');
    currentPlayer = 'X';
    gameActive = true;
    status.textContent = `Current Turn: ${currentPlayer}`;
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.addEventListener('click', () => handleCellClick(i));
        board.appendChild(cell);
    }
    cells = document.querySelectorAll('.cell');
}

function handleCellClick(index) {
    if (!gameActive || boardState[index]) return;
    boardState[index] = currentPlayer;
    cells[index].textContent = currentPlayer;
    cells[index].classList.add('move'); // trigger move animation
    setTimeout(() => cells[index].classList.remove('move'), 400);

    const winPattern = checkWinner();
    if (winPattern) {
        status.textContent = `${currentPlayer} Wins! 🎉`;
        gameActive = false;
        winPattern.forEach(i => {
            cells[i].classList.add('winner'); // trigger winner animation
        });
    } else if (!boardState.includes('')) {
        status.textContent = "It's a Draw!";
        gameActive = false;
        cells.forEach(cell => cell.classList.add('move')); // animate all for draw
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        status.textContent = `Current Turn: ${currentPlayer}`;
    }
}

function checkWinner() {
    const winPatterns = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    for (const pattern of winPatterns) {
        const [a,b,c] = pattern;
        if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
            return pattern;
        }
    }
    return null;
}

resetBtn.addEventListener('click', () => {
    initializeGame();
    status.textContent = '';
});

themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    themeBtn.textContent = body.classList.contains('dark') ? '☀️' : '🌙';
});

initializeGame();
