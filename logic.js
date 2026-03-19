function getComputerChoice(){
    options = ["Rock", "Paper", "Scissors"]
    randomizer = Math.floor(Math.random() * options.length);
    return (options[randomizer]);
}

function getUserChoice(){
    userInput = prompt("Throw Rock (R) Paper (P) Scissors (S)").toLowerCase();
    console.log("User Input", userInput);
    let userThrow = null;

    if (userInput === "rock" || userInput === "r"){
        userThrow = "Rock";
    }
    else if (userInput === "paper" || userInput === "p"){
        userThrow = "Paper";
    }
    else if (userInput === "scissors" || userInput === "s"){
        userThrow = "Scissors";
    }
    else {
        console.log("Nice try, guy");
        userThrow = null;
    }

    return userThrow;
}

function throwCheck(){
  cpuThrow = getComputerChoice();
  userThrow = getUserChoice();
  let result = 0;

  if (cpuThrow === userThrow){
    alert("Draw!");
    return
  }
  else if (cpuThrow === "Rock"){
    if (userThrow === "Scissors"){
        result = 0;
        cpuResult++;
    }
    else if (userThrow === "Paper"){
        result = 1;
        userResult++;
    }
  }
  else if (cpuThrow === "Paper"){
    if (userThrow === "Rock"){
        result = 0;
        cpuResult++;
    }
    else if (userThrow === "Scissors"){
        result = 1;
        userResult++;
    }
  }
  else if (cpuThrow === "Scissors"){
    if (userThrow === "Paper"){
        result = 0;
        cpuResult++;
    }
    else if (userThrow === "Rock"){
        result = 1;
        userResult++;
    }
  }
  resultMessage(userThrow, cpuThrow, result);
}

function resultMessage(userThrow, cpuThrow, result){
    if (result){
        msg = "Winner, winner, chicken dinner!";
    }
    else {
        msg = "You lost!";
    }
    alert(`${msg} \n You threw ${userThrow} \n CPU threw ${cpuThrow} \n Current Score: ${userResult} | ${cpuResult}`);
}

let userResult = 0;
let cpuResult = 0;

while ((cpuResult + userResult) < 3 || cpuResult === userResult) {
    console.log("CPU:", cpuResult, "USER:", userResult);
    throwCheck();
}

if (cpuResult > userResult){
    alert("Loser! CPU won the best of 3!");
}
else if (userResult > cpuResult){
    alert("Winner! You won the best of 3!");
}