const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");
const msgContainer = document.querySelector(".msg-container");
const newGameBtn = document.querySelector("#new-btn");
const msg = document.querySelector("#msg");
const modeToggle = document.querySelector("#mode-toggle");

let turnO = true;
let count = 0;

const winningPattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function resetGame() {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
}

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      box.style.color = "#ff5722";
      turnO = false;
    } else {
      box.innerText = "X";
      box.style.color = "#03a9f4";
      turnO = true;
    }
    box.disabled = true;
    count++;
    let isWinner = checkWinner();

    if (!isWinner && count === 9) drawGame();
  });
});

function disableBoxes() {
  boxes.forEach((box) => (box.disabled = true));
}

function enableBoxes() {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
    box.style.backgroundColor = "var(--box-color)";
  });
}

function showWinner(winner) {
  msg.innerText = `🎉 Congratulations! ${winner} Wins!`;
  msgContainer.classList.remove("hide");
  disableBoxes();
}

function drawGame() {
  msg.innerText = "🤝 It's a Draw!";
  msgContainer.classList.remove("hide");
  disableBoxes();
}

function checkWinner() {
  for (let pattern of winningPattern) {
    let [a, b, c] = pattern;
    let val1 = boxes[a].innerText;
    let val2 = boxes[b].innerText;
    let val3 = boxes[c].innerText;

    if (val1 && val1 === val2 && val2 === val3) {
      boxes[a].style.backgroundColor = "rgba(76, 175, 80, 0.5)";
      boxes[b].style.backgroundColor = "rgba(76, 175, 80, 0.5)";
      boxes[c].style.backgroundColor = "rgba(76, 175, 80, 0.5)";
      showWinner(val1);
      return true;
    }
  }
  return false;
}

// Theme Toggle
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  modeToggle.innerText = document.body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
