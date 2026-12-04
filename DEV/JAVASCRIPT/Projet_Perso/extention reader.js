import fs from "node:fs";

const cheminFichier = "C:/Users/pc.GRENIER-WYATT/AppData/Roaming/Code/User/globalStorage/languagetimetracker.language-time-tracker/language-times.json";
let time = JSON.parse(fs.readFileSync(cheminFichier, "utf-8"));
let ignored = ["properties", "log", "markdown", "code-runner-output", "plaintext", "jsonc"]
let globalTime = {}


for (let days in time){
  for (let elt in time[days]){
    if (elt in globalTime){
      globalTime[elt] += time[days][elt]
    }
    else{
      if (ignored.includes(elt)){

      }
      else{
        globalTime[elt] = time[days][elt]
      }
    }
  }
}

console.log("- GLOBAL TIME ----------------------------------------------")
for (let elt in globalTime){
  console.log(elt,":" ,globalTime[elt])
}
console.log("------------------------------------------------------------")