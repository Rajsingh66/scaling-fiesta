/**
 * script.js — Alex Mercer Portfolio
 * Animations, interactions, scroll effects, canvas, cursor
 */

/* ============================================================
   1. LOADER
   ============================================================ */
(function initLoader() {
  const loader = document.getElementById('loader');
  const bar    = document.getElementById('loaderBar');
  const pct    = document.getElementById('loaderPercent');
  let progress = 0;

  const tick = () => {
    // Ease toward 100
    const step = Math.random() * 6 + (progress < 50 ? 4 : progress < 80 ? 2 : 0.5);
    progress = Math.min(progress + step, 100);
    bar.style.width  = progress + '%';
    pct.textContent  = Math.floor(progress);

    if (progress < 100) {
      setTimeout(tick, 40 + Math.random() * 30);
    } else {
      setTimeout(() => {
        loader.classList.add('done');
        document.body.classList.add('loaded');
      }, 350);
    }
  };

  // Start after a short delay so fonts load
  setTimeout(tick, 200);
})();


/* ============================================================
   2. CUSTOM CURSOR
   ============================================================ */
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let rafId;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Smooth lag for ring
  const animateRing = () => {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    rafId = requestAnimationFrame(animateRing);
  };
  animateRing();

  // Hover effect on interactive elements
  const hoverEls = 'a, button, .project-card, .skill-card, .social-link, .btn, input, textarea';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(hoverEls)) document.body.classList.add('cursor-hover');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(hoverEls)) document.body.classList.remove('cursor-hover');
  });

  // Hide when cursor leaves window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '1';
  });
})();


/* ============================================================
   3. NAV
   ============================================================ */
(function initNav() {
  const nav    = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('mobileMenu');

  // Scrolled state
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Hamburger toggle
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      menu.classList.toggle('open');
    });
    // Close on link click
    menu.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        menu.classList.remove('open');
      });
    });
  }

  // Active nav link highlight
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a[data-nav]');

  const onScroll = () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.style.color = link.getAttribute('href') === '#' + current
        ? 'var(--text)'
        : '';
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
})();


/* ============================================================
   4. SCROLL PROGRESS BAR
   ============================================================ */
(function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (window.scrollY / total * 100) + '%';
  }, { passive: true });
})();


/* ============================================================
   5. HERO CANVAS — Particle Field
   ============================================================ */
(function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];
  const PARTICLE_COUNT = 90;

  const resize = () => {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.hue = Math.random() > 0.5 ? 260 : 175; // purple or teal
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 80%, 70%, ${this.alpha})`;
      ctx.fill();
    }
  }

  // Init particles
  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  // Draw connections
  const drawLines = () => {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(108, 59, 255, ${(1 - dist / maxDist) * 0.12})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  };

  let mouse = { x: -999, y: -999 };
  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  const animate = () => {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      // Gentle attract to mouse
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        p.vx += dx / dist * 0.015;
        p.vy += dy / dist * 0.015;
        // clamp speed
        const spd = Math.sqrt(p.vx*p.vx + p.vy*p.vy);
        if (spd > 1.2) { p.vx = p.vx/spd*1.2; p.vy = p.vy/spd*1.2; }
      }
      p.update();
      p.draw();
    });
    drawLines();
    requestAnimationFrame(animate);
  };
  animate();
})();


/* ============================================================
   6. SCROLL REVEAL
   ============================================================ */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.scroll-reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Don't unobserve so it stays visible
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  elements.forEach(el => observer.observe(el));
})();


/* ============================================================
   7. PROGRESS BARS (About section)
   ============================================================ */
(function initProgressBars() {
  const bars = document.querySelectorAll('.bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.dataset.width;
        // stagger
        const idx = [...bars].indexOf(entry.target);
        setTimeout(() => {
          entry.target.style.width = width + '%';
        }, idx * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
})();


/* ============================================================
   8. COUNTER ANIMATION (Hero stats)
   ============================================================ */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.count, 10);
      let current  = 0;
      const step   = target / 40;
      const timer  = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target;
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(current);
        }
      }, 30);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();


/* ============================================================
   9. PROJECT CARD TILT
   ============================================================ */
(function initCardTilt() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `
        translateY(-6px) scale(1.01)
        rotateY(${x * 8}deg)
        rotateX(${-y * 8}deg)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1)';
      card.style.transform = '';
      setTimeout(() => card.style.transition = '', 600);
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.12s ease';
    });
  });
})();


/* ============================================================
   10. TIMELINE LINE FILL ON SCROLL
   ============================================================ */
