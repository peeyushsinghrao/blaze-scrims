/* ══════════════════════════════════════════════════
   BLAZE SCRIMS — JAVASCRIPT
   Particles · Scroll FX · Counter · Navbar · Form
   ══════════════════════════════════════════════════ */

// ─── NAVBAR SCROLL ───────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ─── HAMBURGER MENU ──────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});
// Close mobile menu when link clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

// ─── PARTICLES ───────────────────────────────────────
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = -Math.random() * 0.5 - 0.2;
    this.size = Math.random() * 2 + 0.5;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.6
      ? `rgba(255,107,0,${this.alpha})`
      : Math.random() > 0.5
        ? `rgba(255,45,45,${this.alpha})`
        : `rgba(255,215,0,${this.alpha * 0.5})`;
    this.life = 0;
    this.maxLife = Math.random() * 200 + 100;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life++;
    if (this.y < 0 || this.life > this.maxLife) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = (1 - this.life / this.maxLife) * this.alpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// Init particles
for (let i = 0; i < 120; i++) {
  const p = new Particle();
  p.life = Math.random() * p.maxLife; // stagger
  particles.push(p);
}

// Draw connecting lines
function drawLines() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.save();
        ctx.globalAlpha = (1 - dist / 100) * 0.08;
        ctx.strokeStyle = 'rgba(255,107,0,1)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawLines();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ─── MOUSE REPEL EFFECT ──────────────────────────────
let mouse = { x: null, y: null };
window.addEventListener('mousemove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  particles.forEach(p => {
    const dx = p.x - mouse.x;
    const dy = p.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 80) {
      p.vx += dx / dist * 0.3;
      p.vy += dy / dist * 0.3;
    }
  });
});

// ─── COUNTER ANIMATION ───────────────────────────────
function animateCounter(el, target, duration = 2000) {
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    const value = Math.round(eased * target);
    el.textContent = value >= 1000
      ? value.toLocaleString('en-IN')
      : value.toString();
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// ─── SCROLL REVEAL ───────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// Stagger siblings in grid
document.querySelectorAll('[data-aos]').forEach((el, i) => {
  const siblings = [...el.parentElement.children].filter(c => c.hasAttribute('data-aos'));
  const idx = siblings.indexOf(el);
  el.dataset.delay = idx * 100;
  revealObserver.observe(el);
});

// ─── COUNTER OBSERVER ────────────────────────────────
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'));
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => {
  counterObserver.observe(el);
});

// ─── ACTIVE NAV LINK ─────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.style.color = 'var(--orange)';
        }
      });
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => sectionObserver.observe(s));

// ─── FORM SUBMISSION ─────────────────────────────────
document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const btn = this.querySelector('.form-submit');
  btn.textContent = '⚡ PROCESSING...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = '🔥 SUBMIT REGISTRATION';
    btn.disabled = false;
    this.reset();
    document.getElementById('successModal').classList.add('active');
  }, 1200);
});

// ─── PARALLAX HERO ───────────────────────────────────
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  const heroVisual = document.querySelector('.hero-visual');
  if (heroContent && scrolled < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrolled * 0.08}px)`;
    if (heroVisual) heroVisual.style.transform = `translateY(${scrolled * 0.04}px)`;
  }
});

// ─── SLOT LIVE ANIMATION ─────────────────────────────
// Randomly "fill" one of the empty slots to create urgency
function animateSlots() {
  const emptySlots = document.querySelectorAll('.ff-card .slot.empty');
  const slotsText = document.querySelector('.ff-slots-text');
  if (emptySlots.length > 0) {
    const randomDelay = 3000 + Math.random() * 7000;
    setTimeout(() => {
      if (emptySlots.length > 0 && Math.random() > 0.5) {
        const slot = emptySlots[Math.floor(Math.random() * emptySlots.length)];
        slot.classList.remove('empty');
        slot.classList.add('filled');
        slot.textContent = '●';
        const filled = document.querySelectorAll('.ff-card .slot.filled').length;
        const total = document.querySelectorAll('.ff-card .slot').length;
        if (slotsText) slotsText.textContent = `${filled}/${total} Squads Joined`;
      }
      animateSlots();
    }, randomDelay);
  }
}
animateSlots();

// ─── CURSOR GLOW ─────────────────────────────────────
const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
  position: fixed; width: 300px; height: 300px; border-radius: 50%;
  background: radial-gradient(circle, rgba(255,107,0,0.06) 0%, transparent 70%);
  pointer-events: none; z-index: 1; transform: translate(-50%, -50%);
  transition: left 0.1s ease, top 0.1s ease;
`;
document.body.appendChild(cursorGlow);
window.addEventListener('mousemove', e => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

// ─── SMOOTH SCROLL ───────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── CARD TILT EFFECT ────────────────────────────────
document.querySelectorAll('.feature-card, .price-card, .testi-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const tiltX = (y / rect.height) * 6;
    const tiltY = -(x / rect.width) * 6;
    card.style.transform = `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

console.log('%c🔥 BLAZE SCRIMS — Engineered for Champions', 'color: #FF6B00; font-size: 16px; font-weight: bold; font-family: monospace;');
