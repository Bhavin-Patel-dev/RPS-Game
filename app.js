let user = 0;
let comp = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScore = document.querySelector("#user-score");
const compScore = document.querySelector("#comp-score");

const compGenChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randInx = Math.floor(Math.random() * 3);
  return options[randInx];
};

const drawGame = () => {
  msg.innerHTML = "Game was Draw. Play again";
  msg.style.background = "#081b31";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    user++;
    userScore.innerText = user;
    msg.innerText = `You win!🎉 Your ${userChoice} beats ${compChoice}`;
    msg.style.background = "green";
  } else {
    comp++;
    compScore.innerText = comp;
    msg.innerText = `You lost!🥺 ${compChoice} beats your ${userChoice}`;
    msg.style.background = "red";
  }
};

const playGame = (userChoice) => {
  // Generate Computer choice
  const compChoice = compGenChoice();

  if (userChoice === compChoice) {
    // Draw Game
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      // scissors, paper
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      // rock, scissors
      userWin = compChoice === "scissors" ? false : true;
    } else {
      // rock, paper
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((c) =>
  c.addEventListener("click", () => {
    const userChoice = c.getAttribute("id");
    playGame(userChoice);
  }),
);
