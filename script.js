// MENU MOBILE

const menuBtn = document.querySelector(".menu-mobile");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// ANIMAÇÃO AO ROLAR

function revealElements() {

    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(element => {

        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealElements);
revealElements();


// CONTADORES

const counters = document.querySelectorAll(".counter");

function startCounter() {

    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");
        let current = 0;

        const increment = target / 100;

        const updateCounter = () => {

            if (current < target) {

                current += increment;
                counter.innerText = Math.floor(current);

                setTimeout(updateCounter, 20);

            } else {

                counter.innerText = target;
            }
        };

        updateCounter();
    });
}

startCounter();


// BOTÃO TOPO

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// FORMULÁRIO

const form = document.getElementById("contactForm");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if(nome === "" || email === "" || mensagem === ""){

        alert("Preencha todos os campos.");
        return;
    }

    alert("Mensagem enviada com sucesso!");

    form.reset();

});