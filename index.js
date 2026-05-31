let userScore = 0;
let compScore = 0;
let lastChoice = "";
let choiceCount = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * options.length);
    return options[randIdx];
};

const updateMessage = (text, color) => {
    msg.innerText = text;
    msg.style.backgroundColor = color;
};

const drawGame = () => {
    updateMessage("Game was draw. Play again.", "#081b31");
};

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore += 1;
        userScorePara.innerText = userScore;
        updateMessage(`You win! Your ${userChoice} beats ${compChoice}.`, "green");
    } else {
        compScore += 1;
        compScorePara.innerText = compScore;
        updateMessage(`You lost. ${compChoice} beats your ${userChoice}.`, "red");
    }
};

const resetButtons = () => {
    choices.forEach((choice) => {
        choice.classList.remove("annoying-button");
        choice.style.left = "";
        choice.style.top = "";
        choice.onmouseover = null;
    });
};

const makeButtonRunaway = (element) => {
    element.classList.add("annoying-button");

    element.onmouseover = () => {
        const x = Math.random() * (window.innerWidth - element.clientWidth);
        const y = Math.random() * (window.innerHeight - element.clientHeight);

        element.style.left = `${x}px`;
        element.style.top = `${y}px`;
    };

    updateMessage("Stop being so predictable! Pick something else!", "#e74c3c");
};

const trackRepeatedChoice = (choice, userChoice) => {
    if (userChoice === lastChoice) {
        choiceCount += 1;
    } else {
        lastChoice = userChoice;
        choiceCount = 1;
        resetButtons();
    }

    if (choiceCount >= 3) {
        makeButtonRunaway(choice);
    }
};

const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        drawGame();
        return;
    }

    let userWin = true;
    if (userChoice === "rock") {
        userWin = compChoice === "scissors";
    } else if (userChoice === "paper") {
        userWin = compChoice === "rock";
    } else {
        userWin = compChoice === "paper";
    }

    showWinner(userWin, userChoice, compChoice);
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
        trackRepeatedChoice(choice, userChoice);
    });
});
