const computerChoiceDisplay = document.getElementById('computer-choice');
const userChoiceDisplay = document.getElementById('user-choice');
const resultDisplay = document.getElementById('result');
let userChoice
let computerChoice
let result
const possibleChoices = document.querySelectorAll('button');

possibleChoices.forEach(possibleChoice => possibleChoice.addEventListener('click', (e) => {
    userChoice = e.target.id
    userChoiceDisplay.innerHTML = userChoice
    generateComputerChoice()
    getResult()
}))

function generateComputerChoice() {
    const randomNumber = Math.floor(Math.random() * possibleChoices.length) + 1 //1,2,3

    if (randomNumber === 1) {
        computerChoice = 'Piedra'
    } else if (randomNumber === 2) {
        computerChoice = 'Papel'
    } else {
        computerChoice = 'Tijera'
    }
    computerChoiceDisplay.innerHTML = computerChoice
}

function getResult(){
    if (computerChoice === userChoice){
        result = 'Empate!'
    }
    if (computerChoice === 'Piedra' && userChoice === 'Papel') result = 'Ganaste!'
    if (computerChoice === 'Piedra' && userChoice === 'Tijera') result = 'Perdiste!'
    if (computerChoice === 'Papel' && userChoice === 'Tijera') result = 'Ganaste!'
    if (computerChoice === 'Papel' && userChoice === 'Piedra') result = 'Perdiste!'
    if (computerChoice === 'Tijera' && userChoice === 'Piedra') result = 'Ganaste!'
    if (computerChoice === 'Tijera' && userChoice === 'Papel') result = 'Perdiste!'

    resultDisplay.innerHTML = result
}