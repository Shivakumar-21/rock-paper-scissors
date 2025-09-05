function getComputerChoice(){
    let n = Math.random();
    if(n <= 0.33){
        return "rock";
    }
    else if(n>0.33 && n<=0.66){
        return "paper";
    }
    else{
        return "scissors";
    }
}

function getHumanChoice(){
    let choice = prompt("enter your choice");
    return choice;
}

function playGame(){
    let humanScore = 0;
    let computerScore = 0;
    function playRound(humanChoice, computerChoice){
        humanChoice = humanChoice.toLowerCase();
        if(humanChoice==="rock" && computerChoice==="paper"){
            computerScore++;
            console.log("You lose! paper beats rock");
        }
        else if(humanChoice==="rock" && computerChoice==="scissors"){
            humanScore++;
            console.log("You win! rock beats scissors");
        }
        else if(humanChoice==="rock" && computerChoice==="rock"){
            console.log("It's a draw!");
        }
        else if(humanChoice==="paper" && computerChoice==="scissors"){
            computerScore++;
            console.log("You lose! scissors beat paper");
        }
        else if(humanChoice==="paper" && computerChoice==="rock"){
            humanScore++;
            console.log("You win! paper beats rock");
        }
        else if(humanChoice==="paper" && computerChoice==="paper"){
            console.log("It's a draw!");
        }
        else if(humanChoice==="scissors" && computerChoice==="paper"){
            humanScore++;
            console.log("You win! scissors beat paper");
        }
        else if(humanChoice==="scissors" && computerChoice==="rock"){
            computerScore++;
            console.log("You lose! rock beats scissors");
        }
        else if(humanChoice==="scissors" && computerChoice==="scissors"){
            console.log("It's a draw!");
        }
    }
    //1
    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    //2
    humanSelection = getComputerChoice();
    computerSelection = getHumanChoice();
    playRound(humanSelection, computerSelection);
    //3
    computerSelection = getComputerChoice();
    humanSelection = getHumanChoice();
    playRound(humanSelection, computerSelection);
    //4
    computerSelection = getComputerChoice();
    humanSelection = getHumanChoice();
    playRound(humanSelection, computerSelection);
    //5
    computerSelection = getComputerChoice();
    humanSelection = getHumanChoice();
    playRound(humanSelection, computerSelection);

    if(humanScore>computerScore){
        console.log("You won the game!");
        
    }
    else if(humanScore<computerScore){
        console.log("You lost the game!");
        
    }
    else{
        console.log("It's a draw");
    }
}
playGame();



