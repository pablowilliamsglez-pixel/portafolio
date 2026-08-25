// ==========================================
// PORTAFOLIO DE PABLO WILLIAMS
// ==========================================

console.log(
    "Portafolio de Pablo Williams iniciado correctamente."
);


// ==========================================
// AÑO AUTOMÁTICO
// ==========================================

const añoActual =
    new Date().getFullYear();

const elementoAño =
    document.querySelector("footer p");

if (elementoAño) {

    elementoAño.textContent =
        `© ${añoActual} Pablo Williams`;

}


// ==========================================
// ANIMACIÓN DE TARJETAS
// ==========================================

const tarjetas =
    document.querySelectorAll(
        ".education-card, " +
        ".certification-card, " +
        ".project-card, " +
        ".profile-box, " +
        ".company-card"
    );


const observador =
    new IntersectionObserver(

        (entradas) => {

            entradas.forEach(

                (entrada) => {

                    if (
                        entrada.isIntersecting
                    ) {

                        entrada.target.classList.add(
                            "visible"
                        );

                    }

                }

            );

        },

        {
            threshold: 0.15
        }

    );


tarjetas.forEach(

    (tarjeta) => {

        observador.observe(tarjeta);

    }

);