const readlineSync = require('readline-sync')

// Espera o valor digitado pelo usuário
let valor1 = readlineSync.question('Digite o primeiro valor : ')
let valor2 = readlineSync.question('Digite o segundo valor : ')

let soma = parseInt(valor1) + parseInt(valor2)

console.log("A soma entre " + valor1 + " + " + valor2 + " = " + soma)