(function initTimelineFill() {
  const fill = document.getElementById('timelineFill');
  const tl   = document.querySelector('.timeline');
  if (!fill || !tl) return;

  const update = () => {
    const rect   = tl.getBoundingClientRect();
    const vH     = window.innerHeight;
    const start  = vH * 0.6; // 60% into viewport
    const progress = Math.max(0, Math.min(1,
      (start - rect.top) / rect.height
    ));
    fill.style.height = (progress * 100) + '%';
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
})();


/* ============================================================
   11. CONTACT FORM
   ============================================================ */
(function initForm() {
  const form    = document.getElementById('contactForm');
  const btn     = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name    = document.getElementById('nameInput').value.trim();
    const email   = document.getElementById('emailInput').value.trim();
    const message = document.getElementById('messageInput').value.trim();

    if (!name || !email || !message) {
      // Shake the empty fields
      [document.getElementById('nameInput'),
       document.getElementById('emailInput'),
       document.getElementById('messageInput')].forEach(input => {
        if (!input.value.trim()) {
          input.style.borderColor = '#ff4d4f';
          input.style.boxShadow   = '0 0 0 3px rgba(255,77,79,0.15)';
          setTimeout(() => {
            input.style.borderColor = '';
            input.style.boxShadow   = '';
          }, 2000);
        }
      });
      return;
    }

    // Simulate sending
    btn.querySelector('.btn-text').textContent = 'Sending...';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    setTimeout(() => {
      form.style.opacity = '0';
      setTimeout(() => {
        form.style.display = 'none';
        success.classList.add('show');
      }, 300);
    }, 1400);
  });
})();


/* ============================================================
   12. SMOOTH SCROLL for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const id = this.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});


/* ============================================================
   13. MAGNETIC BUTTONS
   ============================================================ */
(function initMagneticBtns() {
  const btns = document.querySelectorAll('.btn-primary, .btn-ghost, .social-link');
  btns.forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = (e.clientX - cx) * 0.25;
      const dy   = (e.clientY - cy) * 0.25;
      btn.style.transform = `translate(${dx}px, ${dy}px) translateY(-2px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();


/* ============================================================
   14. TEXT SCRAMBLE on hero title hover
   ============================================================ */
(function initScramble() {
  const chars  = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%';
  const titles = document.querySelectorAll('.hero-title .word');

  titles.forEach(el => {
    const original = el.textContent;
    let   rafId;

    el.addEventListener('mouseenter', () => {
      cancelAnimationFrame(rafId);
      let iteration = 0;
      const totalFrames = original.length * 3;

      const scramble = () => {
        el.textContent = original
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' ';
            if (i < iteration / 3) return original[i];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('');

        iteration++;
        if (iteration <= totalFrames) {
          rafId = requestAnimationFrame(scramble);
        } else {
          el.textContent = original;
        }
      };
      scramble();
    });
  });
})();


/* ============================================================
   15. SKILL CARD STAGGER on scroll
   ============================================================ */
(function initSkillCards() {
  const cards = document.querySelectorAll('.skill-card');
  if (!cards.length) return;

  // Set initial state
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px) scale(0.95)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = parseInt(entry.target.dataset.index, 10);
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0) scale(1)';
        }, idx * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  cards.forEach(c => observer.observe(c));
})();


/* ============================================================
   16. SECTION LABEL UNDERLINE REVEAL
   ============================================================ */
(function initSectionLabels() {
  const labels = document.querySelectorAll('.section-label');
  labels.forEach(label => {
    const line = label.querySelector('::before');
    // handled via CSS, but trigger animation class
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('label-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(label);
  });
})();


/* ============================================================
   17. BACKGROUND GRADIENT FOLLOW MOUSE (subtle)
   ============================================================ */
(function initGradientFollow() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  let tX = 70, tY = 30;
  let cX = 70, cY = 30;

  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    tX = ((e.clientX - rect.left) / rect.width)  * 100;
    tY = ((e.clientY - rect.top)  / rect.height) * 100;
  });

  const animate = () => {
    cX += (tX - cX) * 0.04;
    cY += (tY - cY) * 0.04;
    hero.style.setProperty('--mx', cX + '%');
    hero.style.setProperty('--my', cY + '%');
    requestAnimationFrame(animate);
  };
  animate();
})();


/* ============================================================
   18. CARD GLOWING BORDER FOLLOW MOUSE
   ============================================================ */
(function initCardBorderGlow() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--gx', x + 'px');
      card.style.setProperty('--gy', y + 'px');
    });
  });
})();


/* ============================================================
   19. PAGE VISIBLE CLASS + DOMContentLoaded init
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Kickstart any immediate DOM-ready logic
  document.querySelectorAll('.scroll-reveal').forEach(el => {
    // Set initial state
    if (el.dataset.dir === 'left')  el.style.transform = 'translateX(-40px)';
    if (el.dataset.dir === 'right') el.style.transform = 'translateX(40px)';
    if (el.dataset.dir === 'up' || !el.dataset.dir) el.style.transform = 'translateY(40px)';
  });
});

console.log(
  '%c✦ AM Portfolio ✦',
  'font-size:18px; font-weight:bold; color:#6c3bff; text-shadow: 0 0 10px #6c3bff;'
);
console.log('%cCrafted with obsession.', 'color:#7a7a9a; font-size:12px;');
