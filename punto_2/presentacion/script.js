'use strict';

/* ================================================================
   PRESENTACIÓN COMPARATIVA AMIA 2026 — LÓGICA INTERACTIVA
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────────────────────
     1. SISTEMA DE NAVEGACIÓN POR DIAPOSITIVAS
     ────────────────────────────────────────────────────────── */
  const slides = document.querySelectorAll('.slide');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const slideIndicator = document.getElementById('slide-num-indicator');
  const bulletsContainer = document.getElementById('bullets-container');
  
  let currentSlideIndex = 0;
  const totalSlides = slides.length;

  // Generar bullets dinámicamente
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = `bullet-dot ${i === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToSlide(i));
    bulletsContainer.appendChild(dot);
  }
  
  const bullets = document.querySelectorAll('.bullet-dot');

  function updateNavigationUI() {
    // Activar diapositiva correspondiente
    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentSlideIndex);
    });

    // Activar bullet correspondiente
    bullets.forEach((bullet, idx) => {
      bullet.classList.toggle('active', idx === currentSlideIndex);
    });

    // Actualizar indicador de texto
    slideIndicator.textContent = `Diapositiva ${currentSlideIndex + 1} de ${totalSlides}`;

    // Habilitar/Deshabilitar botones
    btnPrev.disabled = currentSlideIndex === 0;
    btnNext.disabled = currentSlideIndex === totalSlides - 1;
    
    // Cambiar dinámicamente el color del acento de la barra inferior según la slide activa
    const activeSlide = slides[currentSlideIndex];
    const accentColor = getComputedStyle(activeSlide).getPropertyValue('--slide-accent').trim();
    document.documentElement.style.setProperty('--slide-accent', accentColor);
  }

  function goToSlide(index) {
    if (index >= 0 && index < totalSlides) {
      currentSlideIndex = index;
      updateNavigationUI();
    }
  }

  function nextSlide() {
    if (currentSlideIndex < totalSlides - 1) {
      currentSlideIndex++;
      updateNavigationUI();
    }
  }

  function prevSlide() {
    if (currentSlideIndex > 0) {
      currentSlideIndex--;
      updateNavigationUI();
    }
  }

  btnPrev.addEventListener('click', prevSlide);
  btnNext.addEventListener('click', nextSlide);

  // Navegación por teclado (Flechas de dirección)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
    }
  });

  // Inicializar UI
  updateNavigationUI();


  /* ──────────────────────────────────────────────────────────
     2. COMPARADOR DE CÓDIGO (TABS)
     ────────────────────────────────────────────────────────── */
  const tabButtons = document.querySelectorAll('.code-tab-btn');
  const codeContents = document.querySelectorAll('.code-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabName = btn.dataset.tab;

      // Desactivar botones y códigos
      tabButtons.forEach(b => b.classList.remove('active'));
      codeContents.forEach(c => c.classList.remove('active'));

      // Activar correspondiente
      btn.classList.add('active');
      const activePre = document.getElementById(`code-${tabName}`);
      if (activePre) activePre.classList.add('active');
      
      // Actualizar color de borde/pestaña según la pestaña seleccionada
      let tabColor = 'var(--dense)';
      if (tabName === 'v2') tabColor = 'var(--cnn)';
      if (tabName === 'note') tabColor = 'var(--att)';
      document.querySelector('.code-tab-container').style.setProperty('--tab-accent', tabColor);
    });
  });


  /* ──────────────────────────────────────────────────────────
     3. CONMUTADOR DE TEMA (DARK / LIGHT) - Coherencia Punto 1
     ────────────────────────────────────────────────────────── */
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    const sunIcon = themeToggleBtn.querySelector('.sun-icon');
    const moonIcon = themeToggleBtn.querySelector('.moon-icon');
    const toggleText = document.getElementById('theme-toggle-text');

    // Cargar preferencia del local storage
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
      if (sunIcon) sunIcon.style.display = 'inline-block';
      if (moonIcon) moonIcon.style.display = 'none';
      if (toggleText) toggleText.textContent = 'Modo Oscuro';
    }

    themeToggleBtn.addEventListener('click', () => {
      const isLight = document.body.classList.toggle('light-theme');
      if (isLight) {
        localStorage.setItem('theme', 'light');
        if (sunIcon) sunIcon.style.display = 'inline-block';
        if (moonIcon) moonIcon.style.display = 'none';
        if (toggleText) toggleText.textContent = 'Modo Oscuro';
      } else {
        localStorage.setItem('theme', 'dark');
        if (sunIcon) sunIcon.style.display = 'none';
        if (moonIcon) moonIcon.style.display = 'inline-block';
        if (toggleText) toggleText.textContent = 'Modo Claro';
      }
      // Forzar actualización visual de las diapositivas
      updateNavigationUI();
    });
  } else {
    // Si no hay botón, forzamos de todas formas la vista clara según lo acordado
    document.body.classList.add('light-theme');
  }
});
