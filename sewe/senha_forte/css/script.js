const passwordinput = document.querySelector("adados_senha")

passwordinput.addEventListener("input" , function() {
    const password = this.value    // this é comando que se refere ao objetivo caixa de texto (input)

    const tamanhoIndicador = document.querySelector("#indicador_senha_forte")

    const textoSenhaForte = document.querySelector("#texto_senha_forte")

    const nivelTamanho = {
        0: "Muito Fraca" , 
        1: "Fraca" ,
        2: "Moderada" ,
        3: "Forte" ,
        4: "Muito Forte" ,
        5: "Extremamente Forte" ,
 } 

 let pontuacao = 0

 // Requisitos
 if(password.legth >= 8) pontuacao++   // abreviação de pontuacao = pontuacao + 1
 if(password.match(/[a-z]/)) pontuacao++ // letra minúscula
 if(password.match(/[A-Z]/)) pontuacao++ // letra maiúscula
 if(password.match(/[0-9]/)) pontuacao++ // digito (número)
 if(password.match(/[^a-zA-ZO-9]/)) pontuacao++ //caractere especial ou seja caractere não é digito e nem letra (maiúscula / minúscula)

 //
})