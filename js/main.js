/* ============================================================
   TAYFUN EVCİL — DARK CINEMATIC REDESIGN
   main.js — all animations, pure vanilla JS
   ============================================================ */

(function () {
  'use strict';

  /* ---- Custom Cursor ---- */
  const dot = document.querySelector('.cursor');
  const ring = document.querySelector('.cursor-ring');
  if (dot && ring) {
    let mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    document.addEventListener('mouseleave', () => { mx = -100; my = -100; });
    function updateCursor() {
      dot.style.left = mx + 'px';
      dot.style.top  = my + 'px';
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(updateCursor);
    }
    updateCursor();
  }

  /* ---- Nav: solid on scroll ---- */
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('solid', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Canvas Particle System ---- */
  const canvas = document.getElementById('canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];
    const TEAL = '#2dd4bf', BLUE = '#38bdf8';
    let mouseX = -1000, mouseY = -1000;

    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }

    function mkParticle() {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - .5) * .6,
        vy: (Math.random() - .5) * .6,
        r:  Math.random() * 2 + .6,
        a:  Math.random() * .6 + .2,
        col: Math.random() > .55 ? TEAL : BLUE,
        angle: Math.random() * Math.PI * 2,
        aSpeed: (Math.random() - .5) * .025,
      };
    }

    function init() {
      resize();
      const count = Math.min(Math.floor((W * H) / 8500), 110);
      particles = Array.from({ length: count }, mkParticle);
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);

      for (const p of particles) {
        p.angle += p.aSpeed;
        p.vx += Math.cos(p.angle) * .012;
        p.vy += Math.sin(p.angle) * .012;
        p.vx *= .988;
        p.vy *= .988;

        const dx = p.x - mouseX, dy = p.y - mouseY;
        const md = Math.hypot(dx, dy);
        if (md < 130 && md > 0) {
          const f = (130 - md) / 130;
          p.vx += (dx / md) * f * .6;
          p.vy += (dy / md) * f * .6;
        }

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.col;
        ctx.globalAlpha = p.a;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = TEAL;
            ctx.lineWidth = .5;
            ctx.globalAlpha = (1 - dist / 110) * .28;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }

    window.addEventListener('resize', init, { passive: true });
    document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
    init();
    draw();
  }

  /* ---- Hero entrance animation ---- */
  const nameLines = document.querySelectorAll('.name-line-inner');
  const heroEyebrow = document.querySelector('.hero-eyebrow');
  const heroSub     = document.querySelector('.hero-sub');
  const heroCta     = document.querySelector('.hero-cta-row');
  const heroStats   = document.querySelector('.hero-stats');

  function runHeroAnim() {
    nameLines.forEach((el, i) => {
      setTimeout(() => el.classList.add('in'), 300 + i * 180);
    });
    [[heroEyebrow, 200], [heroSub, 850], [heroCta, 1050], [heroStats, 1250]]
      .forEach(([el, delay]) => {
        if (!el) return;
        setTimeout(() => {
          el.style.transition = 'opacity .9s ease, transform .9s ease';
          el.style.opacity = '1';
        }, delay);
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runHeroAnim);
  } else {
    runHeroAnim();
  }

  /* ---- IntersectionObserver reveal ---- */
  const ioReveal = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); ioReveal.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal-up, .section-label, .tl-item, .proj-card, .beyond-card')
    .forEach((el, i) => {
      if (!el.style.transitionDelay) {
        el.style.transitionDelay = (i % 5) * 0.07 + 's';
      }
      ioReveal.observe(el);
    });

  /* ---- Stagger children ---- */
  const ioStagger = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        [...e.target.children].forEach((child, i) => {
          setTimeout(() => child.classList.add('in'), i * 90);
        });
        ioStagger.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.stagger').forEach(el => ioStagger.observe(el));

  /* ---- Split text for section titles (text-node-safe) ---- */
  function splitText(el) {
    if (el.dataset.split) return;
    el.dataset.split = '1';
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) textNodes.push(node);
    textNodes.forEach(tn => {
      const frag = document.createDocumentFragment();
      for (const ch of tn.textContent) {
        if (/\s/.test(ch)) {
          frag.appendChild(document.createTextNode(ch));
        } else {
          const outer = document.createElement('span');
          outer.className = 'split-char';
          const inner = document.createElement('span');
          inner.className = 'split-char-inner';
          inner.textContent = ch;
          outer.appendChild(inner);
          frag.appendChild(outer);
        }
      }
      tn.parentNode.replaceChild(frag, tn);
    });
  }

  const ioSplit = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      splitText(e.target);
      e.target.querySelectorAll('.split-char-inner')
        .forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 26));
      ioSplit.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.section-title').forEach(el => ioSplit.observe(el));

  /* ---- Counter animation ---- */
  function animCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const dur = 1800;
    function step(now) {
      const t = Math.min((now - start) / dur, 1);
      const e = t < .5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      el.textContent = Math.floor(e * target) + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const ioCount = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { animCount(e.target); ioCount.unobserve(e.target); }
    });
  }, { threshold: .5 });
  document.querySelectorAll('.h-stat-num').forEach(el => ioCount.observe(el));

  /* ---- Timeline progress line ---- */
  const tlLine = document.querySelector('.tl-line');
  const tlWrap = document.querySelector('.timeline');
  if (tlLine && tlWrap) {
    function updateTlLine() {
      const rect = tlWrap.getBoundingClientRect();
      const visible = Math.min(window.innerHeight, rect.bottom) - Math.max(0, rect.top);
      const pct = Math.max(0, Math.min(1, visible / rect.height));
      tlLine.style.height = (pct * 100) + '%';
    }
    window.addEventListener('scroll', updateTlLine, { passive: true });
    updateTlLine();
  }

  /* ---- Parallax: beyond images ---- */
  const beyondImgs = document.querySelectorAll('.beyond-img-wrap img');
  function updateParallax() {
    beyondImgs.forEach(img => {
      const wrap = img.closest('.beyond-img-wrap');
      const rect = wrap.getBoundingClientRect();
      const relY = (rect.top + rect.height / 2 - window.innerHeight / 2) * 0.14;
      img.style.transform = `translateY(${relY}px)`;
    });
  }
  if (beyondImgs.length) {
    window.addEventListener('scroll', updateParallax, { passive: true });
    updateParallax();
  }

  /* ---- 3D card tilt ---- */
  document.querySelectorAll('.proj-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const rx = -((e.clientY - rect.top  - rect.height / 2) / 22);
      const ry =   (e.clientX - rect.left - rect.width  / 2) / 22;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0) rotateY(0)';
    });
  });

  /* ---- Active nav link ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const ioNav = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const link = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => ioNav.observe(s));

})();
