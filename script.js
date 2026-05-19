let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    return "It's a draw!";
  }

  if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    return "You win!";
  }

  computerScore++;
  return "You lose!";
}

// DOM elements
const result = document.querySelector("#result");
const score = document.querySelector("#score");

// update score display
function updateScore() {
  score.textContent = `Human: ${humanScore} | Computer: ${computerScore}`;
}

// button events
document.querySelector("#rock").addEventListener("click", () => {
  const computerChoice = getComputerChoice();
  const outcome = playRound("rock", computerChoice);

  result.textContent = `You chose rock. Computer chose ${computerChoice}. ${outcome}`;
  updateScore();
});

document.querySelector("#paper").addEventListener("click", () => {
  const computerChoice = getComputerChoice();
  const outcome = playRound("paper", computerChoice);

  result.textContent = `You chose paper. Computer chose ${computerChoice}. ${outcome}`;
  updateScore();
});

document.querySelector("#scissors").addEventListener("click", () => {
  const computerChoice = getComputerChoice();
  const outcome = playRound("scissors", computerChoice);

  result.textContent = `You chose scissors. Computer chose ${computerChoice}. ${outcome}`;
  updateScore();
});