var numbers = [];
const cellsPerLevel = [3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8];
const hiddenCellsPerLevel = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

const levelText = document.querySelector("#levelText");
const livesText = document.querySelector("#livesText");

var params = new URLSearchParams(window.location.search);
var difficulty = params.get("difficulty");

var level = 0;
var hiddenCells = 3;
let totalCells = cellsPerLevel[level]**2;
var maxTries = 3;
var wrongCells = 0;
var rightCells = 0;




function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// game starting logic
function initGame() {
    const gameBoard = document.getElementById('gameBoard');
    switch (difficulty) {
        case "easy":
            level = 0;
            break;
        case "medium": 
            level = 4;
            break;
        case "hard":
            level = 8;
            break;
    } 

    levelText.innerHTML = `Level: ${level + 1}`;
    gameBoard.style.width = `${cellsPerLevel[level]*100}px`;
    gameBoard.style.height = `${cellsPerLevel[level]*100}px`;
    gameBoard.style.gridTemplateColumns = `repeat(${cellsPerLevel[level]}, 1fr)`;
    gameBoard.style.gridTemplateRows = `repeat(${cellsPerLevel[level]}, 1fr)`;
    console.log("totalCells:", totalCells);
    totalCells = cellsPerLevel[level]**2;
    hiddenCells = hiddenCellsPerLevel[level];
    console.log("amount of hidden cells:", hiddenCells);




    for (let i = 0; i < totalCells; i++) { 
        numbers.push(i);
    }
    shuffleArray(numbers);

    for (let i = 0; i < cellsPerLevel[level]**2; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.id = numbers[i];
        gameBoard.appendChild(cell);

        if (Number(cell.id) < hiddenCells) {
            cell.classList.add("hidden-cell");
            gameBoard.style.pointerEvents = "none";
            setTimeout(()=> {
                cell.classList.remove("hidden-cell");
                gameBoard.style.pointerEvents = "auto";
                timer(sec);
            }, 2000)
        }
    }
    clickingCell();
}

addEventListener('DOMContentLoaded', initGame);

// going into next level
const nextLevel = () => {
    const gameBoard = document.getElementById('gameBoard');
    gameBoard.innerHTML = "";
    wrongCells = 0;
    rightCells = 0;
    level++;
    levelText.innerHTML = `Level: ${level + 1}`;
    livesText.innerHTML = `Lives: ` + '🖤'.repeat(maxTries - wrongCells);
    

    
    numbers = []
    hiddenCells = hiddenCellsPerLevel[level];

    gameBoard.style.width = `${cellsPerLevel[level] * 100}px`;
    gameBoard.style.height = `${cellsPerLevel[level] * 100}px`;
    gameBoard.style.gridTemplateColumns = `repeat(${cellsPerLevel[level]}, 1fr)`;
    gameBoard.style.gridTemplateRows = `repeat(${cellsPerLevel[level]}, 1fr)`;

    totalCells = cellsPerLevel[level]**2;

    for (let i = 0; i < totalCells; i++) {
        numbers.push(i);
    }
    shuffleArray(numbers);

    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.id = numbers[i];
        gameBoard.appendChild(cell);

        if (Number(cell.id) < hiddenCells) {
            gameBoard.style.pointerEvents = "none";
            cell.classList.add("hidden-cell");
            setTimeout(()=> {
                cell.classList.remove("hidden-cell");
                gameBoard.style.pointerEvents = "auto";
            }, 1500)
        }
    }
    if (level >= 12) {
        alert("Congratulations! You've completed all levels!");
        gameBoard.style.pointerEvents = "none";
        return;
    }
    clickingCell();
}

// cell clicking logic
function clickingCell() {
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            if (Number(cell.id) < hiddenCells) {
                cell.classList.add("correctCell")
                rightCells++;
                console.log(rightCells, hiddenCells)
                if (wrongCells <= 3 && rightCells == hiddenCells) {
                    console.log("going to next level")
                    setTimeout(nextLevel, 1000);
                }
            } else {
                cell.classList.add("wrongCell")
                wrongCells++;
                livesText.innerHTML = `Lives: ` + '🖤'.repeat(maxTries - wrongCells);
                console.log("amount of wrong cells clicked:", wrongCells);
                if (wrongCells >= maxTries) {
                    gameBoard.style.pointerEvents = "none";
                    setTimeout(() => {
                        window.location.href = "./index.html";
                    }, 500);
                }
            }

        });
    });
}