const firstname = document.querySelector("#firstname")
const lastname = document.querySelector("#lastname")
const emailAdress = document.querySelector("#email")
const password = document.querySelector("#password")
const passwordVerif = document.querySelector('#password-confirmation')
firstname.addEventListener("blur", (event) => {
    const nameRegex = /^[A-Za-z]{3,}$/;
    const value = event.target.value;
    let err = 0
    if (value.length < 2) {
        err = 1
        firstname.classList.add("invalid");
        console.error(`[ERROR] test faux: pas assez de chars - nom: ${value}`);
    }
    if (!nameRegex.test(value)){
        err = 1
        firstname.classList.add("invalid");
        let elt = document.querySelector('.') 
        console.error(`[ERROR] test faux: char non supporte - nom: ${value}`);
    }

    if (err === 0){
        firstname.classList.remove("invalid");
        console.log(`[OK] test vrai - nom: ${value}`);
    }
});

lastname.addEventListener("blur", (event) => {
    const lastnameRegex = /^[A-Za-z]{2,}$/;
    const value = event.target.value;
    let err = 0
    if (value.length < 3) {
        lastname.classList.add("invalid");
        console.error(`[ERROR] test faux: pas assez de chars - nom: ${value}`);
        err = 1
    }

    if (!lastnameRegex.test(value)) {
        lastname.classList.add("invalid");
        console.error(`[ERROR] test faux: char non supporte - nom: ${value}`);
        err = 1
    }
    if (err === 0){
        lastname.classList.remove("invalid");
        console.log(`[OK] test vrai - nom: ${value}`);
    }

});

emailAdress.addEventListener("blur", (event) => {
	const mailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (mailRegex.test(event.target.value) === true){
        emailAdress.classList.remove("invalid");
        console.log(`[OK] email bon - email : ${event.target.value}`)
    }
    else{
        emailAdress.classList.add("invalid");
        console.error(`[ERROR] test faux: email inccorect - email: ${event.target.value}`)
    }
});

password.addEventListener("blur", (event) => {
    const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
    if (passwordRegex.test(event.target.value) === true){
        password.classList.remove("invalid")
        console.log(`[OK] test bon : mdp bon`)
    }
    else{
        password.classList.add("invalid");
        console.error(`[ERROR] test faux - format attendu: 1 chiffre, 1 majuscule, 1minuscule, 8charactères total`)
    }
})

passwordVerif.addEventListener("blur", (event) => {
    if (event.target.value === password.value){
        passwordVerif.classList.remove("invalid");
        console.log(`[OK] test bon; mdp similaire`)
    }
    else{
        passwordVerif.classList.add("invalid");
        console.error(`[ERROR] test faux, les deux mdp doivent etre les memes`)
    }
})