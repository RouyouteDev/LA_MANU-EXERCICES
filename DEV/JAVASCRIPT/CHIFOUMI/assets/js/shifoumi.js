const pScore = document.querySelector(".score")
const pRound = document.querySelector(".round")

let choices = ["papier", "pierre", "ciseaux"];
let round = 0;
let pscore = 0;
let botscore = 0;

function result(choice){
    const playerChoice = choices[choice];
    const botChoice = choices[Math.floor(Math.random() * choices.length)];
    round += 1;

    if (playerChoice === "pierre" && botChoice === "ciseaux" || playerChoice === "papier" && botChoice === "pierre" || playerChoice === "ciseaux" && botChoice === "papier"){
        pscore += 1;
    }
    else{
        botscore += 1;
    }

    pScore.textContent = `score: ${pscore}`
    pRound.textContent = `round: ${round}`

    if (round >= 10){
        alert(`vous avez fait les 10 rounds voici le resultat: Vous: ${pscore} | L'ordinateur: ${botscore}\n les variable ont été remise a zero`)
        round = 0
        pscore = 0
        botscore = 0
        pScore.textContent = `score: ${pscore}`;
        pRound.textContent = `round: ${round}`;
    }
}

const buttons = document.querySelectorAll(".play-button")
let temp = ''
buttons.forEach((button) =>{
    button.addEventListener("click", (event) =>{
        return result(event.target.value)
    })
})