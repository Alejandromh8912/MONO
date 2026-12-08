const btnSaludo = document.getElementById('btnSaludo');
const contactForm = document.getElementById('contactForm');

if (btnSaludo) {
    btnSaludo.addEventListener('click', () => {
        alert('¡Bienvenido a mi sitio web!');
    });
}

if (contactForm) {
    const formStatus = document.getElementById('formStatus');

    contactForm.addEventListener('submit', (event) => {
        event.preventEvent();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        if (formStatus) {
            formStatus.textContent = 'Formulario validado. Configura un servicio de envío para recibir los mensajes.';
        }

        contactForm.reset();
    });
}
