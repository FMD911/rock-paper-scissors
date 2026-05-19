let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

function getHumanChoice() {
  const choice = prompt("Rock, Paper, or Scissors?");
  return choice.toLowerCase();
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

function game() {
  for (let i = 0; i < 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    console.log(`Round ${i + 1}`);
    console.log(playRound(humanSelection, computerSelection));
  }

  console.log("Final Score:");
  console.log("Human:", humanScore);
  console.log("Computer:", computerScore);
}

function game() {
  humanScore = 0;
  computerScore = 0;

  for (let i = 0; i < 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    console.log("Round " + (i + 1));
    console.log("You:", humanSelection, "Computer:", computerSelection);
    console.log(playRound(humanSelection, computerSelection));
  }

  console.log("Final Score:");
  console.log("Human:", humanScore);
  console.log("Computer:", computerScore);
}