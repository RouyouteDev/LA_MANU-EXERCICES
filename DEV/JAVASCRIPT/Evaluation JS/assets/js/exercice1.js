let prixArticle = 150.99
let estMembre = true
let ageClient = 1

function finalPrice (price, isMember, age){
    if (age >= 65 && isMember === true){
        return `prix initial ${price}, 20% de reduction, prix final = ${price*0.80}`
    }
    else if (age >= 65 || isMember === true){
        return `prix initial ${price}, 10% de reduction, prix final = ${price*0.90}`
    }
    else{
        console.log(price)
        return "prix:", price
    }
}

console.log(finalPrice(prixArticle, estMembre, ageClient))
