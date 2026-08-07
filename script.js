/* =====================================================
   NAJMECO
   FUNCIONES
===================================================== */


/* ================= MENÚ ================= */

const menuButton =
    document.getElementById("menuButton");

const navMenu =
    document.getElementById("navMenu");


menuButton.addEventListener("click", function () {

    navMenu.classList.toggle("active");

});


/* Cerrar menú al seleccionar */

document.querySelectorAll(".nav-menu a")
    .forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");

        });

    });



/* ================= PREGUNTAS ================= */

const questions =
    document.querySelectorAll(".question");


questions.forEach(function (question) {

    const button =
        question.querySelector("button");


    button.addEventListener("click", function () {

        question.classList.toggle("active");

    });

});



/* ================= PRODUCTOS ================= */

const modal =
    document.getElementById("modal");

const modalTitle =
    document.getElementById("modalTitle");


function openProduct(productName) {

    modalTitle.textContent =
        productName;

    modal.classList.add("show");

}


function closeProduct() {

    modal.classList.remove("show");

}


/* Cerrar haciendo clic afuera */

modal.addEventListener("click", function (event) {

    if (event.target === modal) {

        closeProduct();

    }

});


/* ESC para cerrar */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeProduct();

    }

});



/* ================= CONTADORES ================= */

const counters =
    document.querySelectorAll(".counter");

let countersActivated = false;


function startCounters() {

    if (countersActivated) {

        return;

    }


    countersActivated = true;


    counters.forEach(function (counter) {

        const target =
            Number(counter.dataset.target);

        let number = 0;

        const speed =
            target / 70;


        function update() {

            number += speed;


            if (number < target) {

                counter.textContent =
                    Math.floor(number)
                    .toLocaleString("es-CO");

                requestAnimationFrame(update);

            } else {

                counter.textContent =
                    target
                    .toLocaleString("es-CO")
                    + "+";

            }

        }


        update();

    });

}


/* Detectar cuando aparece la sección */

const impactSection =
    document.getElementById("impacto");


const observer =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    startCounters();

                }

            });

        },
        {
            threshold: 0.3
        }
    );


observer.observe(impactSection);



/* ================= FORMULARIO ================= */

const contactForm =
    document.getElementById("contactForm");

const toast =
    document.getElementById("toast");


contactForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        toast.classList.add("show");


        contactForm.reset();


        setTimeout(function () {

            toast.classList.remove("show");

        }, 3500);

    }
);

