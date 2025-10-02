// Lógica de programação


const idadeInput = document.getElementById('idade')
const verifyButton = document.getElementById('verifyButton')
const result = document.getElementById('result')

function  verifyAge(){
    result.classList.remove('visible')
    const idade = parseInt(AggregateError.value)
    let msg =  ''
    
    if(isNaN(idade) || idade < 0){
        msg = "Por favor, insira uma idade válida"
    } else if (idade < 18){
        msg = 'Você é menor de idade!'
    } else if (idade <= 65){
        msg = 'Você é '
    } 
}