'use strict';
/* ================================================================
   Infografía DL — script.js  (DDD build)
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── 1. Animated particle background (Disabled for academic style) ─── */
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    canvas.style.display = 'none';
  }

  /* ─── 2. Pill / Tab navigation ──────────────────────────── */
  const pills    = document.querySelectorAll('.arch-pill');
  const sections = document.querySelectorAll('.sec');

  function activate(id) {
    pills.forEach(p => p.classList.toggle('active', p.dataset.sec === id));
    sections.forEach(s => s.classList.toggle('active', s.id === 'sec-'+id));
    const active = document.getElementById('sec-'+id);
    if(active) triggerBars(active);
  }

  pills.forEach(p => p.addEventListener('click', () => activate(p.dataset.sec)));
  activate('dense'); // default

  /* ─── 3. Animate progress bars on section reveal ─────────── */
  function triggerBars(container){
    container.querySelectorAll('.bar-fill').forEach(el => {
      const w = el.dataset.w;
      el.style.width = '0%';
      requestAnimationFrame(() => setTimeout(() => el.style.width = w, 80));
    });
  }

  /* ─── 4. Theme Toggle (Dark / Light Mode) ───────────────── */
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    const sunIcon        = themeToggleBtn.querySelector('.sun-icon');
    const moonIcon       = themeToggleBtn.querySelector('.moon-icon');
    const toggleText     = document.getElementById('theme-toggle-text');

    // Load preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
      if (sunIcon) sunIcon.style.display  = 'inline-block';
      if (moonIcon) moonIcon.style.display = 'none';
      if (toggleText) toggleText.textContent = 'Modo Oscuro';
    }

    themeToggleBtn.addEventListener('click', () => {
      const isLight = document.body.classList.toggle('light-theme');
      if (isLight) {
        localStorage.setItem('theme', 'light');
        if (sunIcon) sunIcon.style.display  = 'inline-block';
        if (moonIcon) moonIcon.style.display = 'none';
        if (toggleText) toggleText.textContent = 'Modo Oscuro';
      } else {
        localStorage.setItem('theme', 'dark');
        if (sunIcon) sunIcon.style.display  = 'none';
        if (moonIcon) moonIcon.style.display = 'inline-block';
        if (toggleText) toggleText.textContent = 'Modo Claro';
      }
    });
  } else {
    document.body.classList.add('light-theme');
  }

  /* ─── 5. KaTeX auto-render (fallback call) ──────────────── */
  if(typeof renderMathInElement !== 'undefined'){
    renderMathInElement(document.body,{
      delimiters:[
        {left:'$$',right:'$$',display:true},
        {left:'$',right:'$',display:false}
      ],
      throwOnError:false, errorColor:'#FF6080'
    });
  }
});
