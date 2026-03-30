/* ─────────────────────────────────────────
   PORTFOLIO — script.js
   Effects: Particles, Typing, Scroll Reveal,
   Custom Cursor, Tilt, Mobile Menu, Form
───────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  // ─── 1. CUSTOM CURSOR ───
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left  = mouseX + 'px';
    dot.style.top   = mouseY + 'px';
  });

  // Ring smoothly follows
  function animateCursor() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0'; ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1'; ring.style.opacity = '1';
  });


  // ─── 2. PARTICLE CANVAS ───
  const canvas = document.getElementById('particleCanvas');
  const ctx    = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const COLORS = ['#ff6b35', '#00e5b0', '#b48cff', '#ffcc00'];
  const PARTICLE_COUNT = 80;

  class Particle {
    constructor() { this.reset(true); }

    reset(init = false) {
      this.x    = Math.random() * canvas.width;
      this.y    = init ? Math.random() * canvas.height : canvas.height + 10;
      this.size = Math.random() * 1.8 + 0.4;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = -(Math.random() * 0.6 + 0.2);
      this.color  = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.opacity = Math.random() * 0.5 + 0.1;
      this.life   = 0;
      this.maxLife = Math.random() * 400 + 200;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;
      if (this.life > this.maxLife || this.y < -10) this.reset();
    }

    draw() {
      const progress = this.life / this.maxLife;
      const fade = progress < 0.1 ? progress / 0.1
                 : progress > 0.8 ? (1 - progress) / 0.2
                 : 1;
      ctx.save();
      ctx.globalAlpha = this.opacity * fade;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();


  // ─── 3. TYPING ANIMATION ───
  const typedEl = document.getElementById('typedText');
  const phrases = [
    'AI/ML models',
    'web experiences',
    'cool things',
    'the future ✨',
  ];
  let phraseIdx = 0, charIdx = 0, deleting = false;
  let typeSpeed = 100, deleteSpeed = 60, pauseTime = 1800;

  function type() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      typedEl.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, pauseTime);
        return;
      }
    } else {
      typedEl.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }
    setTimeout(type, deleting ? deleteSpeed : typeSpeed);
  }
  setTimeout(type, 600);


  // ─── 4. SCROLL REVEAL ───
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger sibling cards
        const siblings = entry.target.parentElement.querySelectorAll('.reveal');
        let delay = 0;
        siblings.forEach((sib, idx) => {
          if (sib === entry.target) delay = idx * 80;
        });
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));


  // ─── 5. NAVBAR SCROLL EFFECT ───
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });


  // ─── 6. NAVBAR ACTIVE LINK HIGHLIGHT ───
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.style.color = '');
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.style.color = 'var(--accent1)';
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));


  // ─── 7. MOBILE HAMBURGER ───
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobLinks   = document.querySelectorAll('.mob-link');

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const isOpen = mobileMenu.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  mobLinks.forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  // Close mobile menu if clicking outside
  document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
      mobileMenu.classList.remove('open');
    }
  });


  // ─── 8. CARD TILT EFFECT ───
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width  / 2;
      const cy = rect.height / 2;
      const rotX =  ((y - cy) / cy) * -8;
      const rotY =  ((x - cx) / cx) *  8;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });


  // ─── 9. CONTACT FORM ───
  const form     = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Sending…';
      btn.disabled = true;

      // Simulate send (replace with EmailJS or Formspree in production)
      await new Promise(res => setTimeout(res, 1200));

      formNote.textContent = '✅ Message sent! I\'ll get back to you soon.';
      formNote.style.color = 'var(--accent2)';
      form.reset();
      btn.textContent = 'Send Message ✈';
      btn.disabled = false;

      // Clear note after 5 seconds
      setTimeout(() => { formNote.textContent = ''; }, 5000);
    });
  }


  // ─── 10. SMOOTH SCROLL for all hash links ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  // ─── 11. GLOWING CURSOR TRAIL (subtle) ───
  const trail = [];
  const TRAIL_LENGTH = 10;

  for (let i = 0; i < TRAIL_LENGTH; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: fixed; border-radius: 50%;
      pointer-events: none; z-index: 9998;
      transform: translate(-50%, -50%);
      background: var(--accent1);
      transition: opacity 0.3s;
    `;
    document.body.appendChild(dot);
    trail.push({ el: dot, x: 0, y: 0 });
  }

  let trailX = 0, trailY = 0;
  document.addEventListener('mousemove', e => { trailX = e.clientX; trailY = e.clientY; });

  function animateTrail() {
    let x = trailX, y = trailY;
    trail.forEach((t, i) => {
      const size = (TRAIL_LENGTH - i) * 0.5;
      const opacity = (TRAIL_LENGTH - i) / TRAIL_LENGTH * 0.15;
      t.el.style.width  = size + 'px';
      t.el.style.height = size + 'px';
      t.el.style.opacity = opacity;
      t.el.style.left = t.x + 'px';
      t.el.style.top  = t.y + 'px';
      const factor = 0.25 + i * 0.035;
      t.x += (x - t.x) * factor;
      t.y += (y - t.y) * factor;
      x = t.x; y = t.y;
    });
    requestAnimationFrame(animateTrail);
  }
  animateTrail();


  // ─── 12. PAGE LOAD STAGGER ───
  const heroItems = document.querySelectorAll('.hero .reveal');
  heroItems.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 130);
  });

});
