/* ═══════════════════════════════════════════════════════════════
   MATCH ENERGY — script.js
   Interactions: cursor, scroll, animations, particles, nav
═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── CUSTOM CURSOR ─────────────────────────────────────────── */
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');

let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

if (cursor && cursorTrail) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth trailing cursor
  function animateTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top  = trailY + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Cursor expand on hover
  const hoverTargets = document.querySelectorAll('a, button, .product-card, .pillar, .review-card, .can');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width  = '18px';
      cursor.style.height = '18px';
      cursor.style.background = '#fff';
      cursorTrail.style.width  = '50px';
      cursorTrail.style.height = '50px';
      cursorTrail.style.borderColor = 'rgba(0,255,102,0.6)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width  = '10px';
      cursor.style.height = '10px';
      cursor.style.background = 'var(--green)';
      cursorTrail.style.width  = '32px';
      cursorTrail.style.height = '32px';
      cursorTrail.style.borderColor = 'var(--green)';
    });
  });
}

/* ── NAV SCROLL EFFECT ─────────────────────────────────────── */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });

/* ── MOBILE HAMBURGER ──────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu on nav link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── SCROLL REVEAL ─────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal, .reveal-up, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el    = entry.target;
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => {
        el.classList.add('revealed');
      }, delay);
      revealObserver.unobserve(el);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

// Trigger hero elements immediately after load
window.addEventListener('load', () => {
  const heroRevealEls = document.querySelectorAll('.hero .reveal, .hero .reveal-right');
  heroRevealEls.forEach((el, i) => {
    setTimeout(() => el.classList.add('revealed'), 200 + i * 150);
  });
});

/* ── PROGRESS BARS (About section) ────────────────────────── */
const pillars = document.querySelectorAll('.pillar-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill  = entry.target;
      const width = fill.dataset.width || '80';
      fill.style.width = width + '%';
      barObserver.unobserve(fill);
    }
  });
}, { threshold: 0.4 });

pillars.forEach(p => barObserver.observe(p));

/* ── HERO PARTICLES ────────────────────────────────────────── */
const heroParticles = document.getElementById('heroParticles');

function createParticle() {
  if (!heroParticles) return;
  const p = document.createElement('div');
  p.className = 'particle';

  const x  = Math.random() * 100;
  const dx = (Math.random() - 0.5) * 80;
  const dur = 2.5 + Math.random() * 3;
  const delay = Math.random() * 2;
  const size  = 2 + Math.random() * 3;

  p.style.cssText = `
    left: ${x}%;
    bottom: 0;
    width: ${size}px;
    height: ${size}px;
    --dx: ${dx}px;
    animation-duration: ${dur}s;
    animation-delay: ${delay}s;
    opacity: 0;
  `;

  heroParticles.appendChild(p);

  // Clean up after animation
  setTimeout(() => {
    if (p.parentNode) p.parentNode.removeChild(p);
  }, (dur + delay) * 1000 + 500);
}

// Spawn particles periodically
setInterval(createParticle, 400);
// Burst on load
for (let i = 0; i < 8; i++) {
  setTimeout(createParticle, i * 150);
}

/* ── SMOOTH ANCHOR SCROLLING ───────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80; // nav height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── EMAIL SUBSCRIBE ───────────────────────────────────────── */
const emailBtn   = document.querySelector('.email-btn');
const emailInput = document.querySelector('.email-input');

if (emailBtn && emailInput) {
  emailBtn.addEventListener('click', () => {
    const val = emailInput.value.trim();
    if (!val || !val.includes('@')) {
      emailInput.style.borderColor = 'var(--red)';
      emailInput.style.boxShadow   = '0 0 0 3px rgba(255,59,59,0.15)';
      emailInput.focus();
      return;
    }
    emailInput.style.borderColor = 'var(--green)';
    emailInput.style.boxShadow   = '0 0 0 3px rgba(0,255,102,0.15)';
    emailBtn.textContent = '✓ Subscribed!';
    emailBtn.style.background = '#000';
    emailBtn.style.color = 'var(--green)';
    emailBtn.style.borderColor = 'var(--green)';
    emailInput.value = '';
    setTimeout(() => {
      emailBtn.textContent = 'Subscribe';
      emailBtn.style.cssText = '';
      emailInput.style.cssText = '';
    }, 3000);
  });

  emailInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') emailBtn.click();
  });
}

/* ── CAN HOVER TILT ─────────────────────────────────────────── */
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;

    card.style.transform = `
      translateY(-8px)
      perspective(800px)
      rotateY(${x * 6}deg)
      rotateX(${-y * 4}deg)
    `;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1), border-color 0.3s, box-shadow 0.3s';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s linear, border-color 0.3s, box-shadow 0.3s';
  });
});

/* ── COUNTER ANIMATION ─────────────────────────────────────── */
function animateCounter(el, target, suffix, duration = 1800) {
  const isDecimal = target % 1 !== 0;
  let start = null;
  const from = 0;

  function step(ts) {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const val = from + (target - from) * ease;
    el.textContent = (isDecimal ? val.toFixed(1) : Math.floor(val)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const rstatNums = document.querySelectorAll('.rstat-num');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el   = entry.target;
    const text = el.textContent.trim();
    const match = text.match(/^([\d.]+)(.*)$/);
    if (match) {
      const num    = parseFloat(match[1]);
      const suffix = match[2];
      animateCounter(el, num, suffix);
    }
    statObserver.unobserve(el);
  });
}, { threshold: 0.6 });

rstatNums.forEach(n => statObserver.observe(n));

/* ── HERO STAT ANIMATION ───────────────────────────────────── */
const heroStatNums = document.querySelectorAll('.stat-num');
window.addEventListener('load', () => {
  heroStatNums.forEach((el, i) => {
    const unit = el.querySelector('.stat-unit');
    const unitText = unit ? unit.textContent : '';
    const baseText = el.textContent.replace(unitText, '').trim();
    const num = parseFloat(baseText);
    if (!isNaN(num)) {
      setTimeout(() => {
        let start = null;
        const dur = 1400;
        function step(ts) {
          if (!start) start = ts;
          const p = Math.min((ts - start) / dur, 1);
          const e = 1 - Math.pow(1 - p, 3);
          const v = Math.round(num * e);
          if (unit) {
            el.innerHTML = v + `<span class="stat-unit">${unitText}</span>`;
          } else {
            el.textContent = v;
          }
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }, 600 + i * 200);
    }
  });
});

/* ── PARALLAX SUBTLE ───────────────────────────────────────── */
const heroBgText = document.querySelector('.about-bg-text');
const heroCanWrap = document.querySelector('.hero-can-wrap');

window.addEventListener('scroll', () => {
  const sy = window.scrollY;

  if (heroBgText) {
    heroBgText.style.transform = `translate(-50%, calc(-50% + ${sy * 0.06}px))`;
  }
}, { passive: true });

/* ── ACTIVE NAV LINK ────────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link:not(.nav-cta)');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === '#' + id) {
          a.style.color = 'var(--green)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ── PAGE LOAD REVEAL ──────────────────────────────────────── */
document.documentElement.style.opacity = '0';
window.addEventListener('DOMContentLoaded', () => {
  document.documentElement.style.transition = 'opacity 0.5s ease';
  document.documentElement.style.opacity = '1';
});
