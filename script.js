let boxes = document.querySelectorAll(".box");
let resetBtns = document.querySelectorAll(".reset-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg")

// Player turn
let turnO = true;
let count = 0;

// Winning Patterns
const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        count++;

        let isWinner = checkWinner();

        if (count === 9 && !isWinner) {
            gameDraw();
        };
    });
});


// Check Winner Function

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                showWinner(pos1val);
                return true;
            };
        };
    };
};

// Show Winner function
const showWinner = (winner) => {
    disableBoxes();

    setTimeout(() => {
        msg.innerText = `Congratulations, Winner is ${winner}.`;
    msgContainer.classList.remove("hide");
    }, 1500);
};

// Disable boxes function
const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    };
};

// Enable boxes function 
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    };
};

// Game draw function
const gameDraw = () => {
    disableBoxes();
    setTimeout(() => {
        msg.innerText = `Game was a draw.`;
        msgContainer.classList.remove("hide");
    }, 1500);
};

// Reset game function
const resetGame = () => {
    turn0 = true;
    count = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
};

resetBtns.forEach((btn) => {
    btn.addEventListener("click", resetGame);
});