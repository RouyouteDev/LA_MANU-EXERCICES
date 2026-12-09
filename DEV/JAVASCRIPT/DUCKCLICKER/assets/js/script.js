console.log("script gechar")

let points = 0;
let power = 1;
let price = 10;
let level = 0;
let luck = 2;
let active = false;

const img = document.querySelector("img");
const boutton = document.querySelector("button");
const paragraphPoints = document.querySelector(".points");
const paragraphPower = document.querySelector(".power-value");
const paragraphPrice = document.querySelector(".price");
paragraphPoints.textContent = `${points}`;
paragraphPower.textContent = `${power}`;
paragraphPrice.textContent = `${price}`;

boutton.classList.add("inactive")
boutton.disabled = true;

function toogleButton() {
    if (points >= price) {
        active = true;
        boutton.disabled = false;
        boutton.classList.add("active")
        boutton.classList.remove("inactive")
    } else {
        active = false;
        boutton.disabled = true;
        boutton.classList.remove("active")
        boutton.classList.add("inactive")
    }
}

function clickDuck() {
    points += power;
    if (Luck() === true){
        points += power*2;
    }
    paragraphPoints.textContent = `${points}`;
    toogleButton();
}

img.addEventListener("click", (event) => {
    clickDuck();
});

function levelUp() {
    toogleButton();
    if (active === true) {
        points = Math.floor(points - price);
        level += 1;
        power = Math.floor(1 + (level ** 1.5 + 1));
        price = Math.floor(10 + (level ** 3.5 + 1));

        paragraphPower.textContent = `${power}`;
        paragraphPrice.textContent = `${price}`;
        paragraphPoints.textContent = `${points}`;

        toogleButton();
    }
}

boutton.addEventListener("click", (event) => {
    levelUp();
});

let temp = 0
function Luck (){
    temp = Math.floor(Math.random() * luck)
    if (temp === 0){
        return false
    }
    else{
        return true
    }
}
console.log(Luck())