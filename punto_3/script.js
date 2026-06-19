// ── Background canvas particles ──────────────────────────────
(function () {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['rgba(245,166,35,', 'rgba(77,124,255,', 'rgba(76,175,80,', 'rgba(0,200,200,'];

  for (let i = 0; i < 55; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.6 + 0.4,
      dx: (Math.random() - 0.5) * 0.35,
      dy: (Math.random() - 0.5) * 0.35,
      col: COLORS[Math.floor(Math.random() * COLORS.length)]
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of particles) {
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.col + '0.8)';
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ── Theme Toggle ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('theme-toggle');
  const body = document.body;
  const icon = document.getElementById('toggle-icon');
  const txt  = document.getElementById('toggle-text');

  const stored = localStorage.getItem('p3-theme');
  if (stored === 'light') {
    body.classList.add('light-theme');
    if (icon) icon.textContent = '🌙';
    if (txt)  txt.textContent  = 'Modo Oscuro';
  }

  if (btn) {
    btn.addEventListener('click', function () {
      body.classList.toggle('light-theme');
      const isLight = body.classList.contains('light-theme');
      if (icon) icon.textContent = isLight ? '🌙' : '☀️';
      if (txt)  txt.textContent  = isLight ? 'Modo Oscuro' : 'Modo Claro';
      localStorage.setItem('p3-theme', isLight ? 'light' : 'dark');
    });
  }

  // ── Nav Pills ──────────────────────────────────────────────
  const pills = document.querySelectorAll('.arch-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', function () {
      const target = this.dataset.sec;
      const sec = document.getElementById('sec-' + target);
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ── Intersection Observer for fade-in ─────────────────────
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));

  // ── Animate bars on scroll ─────────────────────────────────
  const barObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const fills = e.target.querySelectorAll('.bar-fill');
        fills.forEach(f => {
          const w = f.dataset.width;
          setTimeout(() => { f.style.width = w + '%'; }, 200);
        });
        barObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.metrics-section').forEach(el => barObs.observe(el));
});
