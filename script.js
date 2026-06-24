let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector(".msg");
const userScoreVal = document.querySelector(".userScore");
const compScoreVal = document.querySelector(".compScore");

const compValFun = () =>{
    const options = ["rock","paper","scissor"];
    let randomVal = Math.floor(Math.random()*3);
    return options[randomVal];
}

const drawGame = () => {
        msg.innerText = `Game Draw. Play again`;
        msg.style.background = "#fff";
}

const showWinner = (userWin,userVal,compVal) => {
    if(userWin){
        userScore++;
        userScoreVal.innerText = userScore;
        msg.innerText = `You win!. your ${userVal} beats ${compVal}`;
        msg.style.background = "green";
    }
    else{
        compScore++;
        compScoreVal.innerText = compScore;
        msg.innerText = `You lose. computer ${compVal} beats your ${userVal}`;
        msg.style.background = "red";
    }
}

const checkWinner = (userVal , compVal) => {
    if(userVal === compVal){
        drawGame();
    }
    else{
        let userWin = true;
        if(userVal === "rock"){
            userWin = compVal === "paper" ? false : true;
        }
        else if(userVal === "paper"){
            userWin = compVal === "scissor" ? false : true;
        }
        else{
            userWin = compVal === "rock" ? false : true;
        }
        showWinner(userWin,userVal,compVal);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click",() =>{
        const userVal = choice.id;
        const compVal = compValFun();
        checkWinner(userVal,compVal);
    });
});