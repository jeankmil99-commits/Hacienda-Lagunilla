/* -----------------------------------------------------------
   MENÚ MÓVIL
----------------------------------------------------------- */
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.nav-list a');

if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
}

/* Cerrar menú al hacer clic en un enlace (solo móvil) */
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (mainNav.classList.contains('open')) {
            mainNav.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
});

/* -----------------------------------------------------------
   AÑO AUTOMÁTICO EN EL FOOTER
----------------------------------------------------------- */
const yearSpan = document.getElementById('year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

/* -----------------------------------------------------------
   SCROLL SUAVE PARA ANCLAS INTERNAS
----------------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 80, // Ajuste por el header fijo
                behavior: 'smooth'
            });
        }
    });
});