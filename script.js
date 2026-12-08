document.getElementById('btnSaludo')
.addEventListener('click', () => {
    alert('¡Bienvenido a mi sitio web!');
});

document.getElementById('contactForm')
.addEventListener('submit', function(e){

    e.preventDefault();

    alert('Mensaje enviado correctamente.');

    this.reset();

});
