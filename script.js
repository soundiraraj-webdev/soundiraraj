/**
 * Soundiraraj Moorthy — Digital Visiting Card
 * Premium Vanilla JS Interactions
 */

(function () {
  'use strict';

  // ─── PRELOADER ───────────────────────────────────────────────────────────────
  window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    setTimeout(() => {
      preloader.classList.add('loaded');
      setTimeout(() => preloader.remove(), 700);
    }, 800);
  });

  // ─── STICKY HEADER ───────────────────────────────────────────────────────────
  const header = document.getElementById('siteHeader');

  const handleHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 60);
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // ─── MOBILE NAV TOGGLE ───────────────────────────────────────────────────────
  const navToggle = document.getElementById('navToggle');
  const mainNav   = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on nav link click
    mainNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ─── SCROLL TO TOP ───────────────────────────────────────────────────────────
  const scrollTopBtn = document.getElementById('scrollTop');

  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ─── ACTIVE NAV LINK (Intersection Observer) ─────────────────────────────────
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  if (sections.length && navLinks.length) {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
              const href = link.getAttribute('href')?.replace('#', '');
              link.classList.toggle('active', href === id);
            });
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '-20% 0px -60% 0px'
      }
    );

    sections.forEach(s => activeObserver.observe(s));
  }

  // ─── SCROLL REVEAL (Intersection Observer) ────────────────────────────────────
  const revealEls = document.querySelectorAll(
    '.anim-fade-up, .anim-fade-left, .anim-fade-right, .anim-words, .anim-chars, .skill-category'
  );

  if (revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            // Animate skill bars when skill-category enters view
            if (entry.target.classList.contains('skill-category')) {
              entry.target.classList.add('in-view');
            }
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
      }
    );

    revealEls.forEach(el => revealObserver.observe(el));
  }

  // ─── HERO TITLE CHAR ANIMATION ───────────────────────────────────────────────
  // Split hero heading characters for staggered reveal
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    // We animate via CSS on page load directly since it's above fold
    setTimeout(() => {
      heroTitle.classList.add('in-view');
    }, 600);
  }

  // Force above-fold elements visible on load
  document.querySelectorAll('.hero-section .anim-fade-left,  .hero-section .anim-fade-up').forEach((el, i) => {
    setTimeout(() => el.classList.add('in-view'), 400 + i * 150);
  });

  // ─── SMOOTH SCROLL FOR ANCHOR LINKS ──────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const headerH = header ? header.offsetHeight : 80;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 20;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ─── CODE DASHBOARD ANIMATION ────────────────────────────────────────────────
  // Animated typing cursor effect in code viewer
  const codeLines = document.querySelectorAll('.code-line');
  if (codeLines.length) {
    const revealCodeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            codeLines.forEach((line, i) => {
              line.style.opacity = '0';
              line.style.transform = 'translateX(-8px)';
              line.style.transition = `opacity 0.4s ease, transform 0.4s ease`;
              line.style.transitionDelay = `${i * 0.06}s`;
              setTimeout(() => {
                line.style.opacity = '1';
                line.style.transform = 'translateX(0)';
              }, 300 + i * 60);
            });
            revealCodeObserver.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    const dashboard = document.querySelector('.code-dashboard');
    if (dashboard) revealCodeObserver.observe(dashboard);
  }

  // ─── SERVICE CARDS — stagger reveal on hover parent ──────────────────────────
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    // Subtle tilt on mousemove
    card.addEventListener('mousemove', (e) => {
      const rect  = card.getBoundingClientRect();
      const centX = rect.left + rect.width  / 2;
      const centY = rect.top  + rect.height / 2;
      const rotX  = ((e.clientY - centY) / rect.height) * -6;
      const rotY  = ((e.clientX - centX) / rect.width)  *  6;
      card.style.transform     = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(4px)`;
      card.style.transition    = 'transform 0.1s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform  = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0)';
      card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    });
  });

  // ─── WORK ITEMS — parallax image shift on hover ──────────────────────────────
  document.querySelectorAll('.work-item').forEach(item => {
    const img = item.querySelector('.work-img');
    if (!img) return;

    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width  / 2) / rect.width;
      const y = (e.clientY - rect.top  - rect.height / 2) / rect.height;
      img.style.transform    = `scale(1.08) translate(${x * -12}px, ${y * -12}px)`;
      img.style.transition   = 'transform 0.1s ease';
    });
    item.addEventListener('mouseleave', () => {
      img.style.transform  = 'scale(1)';
      img.style.transition = 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)';
    });
  });

  // ─── MAGNETIC BUTTONS ────────────────────────────────────────────────────────
  const magnetBtns = document.querySelectorAll('.btn-pill, .btn-circle');

  magnetBtns.forEach(btn => {
    let rafId = null;
    let mx = 0, my = 0;

    const update = () => {
      const rect   = btn.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = mx - cx;
      const dy     = my - cy;
      const dist   = Math.hypot(dx, dy);
      const radius = 90;

      if (dist < radius) {
        const pull  = (1 - dist / radius) * 0.45;
        const tx    = dx * pull;
        const ty    = dy * pull;
        btn.style.transform  = `translate(${tx}px, ${ty}px)`;
        btn.style.transition = 'transform 0.15s ease';
      } else {
        btn.style.transform  = 'translate(0,0)';
        btn.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
      }
      rafId = null;
    };

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(update);
    });

    btn.addEventListener('mouseleave', () => {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      btn.style.transform  = 'translate(0,0)';
      btn.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
    });
  });

  // Testimonial track — CSS grid layout handles all sizing; no JS needed.

  // ─── MARQUEE PAUSE ON HOVER ───────────────────────────────────────────────────
  const marqueeContent = document.querySelector('.marquee-content');
  if (marqueeContent) {
    const marqueeSection = marqueeContent.closest('.marquee-section');
    if (marqueeSection) {
      marqueeSection.addEventListener('mouseenter', () => {
        marqueeContent.style.animationPlayState = 'paused';
      });
      marqueeSection.addEventListener('mouseleave', () => {
        marqueeContent.style.animationPlayState = 'running';
      });
    }
  }

  // ─── EXPERIENCE RINGS PARALLAX ───────────────────────────────────────────────
  const rings = document.querySelectorAll('.exp-ring');
  if (rings.length) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      rings.forEach((ring, i) => {
        const speed  = (i + 1) * 0.015;
        const rotate = scrolled * speed;
        // Apply additional rotation on scroll on top of CSS animation
        ring.style.setProperty('--extra-rot', `${rotate}deg`);
      });
    }, { passive: true });
  }

  // ─── HEADER CTA — Hide on mobile when nav opens ──────────────────────────────
  const headerCta = document.querySelector('.header-cta .btn-pill');
  if (navToggle && headerCta) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.contains('open');
      headerCta.style.opacity    = isOpen ? '0' : '1';
      headerCta.style.pointerEvents = isOpen ? 'none' : 'auto';
    });
  }

  // ─── COUNTER ANIMATION ───────────────────────────────────────────────────────
  // Animate the numbers in stat/feature titles when they enter view
  const counterEls = document.querySelectorAll('.feature-title span');

  const animateCounter = (el) => {
    const text  = el.textContent.trim();
    const match = text.match(/^(\d+)(\+?)(.*)$/);
    if (!match) return;

    const end    = parseInt(match[1], 10);
    const suffix = match[2] + match[3];
    const dur    = 1500;
    const start  = Date.now();

    const tick = () => {
      const elapsed  = Date.now() - start;
      const progress = Math.min(elapsed / dur, 1);
      // Ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * end) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    tick();
  };

  if (counterEls.length) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counterEls.forEach(el => counterObserver.observe(el));
  }

  // ─── SKILL BARS via IntersectionObserver ─────────────────────────────────────
  // Already handled by `.skill-category.in-view .sk-bar span` CSS
  // But ensure observer fires for skill categories specifically
  document.querySelectorAll('.skill-category').forEach(card => {
    const skillObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    skillObserver.observe(card);
  });

  // ─── CODE SIDEBAR — Active File Switcher ──────────────────────────────────────
  const csItems = document.querySelectorAll('.cs-item');
  csItems.forEach(item => {
    item.addEventListener('click', () => {
      csItems.forEach(i => i.classList.remove('cs-active'));
      item.classList.add('cs-active');
    });
  });

  // ─── PERFORMANCE: Passive Event Listeners Summary ─────────────────────────────
  // All scroll listeners use { passive: true }
  // All animation updates use requestAnimationFrame
  // IntersectionObserver used for all reveal triggers (no scroll polling)

  // ─── HERO PARTICLE NETWORK ───────────────────────────────────────────────────
  (function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      canvas.style.display = 'none';
      return;
    }

    const ctx = canvas.getContext('2d');
    let W = 0, H = 0;
    let nodes = [], pulses = [];
    let frameCount = 0;
    let mx = -9999, my = -9999;
    let lastA = null, lastB = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeNode() {
      return {
        x:  Math.random() * W,
        y:  Math.random() * H,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r:  Math.random() * 1.2 + 0.45,
        a:  Math.random() * 0.3 + 0.15
      };
    }

    function initNodes() {
      const count = window.innerWidth < 768 ? 28 : 55;
      nodes  = Array.from({ length: count }, makeNode);
      pulses = [];
    }

    function updateNode(n) {
      // Mouse repulsion
      const dx = n.x - mx, dy = n.y - my;
      const dist = Math.hypot(dx, dy);
      if (dist > 0 && dist < 115) {
        const f = ((115 - dist) / 115) * 0.38;
        n.vx += (dx / dist) * f;
        n.vy += (dy / dist) * f;
      }
      // Speed cap
      const spd = Math.hypot(n.vx, n.vy);
      if (spd > 1.1) { n.vx = (n.vx / spd) * 1.1; n.vy = (n.vy / spd) * 1.1; }
      n.x += n.vx;
      n.y += n.vy;
      // Soft wrap
      if (n.x < -8) n.x = W + 8;
      else if (n.x > W + 8) n.x = -8;
      if (n.y < -8) n.y = H + 8;
      else if (n.y > H + 8) n.y = -8;
    }

    function drawNode(n) {
      // Soft glow halo
      const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5);
      grd.addColorStop(0, `rgba(250,204,21,${n.a * 0.9})`);
      grd.addColorStop(1, 'rgba(234,179,8,0)');
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
      // Crisp core dot
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(254,240,138,${n.a + 0.3})`;
      ctx.fill();
    }

    function loop() {
      frameCount++;
      ctx.clearRect(0, 0, W, H);

      const DIST    = window.innerWidth < 768 ? 110 : 152;
      const DIST_SQ = DIST * DIST;

      nodes.forEach(updateNode);

      // Draw connection lines
      lastA = null; lastB = null;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const sq = dx * dx + dy * dy;
          if (sq < DIST_SQ) {
            const d     = Math.sqrt(sq);
            const alpha = (1 - d / DIST) * 0.18;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(234,179,8,${alpha})`;
            ctx.lineWidth   = 0.55;
            ctx.stroke();
            // Stochastically track one connection for pulse spawning
            if (Math.random() < 0.08) { lastA = a; lastB = b; }
          }
        }
      }

      // Spawn a data-stream pulse on a random connection
      if (frameCount % 55 === 0 && lastA && pulses.length < 10) {
        pulses.push({ ax: lastA.x, ay: lastA.y, bx: lastB.x, by: lastB.y, t: 0 });
      }

      // Animate pulses
      pulses = pulses.filter(p => {
        p.t += 0.016;
        if (p.t >= 1) return false;
        const x    = p.ax + (p.bx - p.ax) * p.t;
        const y    = p.ay + (p.by - p.ay) * p.t;
        const fade = Math.sin(p.t * Math.PI);
        const g    = ctx.createRadialGradient(x, y, 0, x, y, 6);
        g.addColorStop(0,   `rgba(254,240,138,${0.92 * fade})`);
        g.addColorStop(0.5, `rgba(250,204,21,${0.45 * fade})`);
        g.addColorStop(1,   'rgba(234,179,8,0)');
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
        return true;
      });

      // Draw nodes on top of lines
      nodes.forEach(drawNode);

      requestAnimationFrame(loop);
    }

    // Boot
    resize();
    initNodes();
    loop();

    // Mouse interaction inside hero section
    const heroEl = canvas.closest('.hero-section');
    if (heroEl) {
      heroEl.addEventListener('mousemove', e => {
        const r = heroEl.getBoundingClientRect();
        mx = e.clientX - r.left;
        my = e.clientY - r.top;
      }, { passive: true });
      heroEl.addEventListener('mouseleave', () => { mx = -9999; my = -9999; }, { passive: true });
    }

    // Debounced resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { resize(); initNodes(); }, 220);
    }, { passive: true });
  })();

  /* ─── TESTIMONIAL CAROUSEL ─── */
  (function initTestiCarousel() {
    var carousel = document.getElementById('testiCarousel');
    var track = document.getElementById('testiTrack');
    var prevBtn = document.getElementById('testiPrev');
    var nextBtn = document.getElementById('testiNext');
    if (!carousel || !track) return;

    var cards = Array.from(track.children);
    var total = cards.length;
    var current = 0;
    var timer;

    function visibleCount() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 640) return 2;
      return 1;
    }

    function maxIndex() { return total - visibleCount(); }

    function calcOffset(idx) {
      var vis = visibleCount();
      var gap = 24;
      var cardW = (carousel.offsetWidth - gap * (vis - 1)) / vis;
      return idx * (cardW + gap);
    }

    function goTo(idx) {
      var max = maxIndex();
      current = Math.max(0, Math.min(idx, max));
      track.style.transform = 'translateX(-' + calcOffset(current) + 'px)';
    }

    function next() { goTo(current >= maxIndex() ? 0 : current + 1); }
    function prev() { goTo(current <= 0 ? maxIndex() : current - 1); }

    function startAuto() { timer = setInterval(next, 4000); }
    function stopAuto() { clearInterval(timer); }

    prevBtn && prevBtn.addEventListener('click', function () { prev(); stopAuto(); startAuto(); });
    nextBtn && nextBtn.addEventListener('click', function () { next(); stopAuto(); startAuto(); });

    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);

    /* Touch swipe */
    var touchX = 0;
    carousel.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', function (e) {
      var dx = touchX - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 50) { dx > 0 ? next() : prev(); stopAuto(); startAuto(); }
    }, { passive: true });

    window.addEventListener('resize', function () {
      goTo(current);
    }, { passive: true });

    startAuto();
  })();

  // ─── Email Button — Copy address to clipboard with feedback ──────────────────
  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    const label = btn.querySelector('.co-label');
    const original = label.textContent;
    btn.addEventListener('click', function () {
      const email = btn.getAttribute('data-copy-email');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(function () {
          label.textContent = 'Copied!';
          setTimeout(function () { label.textContent = original; }, 2000);
        });
      }
    });
  });

  console.log('%cSoundiraraj Moorthy — Executive Portfolio', 'color:#eab308; font-weight:800; font-size:14px;');
  console.log('%cBuilt with Vanilla HTML · CSS · JS — No frameworks', 'color:#999999; font-size:11px;');

})();
