function getComputerChoice(){
    options = ["Rock", "Paper", "Scissors"]
    randomizer = Math.floor(Math.random() * options.length);
    return (options[randomizer]);
}

function getUserChoice(){
    userInput = prompt("Throw Rock(R/1) Paper(P/2) Scissors(S/3)").toLowerCase();
    console.log("User Input", userInput);
    let userThrow = null;

    if (userInput === "rock" || userInput === "r" || userInput === 1){
        userThrow = "Rock";
    }
    else if (userInput === "paper" || userInput === "p" || userInput === 2){
        userThrow = "Paper";
    }
    else if (userInput === "scissors" || userInput === "s" || userInput === 3){
        userThrow = "Scissors";
    }
    else {
        console.log("Nice try, guy");
        userThrow === null;
    }

    return userThrow;
}

function throwCheck(){
  cpuThrow = getComputerChoice();
  console.log("CPU chose", cpuThrow);
  userThrow = getUserChoice();
  console.log("User chose", userThrow);

  if (cpuThrow === userThrow){
    console.log("Draw!");
  }
  else if (cpuThrow === "Rock"){
    if (userThrow === "Scissors"){
        console.log("Lost!");
        cpuResult++;
    }
    else if (userThrow === "Paper"){
        console.log("Winner, winner, chicken dinner!");
        userResult++;
    }
  }
  else if (cpuThrow === "Paper"){
    if (userThrow === "Rock"){
        console.log("Lost!");
        cpuResult++;
    }
    else if (userThrow === "Scissors"){
        console.log("Winner, winner, chicken dinner!");
        userResult++;
    }
  }
  else if (cpuThrow === "Scissors"){
    if (userThrow === "Paper"){
        console.log("Lost!");
        cpuResult++;
    }
    else if (userThrow === "Rock"){
        console.log("Winner, winner, chicken dinner!");
        userResult++;
    }
  }
}

let userResult = 0;
let cpuResult = 0;

while ((cpuResult + userResult) < 3 || cpuResult !== userResult) {
    console.log(cpuResult + userResult);
    console.log("CPU:", cpuResult, "USER:", userResult);
    throwCheck();
}

if (cpuResult > userResult){
    console.log("CPU Wins!");
}
else if (userResult > cpuResult){
    console.log("You win!");
}