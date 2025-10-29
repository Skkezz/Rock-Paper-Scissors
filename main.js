const buttons = document.querySelectorAll("button");

const resultScoreEl = document.getElementById("resultScore");

const yourScoreEl = document.getElementById("yourScore");
const compScoreEl = document.getElementById("compScore");
const compPlayedEl = document.getElementById("compPlay");

let compScore = 0;
let yourScore = 0;

buttons.forEach((button) => {
  button.addEventListener("click", function () {
    const plays = ["rock", "paper", "scissors"];
    let radnomNumber = Math.floor(Math.random() * plays.length);

    const computerPlay = plays[radnomNumber];

    const yourPlay = button.id;

    if (yourPlay === computerPlay) {
      resultScoreEl.textContent = `It's a tie, you and computer played ${yourPlay}.`;
      resultScoreEl.classList.remove("youWin");
      resultScoreEl.classList.remove("compWin");
      compPlayedEl.textContent = `Computer played: ${computerPlay}`;
    } else if (
      (yourPlay === "rock" && computerPlay === "paper") ||
      (yourPlay === "paper" && computerPlay === "scissors") ||
      (yourPlay === "scissors" && computerPlay === "rock")
    ) {
      compScore++;
      compScoreEl.textContent = compScore;
      resultScoreEl.classList.remove("youWin");
      resultScoreEl.classList.add("compWin");
      resultScoreEl.textContent = `You lost! ${computerPlay} beats ${yourPlay}.`;
      compPlayedEl.textContent = `Computer played: ${computerPlay}`;
    } else {
      yourScore++;
      yourScoreEl.textContent = yourScore;
      resultScoreEl.classList.remove("compWin");
      resultScoreEl.classList.add("youWin");
      resultScoreEl.textContent = `You won! ${yourPlay} beats ${computerPlay}.`;
      compPlayedEl.textContent = `Computer played: ${computerPlay}`;
    }
  });
});
