const inputname = document.getElementById("pseudo")

const textpseudoprint = document.getElementById('display-pseudo')
const textpseudoprint2 = document.getElementById('display-pseudo2')

const errormsg = document.querySelector(".error-message")

const imgAvatar = document.querySelectorAll(".avatar")
const imgavatar = document.querySelector(".avatarpreview")
const imgavatar2 = document.querySelector(".avatarpreview2")

const btn = document.querySelector("button")

const step1 = document.querySelector(".step1")
const step2 = document.querySelector(".step2")
step2.style.display = "none";

let willRedirect = false


inputname.addEventListener("input", (event) =>{
    if (event.target.value.length >= 10 || event.target.value.length < 1){
        textpseudoprint.textContent = "Ton pseudo";

        let pseudo = event.target.value;

        localStorage.setItem("pseudo", pseudo);
        errormsg.textContent = "Le pseudo doit avoir 1 à 10 charactères";
        errormsg.classList.add("invalid");
        errormsg.classList.remove("valid");

        willRedirect = false;
    }
    else{
        textpseudoprint.textContent = event.target.value;
        textpseudoprint2.textContent = event.target.value;
        let pseudo = event.target.value;
        localStorage.setItem("pseudo", pseudo);
        errormsg.textContent = `Pseudo valide: ${pseudo}`;
        errormsg.classList.add("valid");
        errormsg.classList.remove("invalid");
        willRedirect = true;
    }
    // console.log(localStorage.getItem("pseudo"));
})


imgAvatar.forEach((avatar) => {
    avatar.addEventListener("click", (event) => {
        link = event.target.getAttribute("src");
        localStorage.setItem("avatar", link)
        imgavatar.setAttribute("src", `${link}`);
        imgavatar2.setAttribute("src", `${link}`);
    });
});


btn.addEventListener("click", (event) => {
    event.preventDefault();
    const pseudo = localStorage.getItem("pseudo");
    if (willRedirect === true) {
        step1.style.display = "none";
        step2.style.display = "block";
    }
});