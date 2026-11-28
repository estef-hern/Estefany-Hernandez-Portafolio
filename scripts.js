document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");
    const formResponse = document.getElementById("formResponse");

    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const asunto = document.getElementById("asunto");
    const mensaje = document.getElementById("mensaje");
const header = document.querySelector('.header');
const hero = document.querySelector('#inicio');

window.addEventListener('scroll', () => {
    const heroHeight = hero.offsetHeight;

    if (window.scrollY >= heroHeight) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});
    // Validar correo electrónico
    function validarEmail(correo) {
        const patron = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        return patron.test(correo);
    }

    // Validación en tiempo real
    [nombre, email, asunto, mensaje].forEach(campo => {

        campo.addEventListener("input", function () {
            validarCampo(campo);
        });

        campo.addEventListener("change", function () {
            validarCampo(campo);
        });

    });

    function validarCampo(campo) {

        let valido = campo.checkValidity();

        if (campo === email) {
            valido = validarEmail(campo.value.trim());
        }

        if (campo === nombre || campo === mensaje) {
            valido = campo.checkValidity() &&
                     campo.value.trim().length >=
                     (campo === nombre ? 3 : 10);
        }

        campo.classList.toggle("is-valid", valido);
        campo.classList.toggle("is-invalid", !valido);

        return valido;
    }

    // Envío del formulario
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let formularioValido = true;

        [nombre, email, asunto, mensaje].forEach(campo => {

            if (!validarCampo(campo)) {
                formularioValido = false;
            }

        });

        if (!formularioValido) {

            formResponse.className = "alert alert-danger mt-3";
            formResponse.textContent =
                "Por favor, corrige los campos indicados.";

            return;
        }

        // Aquí iría el envío real al servidor
        formResponse.className = "alert alert-success mt-3";
        formResponse.textContent =
            "¡Formulario validado correctamente! El mensaje está listo para enviarse.";

        // Limpiar formulario
        contactForm.reset();

        // Limpiar estilos de validación
        [nombre, email, asunto, mensaje].forEach(campo => {
            campo.classList.remove("is-valid", "is-invalid");
        });

    });

});
