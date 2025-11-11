// Animación fade-in en scroll
document.addEventListener("DOMContentLoaded", () => {
  const elementos = document.querySelectorAll(".fade-in");
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver((entradas, obs) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        obs.unobserve(entrada.target); // Solo una vez
      }
    });
  }, { threshold: 0.2 });

  if (!reduceMotion) {
    elementos.forEach(el => observer.observe(el));
  } else {
    elementos.forEach(el => el.classList.add('visible'));
  }
});

// Cambia el color del header al hacer scroll
window.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.classList.add("scroll");
  } else {
    header.classList.remove("scroll");
  }
}, { passive: true });

const slides = document.querySelector('.slides');
const slide = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dots = document.querySelectorAll('.dot');
const navToggle = document.querySelector('.nav-toggle');
const navList = document.getElementById('primary-navigation');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let currentIndex = 0;
let slideInterval;

// Función para mostrar slide según índice
function showSlide(index) {
  if(index < 0) index = slide.length - 1;
  if(index >= slide.length) index = 0;
  currentIndex = index;
  slides.style.transform = `translateX(-${currentIndex * 100}%)`;

  // Activar dot correspondiente
  dots.forEach((dot, i) => {
    dot.classList.remove('active');
    dot.setAttribute('aria-selected', String(i === currentIndex));
  });
  dots[currentIndex].classList.add('active');
}

// Función siguiente y anterior
function nextSlide() { showSlide(currentIndex + 1); }
function prevSlide() { showSlide(currentIndex - 1); }

// Botones
if (nextBtn && prevBtn && slides) {
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetInterval();
  });
  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetInterval();
  });
}

// Dots
if (dots.length) {
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      showSlide(i);
      resetInterval();
    });
    dot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showSlide(i);
        resetInterval();
      }
    });
  });
}

// Slider automático cada 3 segundos
function startInterval() {
  if (!reduceMotion) {
    slideInterval = setInterval(nextSlide, 3000);
  }
}
function resetInterval() {
  clearInterval(slideInterval);
  startInterval();
}

// Inicializar
if (slides && slide.length) {
  showSlide(currentIndex);
  startInterval();
}

// Toggle menú móvil
if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}
