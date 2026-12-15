console.log("script gechar");

// RECUPERATION DES ELTS DU DOM
const thingToClickOn = document.getElementById('clickable-thing');

const displayPoints = document.querySelector(".points");
const displaytPower = document.querySelector(".power-value");
const displayAfkPower = document.querySelector(".afkpower-value");
const displayLuck = document.querySelector(".luck-value");

const buttons = document.querySelectorAll(".btn-stats");

const audio = new Audio("./assets/sounds/burstnoe.ogg");

// INITIALISATION DES VARIABLES
let score = 0;
let power = 1;
let afkPower = 0;
let luck = 50;
let level = 1

thingToClickOn.addEventListener("click", (event) => {
    score += power;
    updateDisplayValues();
});

function triggerBtnsState(elt){
    if (elt.value <= score){
        elt.disabled = false;
        elt.classList.add("active");
        elt.classList.remove("inactive");
    }
    else{
        elt.disabled = true;
        elt.classList.add("inactive");
        elt.classList.remove("active");
    };
};

function updateDisplayValues(){
    displayPoints.textContent = `${score}`;
    displaytPower.textContent = `${power}`;
    displayAfkPower.textContent = `${afkPower}`;
    displayLuck.textContent = `${luck}`;
    buttons.forEach(triggerBtnsState);
};

function initBtns(elt){
    elt.addEventListener("click", (event) =>{
        if (elt.dataset.btntype === "power"){
            score = score - elt.value;
            level += 1;
            power += Math.floor(1 + (level **1.5 + 1));
            elt.value = Math.floor( 10 + (level ** 3.5 + 1));
            elt.textContent = `Augmenter la puissance (${elt.value})`;
        }
        else if (elt.dataset.btntype === "afkforce"){
            if (afkPower === 0){
                score = score - elt.value;
                elt.value = elt.value*2;
                afkPower = 1;
            }
            else{
                score = score - elt.value;
                elt.value = elt.value*3;
                afkPower = afkPower * 2;
            };
            elt.textContent = `Augmenter la force afk (${elt.value})`;
        }
        else if (elt.dataset.btntype === "luck"){
            score = score - elt.value;
            luck -= 1;
            elt.value = elt.value * 1.2
            elt.textContent = `Augmenter la chance (${elt.value})`;
        };
        buttons.forEach(triggerBtnsState);
        updateDisplayValues()
    });
}

setInterval(() => {
    score += afkPower;
    updateDisplayValues();
}, 1000);

buttons.forEach(initBtns);
updateDisplayValues();

// AJOUTER DES ACHIEVEMENTS
// AJOUTER UN LEADERBOARD
// AJOUTER DES SKINS