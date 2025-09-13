document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('toggle-contact');
    const contactInfo = document.getElementById('contact-info');

    toggleButton.addEventListener('click', () => {
        contactInfo.classList.toggle('hidden');
    });
});