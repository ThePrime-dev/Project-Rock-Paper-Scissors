let humanScore = 0
let computerScore = 0

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();
    if (humanChoice === "paper" && computerChoice === "rock") {
        console.log("Human wins")
        humanScore += 1;
    }
    else if (humanChoice === "scissors" && computerChoice === "paper") {
        console.log("Human wins")
        humanScore += 1;
    }
    else if (humanChoice === "rock" && computerChoice === "scissors") {
        console.log("Human wins")
        humanScore += 1;
    }
    else if (humanChoice === "paper" && computerChoice === "scissors") {
        console.log("Computer wins")
        computerScore += 1;
    }
    else if (humanChoice === "rock" && computerChoice === "paper") {
        console.log("Computer wins")
        computerScore += 1;
    }
    else if (humanChoice === "scissors" && computerChoice === "rock") {
        console.log("Computer wins")
        computerScore += 1;
    }
    else console.log("Its a draw.");

}

function getComputerChoice() {
    const num = Math.floor(Math.random() * 3)
    if (num === 0) return "Rock"
    else if (num === 1) return "Paper"
    else return "Scissors"
}

function getHumanChoice() {
    const choice = prompt("Choose one - Rock/Paper/Scissors")
    return choice;
}



function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }
    console.log("Computer Score: " + computerScore);
    console.log("Human Score: " + humanScore);
    if(humanScore>computerScore) console.log("Human wins the game. Game over");
    else console.log("You lost and computer won. Game Over!!");
}

playGame();



