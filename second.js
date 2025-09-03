let userScore = 0;
let compScore = 0;

let userScorePara = document.querySelector("#user-score");
let compScorePara = document.querySelector("#comp-score");
let resetBtn = document.querySelector(".reset-div");
let msg = document.getElementById("msg");
let choices = document.querySelectorAll(".choice");

let compChoice;

 let updatedCount = (count) => {
            count++;
            return count;
        }

let getCompChoice = () =>{
    let randInt = Math.floor(Math.random()*3);

    const  options = ["rock","paper","scissors"];
    if(randInt===0){
        compChoice=options[0];
    }else if(randInt===1){
        compChoice = options[1];
    }else if(randInt===2){
        compChoice = options[2];
    }
    return compChoice;
}

let playGame = (userChoice) =>{
    getCompChoice();
    if(userChoice==="rock"){
        if(compChoice==="rock"){
            msg.innerText=`You Chose: ${userChoice}, Computer chose: ${compChoice} -- It is a draw`;
            
        }else if(compChoice==="paper"){
            msg.innerText=`You Chose: ${userChoice}, Computer chose: ${compChoice} -- Computer Won, You Lose`;
           
        }else if(compChoice==="scissors"){
            msg.innerText=`You Chose: ${userChoice}, Computer chose: ${compChoice} -- You won, Computer lost`;
        
        }
    }else if(userChoice==="paper"){
        if(compChoice==="rock"){
            msg.innerText=`You Chose: ${userChoice}, Computer chose: ${compChoice} -- You won, Computer lost`;
           
        }else if(compChoice==="paper"){
            msg.innerText=`You Chose: ${userChoice}, Computer chose: ${compChoice} -- It is a draw`;
            
        }else if(compChoice==="scissors"){
            msg.innerText=`You Chose: ${userChoice}, Computer chose: ${compChoice} -- Computer Won, You Lose`;
           
        }
    }else if(userChoice==="scissors"){
        if(compChoice==="rock"){
            msg.innerText=`You Chose: ${userChoice}, Computer chose: ${compChoice} -- Computer Won, You Lose`;
           
        }else if(compChoice==="paper"){
            msg.innerText=`You Chose: ${userChoice}, Computer chose: ${compChoice} -- You won, Computer lost`;
            
        }else if(compChoice==="scissors"){
            msg.innerText=`You Chose: ${userChoice}, Computer chose: ${compChoice} -- It is a draw`;
          
        }
    }
    
    if(msg.innerText.includes("Computer Won")){
       compScore++;
       compScorePara.innerText = compScore;
    }else if(msg.innerText.includes("You won")){
       userScore++;
       userScorePara.innerText = userScore;
    }

}

choices.forEach((choice)=>{
    //console.log(choice);
    choice.addEventListener("click",()=>{
        let userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

resetBtn.addEventListener("click",()=>{
    userScore = 0;
    compScore = 0;
    userScorePara.innerText=0;
    compScorePara.innerText=0;
    msg.innerText="";
});