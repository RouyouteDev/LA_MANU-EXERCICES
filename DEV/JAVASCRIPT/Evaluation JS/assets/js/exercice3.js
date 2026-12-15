const btnChangeMessage = document.getElementById("change-texte");
const btnChangeColor = document.getElementById("change-color")
const btnAfficherCacher = document.getElementById("hide-and-show")

const message = document.getElementById("message")

btnChangeMessage.addEventListener("click", (event) => {
    message.textContent = "Message mis à jour !"
})

let stateColor = 0
btnChangeColor.addEventListener("click", (event) =>{
    if (stateColor === 0){
        message.style.color = "red"
        stateColor = 1
    }
    else{
        message.style.color = "black"
        stateColor = 0
    }
})


let stateHideAndShow = 0
btnAfficherCacher.addEventListener("click", (event) =>{
    if (stateHideAndShow === 0){
        message.style.display = "none"
        stateHideAndShow = 1
    }
    else{
        message.style.display = "block"
        stateHideAndShow = 0
    }
})