document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const modal = document.getElementById('success-modal');
    const confettiContainer = document.getElementById('confetti-container');

    // Regex para validar el correo electrónico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Función para mostrar mensajes de error
    function showError(element, message) {
        element.textContent = message;
        element.style.display = 'block';
    }

    // Función para ocultar mensajes de error
    function hideError(element) {
        element.style.display = 'none';
    }

    // Validar campos en tiempo real
    nameInput.addEventListener('input', () => {
        if (nameInput.value.trim() !== '') {
            hideError(nameError);
        }
    });

    emailInput.addEventListener('input', () => {
        if (emailRegex.test(emailInput.value)) {
            hideError(emailError);
        }
    });

    messageInput.addEventListener('input', () => {
        if (messageInput.value.trim() !== '') {
            hideError(messageError);
        }
    });

    // Función para crear confeti
    function createConfetti() {
        const colors = ['#AEEA00', '#FF5252', '#8BC34A', '#7C4DFF', '#FF9800', '#FF4081'];
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = `${Math.random() * 100}vw`;
            confetti.style.top = `${-20}px`;
            confetti.style.animationDelay = `${Math.random() * 1.5}s`;
            confetti.style.animationDuration = `${Math.random() * 3 + 2}s`;
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            confettiContainer.appendChild(confetti);
        }
    }

    // Lógica de validación del formulario al enviar
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        // Validación de nombre
        if (nameInput.value.trim() === '') {
            showError(nameError, 'El nombre es obligatorio.');
            isValid = false;
        } else {
            hideError(nameError);
        }

        // Validación de email
        if (!emailRegex.test(emailInput.value)) {
            showError(emailError, 'Introduce un correo válido.');
            isValid = false;
        } else {
            hideError(emailError);
        }

        // Validación de mensaje
        if (messageInput.value.trim() === '') {
            showError(messageError, 'El mensaje es obligatorio.');
            isValid = false;
        } else {
            hideError(messageError);
        }

        if (isValid) {
            // Simular envío exitoso
            console.log('Formulario enviado correctamente:', {
                name: nameInput.value,
                email: emailInput.value,
                message: messageInput.value
            });

            // Mostrar modal de éxito
            modal.style.display = 'flex';

            // Animar el confeti
            createConfetti();

            // Limpiar el formulario y ocultar el modal después de un tiempo
            setTimeout(() => {
                modal.style.display = 'none';
                form.reset();
                confettiContainer.innerHTML = '';
            }, 4000);
        }
    });
});