const readlineSync = require('readline-sync')

let sinal = parseInt(readlineSync.question("Digite [1] sinal verde - [2] sinal amarelo - [3] sinal veremelho"))

switch(sinal) {
    case 1 :
        console.log("Avançar")
        break
    case 2 :
        console.log("Atenção")
        break
    case 3 :
        console.log("Parar")
        break
    default :
    console.log("Opção Inválida")
}
