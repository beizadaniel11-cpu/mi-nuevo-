document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('game-board');
    const resetButton = document.getElementById('reset-button');
    const attemptsDisplay = document.getElementById('attempts');
    const timerDisplay = document.getElementById('timer');
    const modal = document.getElementById('win-modal');
    const finalAttemptsDisplay = document.getElementById('final-attempts');
    const finalTimeDisplay = document.getElementById('final-time');
    const modalCloseButton = document.getElementById('modal-close-button');

    // Nuevo elemento para el modal de tiempo agotado
    const timeUpModal = document.getElementById('time-up-modal');
    const timeUpCloseButton = document.getElementById('time-up-close-button');

    const cardValues = ['👽', '👾', '🤖', '👻', '🤡', '👹'];
    let cards = [...cardValues, ...cardValues]; // Se crean las 6 parejas
    
    let flippedCards = [];
    let matchedPairs = 0;
    let attempts = 0;
    let timer = 0;
    let timerInterval;

    // Función para mezclar las cartas
    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // Función para crear el tablero
    function createBoard() {
        board.innerHTML = '';
        shuffle(cards);
        attempts = 0;
        attemptsDisplay.textContent = 0;
        matchedPairs = 0;
        
        cards.forEach((value, index) => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.value = value;
            card.dataset.index = index;
            card.innerHTML = `
                <div class="card-face card-front"></div>
                <div class="card-face card-back">${value}</div>
            `;
            board.appendChild(card);
        });
    }

    // Función para manejar el clic en la carta
    function handleCardClick(event) {
        const card = event.target.closest('.card');
        if (!card || flippedCards.length >= 2 || card.classList.contains('flip') || card.classList.contains('matched')) {
            return;
        }

        // Inicia el temporizador al primer clic
        if (attempts === 0 && !timerInterval) {
            startTimer();
        }

        card.classList.add('flip');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            checkMatch();
        }
    }

    // Función para verificar si las cartas coinciden
    function checkMatch() {
        attempts++;
        attemptsDisplay.textContent = attempts;

        const [card1, card2] = flippedCards;

        if (card1.dataset.value === card2.dataset.value) {
            // Son un par
            setTimeout(() => {
                card1.classList.add('matched');
                card2.classList.add('matched');
                matchedPairs++;
                flippedCards = [];
                
                if (matchedPairs === cardValues.length) {
                    endGame();
                }
            }, 1000);
        } else {
            // No son un par
            setTimeout(() => {
                card1.classList.remove('flip');
                card2.classList.remove('flip');
                flippedCards = [];
            }, 1000);
        }
    }

    // Función para iniciar el temporizador
    function startTimer() {
        timer = 0;
        timerInterval = setInterval(() => {
            timer++;
            timerDisplay.textContent = `${timer}s`;
            
            // Límite de tiempo de 60 segundos
            if (timer >= 20) {
                clearInterval(timerInterval);
                timeUp(); // Llama a la nueva función de fin de tiempo
            }
        }, 1000);
    }
    
    // Nueva función para el aviso de tiempo agotado
    function timeUp() {
        // Muestra el modal de "Tiempo Agotado"
        timeUpModal.style.display = 'flex';
        // Puedes deshabilitar las cartas para que no se pueda seguir jugando
        board.style.pointerEvents = 'none';
    }

    // Función para detener el temporizador y mostrar el modal de victoria
    function endGame() {
        clearInterval(timerInterval);
        timerInterval = null;
        finalAttemptsDisplay.textContent = attempts;
        finalTimeDisplay.textContent = `${timer}s`;
        modal.style.display = 'flex';
    }

    // Función para reiniciar el juego
    function resetGame() {
        clearInterval(timerInterval);
        timerInterval = null;
        timerDisplay.textContent = '0s';
        flippedCards = [];
        matchedPairs = 0;
        // Habilita las cartas de nuevo y oculta ambos modales
        board.style.pointerEvents = 'auto';
        modal.style.display = 'none';
        timeUpModal.style.display = 'none';
        createBoard();
    }

    // Eventos
    board.addEventListener('click', handleCardClick);
    resetButton.addEventListener('click', resetGame);
    modalCloseButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    // Evento para cerrar el nuevo modal y reiniciar el juego
    timeUpCloseButton.addEventListener('click', resetGame);

    // Iniciar el juego
    createBoard();
});