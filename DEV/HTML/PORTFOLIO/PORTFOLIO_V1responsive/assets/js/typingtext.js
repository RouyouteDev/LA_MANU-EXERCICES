console.log("[DEBUG]: typingtext.js executé")

let txt = `Ici retrouvez l'ensemble des projets les plus importants sur lesquels j'ai pu travailler`
let chars = ""
let cpt = 0
const paragraph = document.querySelector("h1")

function addletter(){
    paragraph.textContent += txt[cpt]
    cpt += 1
}

let time = 0
for (let i = 0; i < txt.length; i++){
    setTimeout(addletter, time)
    setTimeout(tiltElt, time)
    time += 70
}


let etat = 0
function tiltElt (){
    let elt = document.querySelector('.tilt')
    if (etat === 0){
        elt.style.display = "block"
        etat += 1
    }
    else{
        elt.style.display = "none"
        etat -=1
    }
} 
