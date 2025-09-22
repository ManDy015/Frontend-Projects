let userScore = 0;
let comScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const getCompChoice = () =>{
    const options = ["rock", "paper", "scissor"];
    //using math.random to generate. it generates a random value between 0 and 1
    // to generte a value between 0 and 2 as the index of the abive array is, we need to
    // multiply the radnopm value by 3, it will genrate random value between 0 and 2.
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
};  

const drawgame = () =>{
    msg.innerText = "Game was Draw, Play again.";
   
};

const showWinner = (userWin, userChoice, compChoice) => {
     if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
       msg.innerText = `You win!, your ${userChoice} beats ${compChoice}`;
       msg.style.backgroundColor = "green";
    }
    else{
        comScore++;
        compScorePara.innerText = comScore;
        msg.innerText = `You lost!, ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {
    console.log("User's choice is : ", userChoice);
    const compChoice = getCompChoice();
    console.log("comp choice is : " , compChoice);

    if(userChoice === compChoice){
        drawgame();
    }
    else{
        let userWin = true;
        if(userChoice == rock){
            userWin = compChoice === "paper" ? false : true;
        }
        else if (userChoice === "paper"){
            userWin = compChoice === "scissor" ? false : true; 
        }
        else{
                userWin = compChoice === "rock" ? false : true; 
        }
        showWinner(userWin);
    }

};



choices.forEach((choice) =>{
    console.log("Choice");
    choice.addEventListener("click", ()=>{
        const userChoice = choice.getAttribute("id");
      // console.log("choice was clicked : ", userChoice);
       playGame(userChoice);
    });

});

