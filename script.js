let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice){

let choices = ["Rock","Paper","Scissors"];
let computerChoice = choices[Math.floor(Math.random()*3)];

let result = "";

if(playerChoice === computerChoice){
result = "It's a tie!";
}

else if(
(playerChoice === "Rock" && computerChoice === "Scissors") ||
(playerChoice === "Paper" && computerChoice === "Rock") ||
(playerChoice === "Scissors" && computerChoice === "Paper")
){
result = "You win!";
playerScore++;
}

else{
result = "Computer wins!";
computerScore++;
}

document.getElementById("result").innerHTML =
"You chose: " + playerChoice +
"<br>Computer chose: " + computerChoice +
"<br>" + result;

document.getElementById("playerScore").textContent = playerScore;
document.getElementById("computerScore").textContent = computerScore;

}