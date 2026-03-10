const Gameboard = {
    theGameboard: ["", "", "", "", "", "", "", "", ""],
    markerSpot: function(spot, marker) {
        this.theGameboard[spot] = marker
    }
}
const Player = function(name, marker) {
    return {name: name, marker: marker};
}

const gameController = {
    player1: Player("Player 1", "X"),
    player2: Player("Player 2", "O"),
    turnCount: 0,
    turn: function(spot) {
        this.turnCount++;
        if (this.turnCount % 2 === 0) {
            Gameboard.markerSpot(spot, this.player1.marker);
        }
        else {
            Gameboard.markerSpot(spot, this.player2.marker);
        }
    }
}

const winningArrays = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];