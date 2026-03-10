const Player = (name, marker) => ({ name, marker });

const Gameboard = (() => {
    let theGameboard = Array(9).fill('');

    const markerSpot = (spot, marker) => {
        if (theGameboard[spot] !== '') return false;
        theGameboard[spot] = marker;
        return true;
    };

    const reset = () => { theGameboard = Array(9).fill(''); };

    return {
        get theGameboard() { return theGameboard; },
        markerSpot,
        reset
    };
})();

const gameController = {
    player1: Player("Player 1", "X"),
    player2: Player("Player 2", "O"),
    turnCount: 0,
    gameOver: false,
    turn: function(spot) {
        if (this.gameOver) return;
        if (Gameboard.theGameboard[spot] !== '') return;

        const currentPlayer = this.turnCount % 2 === 0 ? this.player1 : this.player2;

        Gameboard.markerSpot(spot, currentPlayer.marker);
        displayController.render();

        const winner = this.checkWin(currentPlayer.marker);
        if (winner) {
            displayController.setStatus(currentPlayer.name + " wins!");
            this.gameOver = true;
            return;
        }

        this.turnCount++;

        if (this.turnCount === 9) {
            displayController.setStatus("It's a tie!");
            this.gameOver = true;
            return;
        }

        const next = this.turnCount % 2 === 0 ? this.player1 : this.player2;
        displayController.setStatus(next.name + "'s Turn (" + next.marker + ")");
    },
    winningArrays: [[0,1,2], [3,4,5], [6,7,8],
                    [0,3,6], [1,4,7], [2,5,8],
                    [0,4,8], [2,4,6]],
    checkWin: function(marker) {
        for (let i = 0; i < this.winningArrays.length; i++) {
            let win = true;
            for (let j = 0; j < this.winningArrays[i].length; j++) {
                if (Gameboard.theGameboard[this.winningArrays[i][j]] !== marker) {
                    win = false;
                }
            }
            if (win) return true;
        }
        return false;
    },
    reset: function() {
        this.turnCount = 0;
        this.gameOver = false;
        Gameboard.reset();
        displayController.setStatus(this.player1.name + "'s Turn (" + this.player1.marker + ")");
        displayController.render();
    }
};

const displayController = (() => {
    const cells = document.querySelectorAll('.cell');
    const statusEl = document.getElementById('status');
    const resetBtn = document.getElementById('reset-btn');

    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            gameController.turn(parseInt(cell.dataset.index));
        });
    });

    resetBtn.addEventListener('click', () => {
        gameController.reset();
    });

    const render = () => {
        const board = Gameboard.theGameboard;
        cells.forEach((cell, i) => {
            cell.textContent = board[i];
            cell.className = 'cell';
            if (board[i] === 'X') cell.classList.add('x');
            if (board[i] === 'O') cell.classList.add('o');
        });
    };

    const setStatus = (msg) => { statusEl.textContent = msg; };

    return { render, setStatus };
})();
