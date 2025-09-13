// Obtener referencias a los elementos del DOM
const buttons = document.querySelectorAll('.choice-btn');
const resultDisplay = document.getElementById('result');
const winsDisplay = document.getElementById('wins');
const lossesDisplay = document.getElementById('losses');
const tiesDisplay = document.getElementById('ties');

// Variables para el contador de puntajes
let wins = 0;
let losses = 0;
let ties = 0;

// Función para generar la elección aleatoria de la computadora
function getComputerChoice() {
    const choices = ['piedra', 'papel', 'tijera'];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// Función para determinar el resultado del juego
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'Empate';
    } else if (
        (playerChoice === 'piedra' && computerChoice === 'tijera') ||
        (playerChoice === 'papel' && computerChoice === 'piedra') ||
        (playerChoice === 'tijera' && computerChoice === 'papel')
    ) {
        return 'Ganaste';
    } else {
        return 'Perdiste';
    }
}

// Función para actualizar los contadores
function updateScore(result) {
    if (result === 'Ganaste') {
        wins++;
        winsDisplay.textContent = wins;
    } else if (result === 'Perdiste') {
        losses++;
        lossesDisplay.textContent = losses;
    } else {
        ties++;
        tiesDisplay.textContent = ties;
    }
}

// Función principal que se ejecuta al hacer clic en un botón
function playGame(event) {
    const playerChoice = event.target.dataset.choice;
    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);

    // Mostrar el resultado en la página
    let message = `Tú elegiste **${playerChoice}**, la computadora eligió **${computerChoice}**. `;
    if (result === 'Ganaste') {
        message += '¡**GANASTE**! 🎉';
        resultDisplay.style.color = 'green';
    } else if (result === 'Perdiste') {
        message += '¡**PERDISTE**! 😢';
        resultDisplay.style.color = 'red';
    } else {
        message += '¡**EMPATE**! 🤝';
        resultDisplay.style.color = 'orange';
    }
    resultDisplay.innerHTML = message;

    // Actualizar el puntaje
    updateScore(result);
}

// Añadir 'event listeners' a cada botón
buttons.forEach(button => {
    button.addEventListener('click', playGame);
});