// document.addEventListener("DOMContentLoaded", () => {
//   const getHumanChoices = document.querySelector("#button");
//   const log = document.querySelector('#log');

//   getHumanChoices.addEventListener("click", () => {
//     let test = prompt("what is your fav sport");

//     if (test === null) {
//       log.innerText = "OK, maybe next time.";
//     } else if (test.toLowerCase() === "") {
//       log.innerText = "Don't be shy, enter your test!";
//     } else if (test.toLowerCase() === "scorpio") {
//       log.innerText = "Wow! I'm a liverpool fan  too!";
//     } else {
//       log.innerText = `${test} is my favorite!`;
//     }
//   });
// });


document.addEventListener("DOMContentLoaded", () => {
  const playButton = document.querySelector("#button");
  const log = document.querySelector("#log");

  playButton.addEventListener("click", () => {
    const humanChoice = prompt("choose rock, paper  or scissors");
     if(!humanChoice){
    log.innerText = "game cancel !"
  }
    const computerChoice = getComputerChoice();
  playRound(humanChoice,computerChoice);
log.innerText = `Computer chose ${computerChoice}.
Score — You: ${humanScore}, Computer: ${computerScore}`;

  }
  )

})


    function getComputerChoice(){
        const choices = ["rock", "paper", "scissors"];
        const randomIndex = Math.floor(Math.random() * choices.length);
        return choices[randomIndex];
    }



  let humanScore = 0;
  let computerScore = 0;
    function playRound(humanChoice,computerChoice){
      humanChoice = humanChoice.toLowerCase();

      if (humanChoice == computerChoice){
        console.log("its A DRAW")
      }else if(
        (humanChoice === "rock" && computerChoice === "scissors") || (humanChoice ===  "paper" && computerChoice === "rock") ||
(humanChoice === "scissors" && computerChoice === "paper")
      ){
        humanScore++;
        console.log(`you win ${humanChoice} beating ${computerChoice}`);
      }else {
        computerScore++;
        console.log(`you lose ${computerChoice} beaten by ${humanChoice}`);

      }
      console.log(`score - me:${humanChoice}, computer : ${computerChoice}`);
    }


     function playGame() {
      for (let round = 1; round <= 5; round++) {
        const humanChoice = prompt(`Round ${round}: choose rock, paper, or scissors`);
        if (!humanChoice) {
          console.log("Game cancelled!");
          return;
        }
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
      }

      if (humanScore > computerScore) {
        console.log("You won the game!");
      } else if (computerScore > humanScore) {
        console.log(" Computer won the game!");
      } else {
        console.log("It's a tie overall!");
      }
    }