console.log("[DEBUG]: random-hobbies.js executé")
let item = document.querySelector('.randomItem')
let liste = ["Devellopemment", "Sport", "Musique"]
let index = 0

function funcChangeItem(){
    item.textContent = liste[index]
    if (index === 2){
        index = -1
    }
    index += 1

}

setInterval(funcChangeItem, 2500)