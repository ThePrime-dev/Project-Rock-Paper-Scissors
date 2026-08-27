let humanScore = 0;
let computerScore = 0;

const results = document.querySelector(".results");

function playRound(humanChoice, computerChoice) {

    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore += 1;
        results.textContent = "You win! Paper beats Rock.";
    }

    else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore += 1;
        results.textContent = "You win! Scissors beats Paper.";
    }

    else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore += 1;
        results.textContent = "You win! Rock beats Scissors.";
    }

    else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore += 1;
        results.textContent = "Computer wins! Scissors beats Paper.";
    }

    else if (humanChoice === "rock" && computerChoice === "paper") {
        computerScore += 1;
        results.textContent = "Computer wins! Paper beats Rock.";
    }

    else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore += 1;
        results.textContent = "Computer wins! Rock beats Scissors.";
    }

    else {
        results.textContent = "It's a draw.";
    }

    // Display score
    results.textContent +=
        ` Player: ${humanScore} | Computer: ${computerScore}`;

    // Check if someone reached 5
    if (humanScore === 5) {
        results.textContent += " You won the game!";
    }

    else if (computerScore === 5) {
        results.textContent += " Computer won the game!";
    }
}


function getComputerChoice() {
    const num = Math.floor(Math.random() * 3);
    if (num === 0) return "Rock";
    else if (num === 1) return "Paper";
    else return "Scissors";
}


// Rock button
const r = document.querySelector(".rock");

r.addEventListener("click", () => {

    if (humanScore === 5 || computerScore === 5) return;

    playRound("rock", getComputerChoice());
});


// Paper button
const p = document.querySelector(".paper");

p.addEventListener("click", () => {

    if (humanScore === 5 || computerScore === 5) return;

    playRound("paper", getComputerChoice());
});


// Scissors button
const s = document.querySelector(".scissors");

s.addEventListener("click", () => {

    if (humanScore === 5 || computerScore === 5) return;

    playRound("scissors", getComputerChoice());
});