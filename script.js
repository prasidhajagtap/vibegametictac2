let playerName = "";
let bestTime = localStorage.getItem("bestTime") || null;
let timerInterval;
let startTime;

const triviaList = [
    "Aditya Birla Group operates in 36 countries.",
    "It is a Fortune 500 company.",
    "Founded in 1857 by Seth Shiv Narayan Birla."
];

const motivationalMessages = [
    "Every champion was once a contender who refused to give up!",
    "You never lose — you either win or you learn.",
    "Defeat is simply the addition of time to a victory.",
    "The harder the battle, the sweeter the victory.",
    "Fall seven times, stand up eight."
];

document.getElementById("start-game").addEventListener("click", () => {
    const nameInput = document.getElementById("player-name").value.trim();
    if (!nameInput) return alert("Please enter your name.");
    playerName = nameInput;
    startGame();
});

document.getElementById("play-again").addEventListener("click", () => {
    document.getElementById("result-screen").classList.add("hidden");
    startGame();
});

function startGame() {
    document.getElementById("home-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");
    generateBoard();
    startTimer();
}

function generateBoard() {
    const board = document.getElementById("board");
    board.innerHTML = "";
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.addEventListener("click", () => handleMove(cell, "X"));
        board.appendChild(cell);
    }
}

function handleMove(cell, symbol) {
    if (cell.textContent !== "") return;
    cell.textContent = symbol;
    if (checkWin(symbol)) return endGame(true);
    aiMove();
}

function aiMove() {
    const emptyCells = [...document.querySelectorAll(".cell")].filter(c => c.textContent === "");
    if (emptyCells.length === 0) return endGame(false);
    const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    randomCell.textContent = "O";
    if (checkWin("O")) return endGame(false);
}

function checkWin(symbol) {
    const cells = document.querySelectorAll(".cell");
    const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    return wins.some(comb => comb.every(i => cells[i].textContent === symbol));
}

function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        document.getElementById("timer").textContent = formatTime(elapsed);
    }, 10);
}

function stopTimer() {
    clearInterval(timerInterval);
    return Date.now() - startTime;
}

function formatTime(ms) {
    let minutes = Math.floor(ms / 60000);
    let seconds = Math.floor((ms % 60000) / 1000);
    let milliseconds = ms % 1000;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${String(milliseconds).padStart(3, "0")}`;
}

function endGame(playerWon) {
    let timeTaken = stopTimer();
    document.getElementById("game-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");
    navigator.vibrate(200);
    if (playerWon) {
        document.getElementById("result-message").innerText = `🎉 Congrats ${playerName}, you won!`;
        document.getElementById("trivia").innerText = triviaList[Math.floor(Math.random() * triviaList.length)];
        if (!bestTime || timeTaken < bestTime) {
            bestTime = timeTaken;
            localStorage.setItem("bestTime", bestTime);
        }
        document.getElementById("best-time").innerText = `Your best time: ${formatTime(bestTime)}`;
    } else {
        document.getElementById("result-message").innerText = `😅 You lost this time, ${playerName}. Try again!`;
        document.getElementById("trivia").innerText = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
        document.getElementById("best-time").innerText = "";
    }
}
