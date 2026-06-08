/* Girls in Robotics — script.js */

// ── Navigation ─────────────────────────────────────────────
function navigateTo(pageId) {
  // Deactivate all pages and nav links
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  // Activate target page
  const page = document.getElementById(pageId);
  if (page) {
    page.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Highlight matching nav link
  const link = document.querySelector(`.nav-link[data-page="${pageId}"]`);
  if (link) link.classList.add('active');

  // Trigger stats animations on stats and survey pages
  if (pageId === 'stats' || pageId === 'survey') {
    resetBars();
    setTimeout(animateCounters, 300);
    setTimeout(animateBars, 420);
  }

  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');
}

// Attach click handlers to nav links
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(link.dataset.page);
  });
});

// ── Mobile menu toggle ─────────────────────────────────────
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// ── Animated stat counters ─────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  });
}

// ── Animated bar chart ─────────────────────────────────────
function animateBars() {
  document.querySelectorAll('.bar[data-width], .survey-bar[data-width]').forEach(bar => {
    bar.style.width = bar.dataset.width + '%';
  });
}

// ── Reset bars to zero (for re-animation on each visit) ────
function resetBars() {
  document.querySelectorAll('.bar[data-width], .survey-bar[data-width]').forEach(bar => {
    bar.style.transition = 'none';
    bar.style.width = '0%';
    void bar.offsetWidth;
    bar.style.transition = '';
  });
}

// ── If stats page is somehow shown first, animate on load ──
if (document.getElementById('stats').classList.contains('active')) {
  setTimeout(animateCounters, 300);
  setTimeout(animateBars, 420);
}

// ── Mouse trail ────────────────────────────────────────────
(function () {
  let lastTrail = 0;
  document.addEventListener('mousemove', function (e) {
    const now = Date.now();
    if (now - lastTrail < 2) return;
    lastTrail = now;
    const dot = document.createElement('div');
    dot.className = 'trail-dot';
    dot.style.left = e.clientX + 'px';
    dot.style.top  = e.clientY + 'px';
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 500);
  });
}());

// ── Logo wobble on click (hero, nav, footer) ───────────────────
(function () {
  document.querySelectorAll('.team-logo-hero, .nav-logo, .footer-logo').forEach(function (logo) {
    logo.addEventListener('click', function () {
      logo.classList.remove('wobbling');
      void logo.offsetWidth; // force reflow to restart animation
      logo.classList.add('wobbling');
      logo.addEventListener('animationend', function handler() {
        logo.classList.remove('wobbling');
        logo.removeEventListener('animationend', handler);
      });
    });
  });
}());
