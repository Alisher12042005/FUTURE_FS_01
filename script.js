/* =============================================
   MOHD ALISHER HUSSAIN — PORTFOLIO SCRIPTS
   ============================================= */

/* ─── STARFIELD ─── */
(function initStarfield() {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let W, H, stars = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createStars() {
    stars = Array.from({ length: 240 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.2,
      a: Math.random() * 0.8 + 0.1,
      speed: Math.random() * 0.06 + 0.01,
      drift: (Math.random() - 0.5) * 0.06,
      twinkle: Math.random() * Math.PI * 2,
    }));
  }

  function drawStars(ts) {
    ctx.clearRect(0, 0, W, H);
    stars.forEach(s => {
      s.twinkle += 0.012;
      const alpha = s.a * (0.6 + 0.4 * Math.sin(s.twinkle));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(190,210,255,${alpha})`;
      ctx.fill();
      s.y -= s.speed;
      s.x += s.drift;
      if (s.y < -2) { s.y = H + 2; s.x = Math.random() * W; }
      if (s.x < 0) s.x = W;
      if (s.x > W) s.x = 0;
    });
    requestAnimationFrame(drawStars);
  }

  resize();
  createStars();
  drawStars();
  window.addEventListener('resize', () => { resize(); createStars(); });
})();


/* ─── FLOATING PARTICLES ─── */
(function spawnParticles() {
  const container = document.getElementById('particles');
  const colors = [
    'rgba(0,198,255,0.7)',
    'rgba(123,94,167,0.6)',
    'rgba(255,153,0,0.5)',
    'rgba(0,198,255,0.3)',
  ];
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 5 + 2;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}vw;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${Math.random() * 25 + 18}s;
      animation-delay: ${Math.random() * 25}s;
    `;
    container.appendChild(p);
  }
})();


/* ─── CUSTOM CURSOR ─── */
(function initCursor() {
  const dot = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  let mx = -100, my = -100, rx = -100, ry = -100;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function animRing() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  const hoverEls = document.querySelectorAll('a, button, .project-card, .skill-card, .cert-card, input, textarea');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => { dot.classList.add('expanded'); ring.classList.add('expanded'); });
    el.addEventListener('mouseleave', () => { dot.classList.remove('expanded'); ring.classList.remove('expanded'); });
  });
})();


/* ─── NAVBAR: SCROLL SHRINK & ACTIVE ─── */
(function initNavbar() {
  const nav = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    // shrink
    nav.classList.toggle('scrolled', window.scrollY > 40);

    // active link
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 160) current = sec.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });

  // hamburger
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.querySelector('.nav-links');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
})();


/* ─── SCROLL REVEAL ─── */
(function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');

      // Trigger skill bars inside revealed element
      entry.target.querySelectorAll('.skill-bar-fill[data-width]').forEach(bar => {
        setTimeout(() => { bar.style.width = bar.dataset.width + '%'; }, 300);
      });
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();


/* ─── COUNTER ANIMATION ─── */
(function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        let current = 0;
        const isGpa = el.dataset.count === '835';
        const step  = Math.max(1, Math.ceil(target / 50));
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          if (isGpa) {
            el.textContent = (current / 100).toFixed(2);
          } else {
            el.textContent = current + (target < 10 ? '' : '+');
          }
          if (current >= target) clearInterval(timer);
        }, 35);
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stats-row').forEach(el => observer.observe(el));
})();


/* ─── HERO PARALLAX ─── */
(function initParallax() {
  const hero = document.querySelector('.hero-inner');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      hero.style.transform = `translateY(${y * 0.25}px)`;
      hero.style.opacity   = 1 - y / window.innerHeight;
    }
  }, { passive: true });
})();


/* ─── CONTACT FORM ─── */
function handleForm() {
  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('femail').value.trim();
  const subject = document.getElementById('fsubject').value.trim();
  const msg     = document.getElementById('fmsg').value.trim();
  const out     = document.getElementById('form-msg');

  out.className = '';
  out.style.display = 'none';

  if (!name || !email || !subject || !msg) {
    out.className = 'error';
    out.textContent = '⚠ Please fill in all fields before sending.';
    out.style.display = 'block';
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    out.className = 'error';
    out.textContent = '⚠ Please enter a valid email address.';
    out.style.display = 'block';
    return;
  }

  // Simulate send (replace with EmailJS / Formspree / fetch in real deployment)
  out.className = 'success';
  out.textContent = '✓ Message launched! Alisher will get back to you soon 🚀';
  out.style.display = 'block';

  document.getElementById('fname').value    = '';
  document.getElementById('femail').value   = '';
  document.getElementById('fsubject').value = '';
  document.getElementById('fmsg').value     = '';
}


/* ─── SMOOTH CURSOR HIDE ON LEAVE ─── */
document.addEventListener('mouseleave', () => {
  document.getElementById('cursor').style.opacity = '0';
  document.getElementById('cursorRing').style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  document.getElementById('cursor').style.opacity = '1';
  document.getElementById('cursorRing').style.opacity = '1';
});