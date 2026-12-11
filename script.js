/* ==========================================================================
   KATHIRAVAN.V — COMPLETE TEMPLATE INTERACTIVITY
   ========================================================================== */

(() => {
  'use strict';

  const header = document.getElementById('header');
  const navItems = document.querySelectorAll('.nav-pill .nav-item');
  const sections = document.querySelectorAll('main section[id]');
  const backToTop = document.getElementById('backToTop');

  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-cta');

  const serviceTabs = document.querySelectorAll('.service-tab');
  const serviceCatTitle = document.getElementById('serviceCatTitle');
  const serviceCatDesc = document.getElementById('serviceCatDesc');
  const servicesTrack = document.getElementById('servicesTrack');
  const servicePrev = document.getElementById('servicePrev');
  const serviceNext = document.getElementById('serviceNext');

  const quoteCards = document.querySelectorAll('.quote-card');
  const quoteDots = document.querySelectorAll('#quoteDots .c-dot');
  const quotePrev = document.getElementById('quotePrev');
  const quoteNext = document.getElementById('quoteNext');

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyBtnText = document.getElementById('copyBtnText');
  const toast = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');

  const projectModal = document.getElementById('projectModal');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');
  const modalLiveLink = document.getElementById('modalLiveLink');
  const modalLiveText = document.getElementById('modalLiveText');
  const modalRepoLink = document.getElementById('modalRepoLink');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const openProjectBtns = document.querySelectorAll('.open-project-modal');

  const yearEl = document.getElementById('currentYear');
  const scrollProgress = document.getElementById('scrollProgress');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* 1. Sticky Header, Scroll Progress & Active Section Nav */
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 24);
    backToTop?.classList.toggle('visible', y > 420);

    if (scrollProgress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }

    let activeId = 'hero';
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 140) {
        activeId = sec.id;
      }
    });
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 24) {
      activeId = 'contact';
    }

    navItems.forEach((item) => {
      item.classList.toggle('active', item.dataset.nav === activeId);
    });
  };

  navItems.forEach((item) => {
    item.addEventListener('click', () => {
      navItems.forEach((n) => n.classList.toggle('active', n === item));
    });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* 2. Mobile Drawer */
  const setDrawer = (open) => {
    mobileDrawer?.classList.toggle('open', open);
    mobileDrawer?.setAttribute('aria-hidden', String(!open));
    mobileToggle?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  mobileToggle?.addEventListener('click', () => setDrawer(true));
  drawerClose?.addEventListener('click', () => setDrawer(false));
  drawerLinks.forEach((l) => l.addEventListener('click', () => setDrawer(false)));

  /* 3. Services / Skills Tabs & Carousel with Tech Logos */
  const techLogos = {
    HTML5: `<svg viewBox="0 0 128 128" aria-hidden="true"><path fill="#E44D26" d="M19 114L9 14h110l-10 100-45 13z"/><path fill="#F16529" d="M64 117l36-10 8-85H64z"/><path fill="#EBEBEB" d="M64 52H45l-1-13h20V26H31l3 39h30zm0 34h-1l-14-4-1-10H35l2 20 27 8h1z"/><path fill="#FFF" d="M64 52v13h17l-2 17-15 4v14l27-8 3-40zm0-26v13h32l1-13z"/></svg>`,
    CSS3: `<svg viewBox="0 0 128 128" aria-hidden="true"><path fill="#1572B6" d="M19 114L9 14h110l-10 100-45 13z"/><path fill="#33A9DC" d="M64 117l36-10 8-85H64z"/><path fill="#FFF" d="M64 52h18l1-13H64V26h33l-3 40H64zm0 34v14l27-8 3-26H64v13h16l-1 13z"/><path fill="#EBEBEB" d="M64 52v13H46l-1-13zm0-26v13H32l-1-13zm0 60v14l-27-8-2-20h13l1 10z"/></svg>`,
    JavaScript: `<svg viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" rx="18" fill="#F7DF1E"/><path fill="#000" d="M88 99c2 4 6 7 12 7 5 0 9-3 9-7 0-5-4-7-10-9l-3-1c-10-4-17-9-17-21 0-10 8-18 20-18 9 0 15 3 19 11l-11 7c-2-4-5-6-8-6s-6 2-6 6c0 4 2 6 8 9l3 1c12 5 19 10 19 22 0 13-10 20-23 20-13 0-21-6-25-14zm-37 1c2 4 4 6 8 6 4 0 7-2 7-9V50h14v47c0 14-8 21-20 21-11 0-17-6-20-13z"/></svg>`,
    Bootstrap: `<svg viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" rx="24" fill="#7952B3"/><path fill="#FFF" d="M44 30h27c14 0 22 7 22 17 0 7-4 13-11 15v1c9 2 14 8 14 17 0 12-9 19-24 19H44zm14 28h12c7 0 11-3 11-9s-4-9-11-9H58zm0 30h13c8 0 12-4 12-10s-4-10-12-10H58z"/></svg>`,
    Angular: `<svg viewBox="0 0 128 128" aria-hidden="true"><path fill="#DD0031" d="M64 10L14 28l8 68 42 23 42-23 8-68z"/><path fill="#C3002F" d="M64 10v109l42-23 8-68z"/><path fill="#FFF" d="M64 24L32 95h12l6-16h28l6 16h12zm10 44H54l10-24z"/></svg>`,
    'Node.js': `<svg viewBox="0 0 128 128" aria-hidden="true"><path fill="#539E43" d="M64 8l50 29v54L64 120 14 91V37z"/><path fill="#FFF" d="M64 38c-14 0-25 11-25 26s11 26 25 26 25-11 25-26-11-26-25-26zm0 40c-8 0-14-6-14-14s6-14 14-14 14 6 14 14-6 14-14 14z"/></svg>`,
    Java: `<svg viewBox="0 0 128 128" aria-hidden="true"><path fill="#F89820" d="M52 20c8 10-10 16-2 27-14-9-4-20 2-27zm18 4c10 12-12 20-2 31-16-10-6-23 2-31z"/><path fill="#5382A1" d="M36 66h46v14c0 12-10 20-23 20s-23-8-23-20zm46 4h9c7 0 12 4 12 10s-5 10-12 10h-9v-6h8c3 0 6-2 6-4s-3-4-6-4h-8zm-54 36h64v8H28z"/></svg>`,
    'DOT NET': `<svg viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" rx="20" fill="#512BD4"/><text x="64" y="76" text-anchor="middle" fill="#FFF" font-family="Arial,sans-serif" font-weight="800" font-size="38">.NET</text></svg>`,
    MongoDB: `<svg viewBox="0 0 128 128" aria-hidden="true"><path fill="#47A248" d="M64 12c-2 8-26 30-26 58 0 22 14 36 24 41l2 9 2-9c10-5 24-19 24-41 0-28-24-50-26-58z"/><path fill="#B8E986" d="M64 12v99c10-5 24-19 24-41 0-28-24-50-26-58z" opacity=".35"/></svg>`,
    NoSQL: `<svg viewBox="0 0 128 128" aria-hidden="true"><ellipse cx="64" cy="30" rx="40" ry="14" fill="#A855F7"/><path fill="#7E22CE" d="M24 30v26c0 8 18 14 40 14s40-6 40-14V30c0 8-18 14-40 14S24 38 24 30z"/><path fill="#581C87" d="M24 62v26c0 8 18 14 40 14s40-6 40-14V62c0 8-18 14-40 14S24 70 24 62z"/><ellipse cx="64" cy="30" rx="40" ry="14" fill="#D8B4FE" opacity=".65"/></svg>`,
  };

  const skillCategories = {
    frontend: {
      title: 'FRONTEND<br />DEVELOPMENT',
      desc: 'Strong core foundation in modern frontend technologies, responsive layout architecture, and interactive UI development.',
      cards: [
        { name: 'HTML5', pct: '100%', sub: 'Semantic structure & accessible markup', learning: false },
        { name: 'CSS3', pct: '100%', sub: 'Responsive Flexbox, Grid & modern UI styling', learning: false },
        { name: 'JavaScript', pct: '100%', sub: 'Interactive DOM logic & modern ES6+ patterns', learning: false },
        { name: 'Bootstrap', pct: '100%', sub: 'Rapid responsive components & grid systems', learning: false },
        { name: 'Angular', pct: '100%', sub: 'Structured single-page frontend applications', learning: false },
      ],
    },
    backend: {
      title: 'BACKEND<br />FOUNDATIONS',
      desc: 'Actively growing server-side fundamentals through hands-on practice and full-stack project exploration.',
      cards: [
        { name: 'Node.js', pct: '18%', sub: 'JavaScript runtime & REST API fundamentals', learning: true },
        { name: 'Java', pct: '12%', sub: 'Object-oriented programming & backend basics', learning: true },
        { name: 'DOT NET', pct: '8%', sub: 'Exploring .NET web application architecture', learning: true },
      ],
    },
    database: {
      title: 'DATABASE<br />SYSTEMS',
      desc: 'Building familiarity with document-oriented storage and data modeling for full-stack web apps.',
      cards: [
        { name: 'MongoDB', pct: '15%', sub: 'Document collections & CRUD data workflows', learning: true },
        { name: 'NoSQL', pct: '10%', sub: 'Flexible schema design for modern web data', learning: true },
      ],
    },
  };

  const renderSkillCards = (key) => {
    const data = skillCategories[key];
    if (!data || !servicesTrack) return;

    if (serviceCatTitle) serviceCatTitle.innerHTML = data.title;
    if (serviceCatDesc) serviceCatDesc.textContent = data.desc;

    servicesTrack.innerHTML = data.cards
      .map(
        (card) => `
        <article class="skill-gradient-card ${card.learning ? 'is-learning' : ''}">
          <div class="skill-card-top">
            <span class="skill-pct-pill" data-target-pct="${card.pct}">0%</span>
            <a href="#contact" class="card-arrow-circle" aria-label="Discuss ${card.name}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </a>
          </div>
          <div class="skill-card-mid">
            <div class="skill-logo-badge">${techLogos[card.name] || ''}</div>
            <p class="skill-card-sub">${card.sub}</p>
            <div class="mini-progress-track"><div class="mini-progress-fill" data-width="${card.pct}"></div></div>
          </div>
          <h4 class="skill-card-title">${card.name}</h4>
        </article>
      `
      )
      .join('');

    requestAnimationFrame(() => {
      servicesTrack.querySelectorAll('.mini-progress-fill').forEach((bar) => {
        const w = bar.getAttribute('data-width');
        if (w) bar.style.width = w;
      });
      servicesTrack.querySelectorAll('.skill-pct-pill').forEach((pill) => {
        const raw = pill.getAttribute('data-target-pct') || '0%';
        const target = parseInt(raw, 10);
        if (Number.isNaN(target)) {
          pill.textContent = raw;
          return;
        }
        const duration = 700;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          pill.textContent = `${Math.round(target * eased)}%`;
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    });

    servicesTrack.parentElement?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  serviceTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      serviceTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
        const arrow = t.querySelector('.tab-arrow');
        if (arrow) arrow.remove();
      });
      const arrowSpan = document.createElement('span');
      arrowSpan.className = 'tab-arrow';
      arrowSpan.innerHTML = '&rarr; ';
      tab.prepend(arrowSpan);
      renderSkillCards(tab.dataset.tab || 'frontend');
    });
  });

  renderSkillCards('frontend');

  const viewport = document.querySelector('.services-cards-viewport');
  servicePrev?.addEventListener('click', () => {
    viewport?.scrollBy({ left: -270, behavior: 'smooth' });
  });
  serviceNext?.addEventListener('click', () => {
    viewport?.scrollBy({ left: 270, behavior: 'smooth' });
  });

  /* 4. Highlights Carousel */
  let activeQuote = 1;
  const setActiveQuote = (idx) => {
    if (!quoteCards.length) return;
    activeQuote = (idx + quoteCards.length) % quoteCards.length;
    quoteCards.forEach((c, i) => c.classList.toggle('active', i === activeQuote));
    quoteDots.forEach((d, i) => d.classList.toggle('active', i === activeQuote));
  };

  quotePrev?.addEventListener('click', () => setActiveQuote(activeQuote - 1));
  quoteNext?.addEventListener('click', () => setActiveQuote(activeQuote + 1));
  quoteDots.forEach((dot, i) => {
    dot.addEventListener('click', () => setActiveQuote(i));
  });

  /* 5. Project Detail Modal */
  const projectsData = {
    stb: {
      kicker: 'WEB APPLICATION CONCEPT • IN DEVELOPMENT',
      title: 'STB RECHARGE',
      desc: 'A web platform concept for set-top box customers to view account details, submit recharge requests, and track request status. Built with a focus on accessible forms and responsive layouts.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Web UI', 'Vercel'],
      liveUrl: 'https://stb-recharge-frontend.vercel.app/',
      liveText: 'Open Live Demo',
      repoUrl: 'https://github.com/Kathiravan-4344/stb-recharge-hub',
    },
    landing: {
      kicker: 'FRONTEND INTERFACE CONCEPT • PRACTICE PROJECT',
      title: 'Modern Landing Page',
      desc: 'A responsive landing page concept designed with clean typography, modern layouts, and clear calls to action. Built to explore responsive design hierarchies and conversion-focused UI components.',
      tags: ['HTML5', 'CSS3', 'Responsive Design', 'Vanilla JS'],
      liveUrl: 'https://github.com/Kathiravan-4344',
      liveText: 'Explore Code on GitHub',
      repoUrl: 'https://github.com/Kathiravan-4344',
    },
  };

  const closeModal = () => {
    projectModal?.classList.remove('open');
    projectModal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  openProjectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = projectsData[btn.dataset.project || 'stb'];
      if (!p) return;
      if (modalKicker) modalKicker.textContent = p.kicker;
      if (modalTitle) modalTitle.textContent = p.title;
      if (modalDesc) modalDesc.textContent = p.desc;
      if (modalTags) {
        modalTags.innerHTML = p.tags.map((t) => `<span>${t}</span>`).join('');
      }
      if (modalLiveLink) modalLiveLink.href = p.liveUrl;
      if (modalLiveText) modalLiveText.textContent = p.liveText;
      if (modalRepoLink) modalRepoLink.href = p.repoUrl;

      projectModal?.classList.add('open');
      projectModal?.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  modalCloseBtn?.addEventListener('click', closeModal);
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      setDrawer(false);
    }
  });

  /* 6. Copy Email Toast */
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
  };

  copyEmailBtn?.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email || 'kathiravan.v.141@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      if (copyBtnText) copyBtnText.textContent = 'Copied!';
      showToast('Email copied to clipboard!');
      setTimeout(() => {
        if (copyBtnText) copyBtnText.textContent = 'Copy Email';
      }, 2000);
    } catch {
      showToast(email);
    }
  });

  /* 7. Scroll Reveal & Cursor Spotlight Glow */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  document.addEventListener('pointermove', (e) => {
    const aura = document.getElementById('cursorAura');
    if (aura) {
      aura.style.opacity = '1';
      aura.style.transform = `translate3d(${e.clientX - 220}px, ${e.clientY - 220}px, 0)`;
    }

    const card = e.target.closest('.why-card, .skill-gradient-card, .quote-card');
    if (card) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      if (card.classList.contains('why-card') || card.classList.contains('skill-gradient-card')) {
        const rx = ((0.5 - y / rect.height) * 8).toFixed(2);
        const ry = ((x / rect.width - 0.5) * 8).toFixed(2);
        card.style.setProperty('--rx', `${rx}deg`);
        card.style.setProperty('--ry', `${ry}deg`);
      }
    }

    const heroStage = e.target.closest('.hero-stage');
    const heroFrame = document.querySelector('.hero-frame-wrap');
    if (heroStage && heroFrame) {
      const r = heroStage.getBoundingClientRect();
      const rx = ((0.5 - (e.clientY - r.top) / r.height) * 5).toFixed(2);
      const ry = (((e.clientX - r.left) / r.width - 0.5) * 6).toFixed(2);
      heroFrame.style.setProperty('--rx', `${rx}deg`);
      heroFrame.style.setProperty('--ry', `${ry}deg`);
    } else if (heroFrame) {
      heroFrame.style.setProperty('--rx', '0deg');
      heroFrame.style.setProperty('--ry', '0deg');
    }
  });

  document.querySelectorAll('.why-card').forEach((card) => {
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });

  if (servicesTrack) {
    servicesTrack.addEventListener('pointerout', (e) => {
      const card = e.target.closest('.skill-gradient-card');
      if (card && !card.contains(e.relatedTarget)) {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      }
    });
  }

  /* 8. Magnetic CTA Buttons */
  document.querySelectorAll('.btn-magenta, .btn-outline-pill').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = ((e.clientX - (rect.left + rect.width / 2)) * 0.22).toFixed(1);
      const dy = ((e.clientY - (rect.top + rect.height / 2)) * 0.22).toFixed(1);
      btn.style.setProperty('--tx', `${dx}px`);
      btn.style.setProperty('--ty', `${dy}px`);
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.setProperty('--tx', '0px');
      btn.style.setProperty('--ty', '0px');
    });
  });

  /* 9. Floating Bokeh Particle Canvas (Respects Reduced Motion) */
  const canvas = document.getElementById('particleCanvas');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random() * 2.2,
      vy: 0.22 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.22,
      alpha: 0.16 + Math.random() * 0.32,
      hue: Math.random() > 0.5 ? '217, 43, 255' : '168, 85, 247',
    }));

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const drawParticles = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(drawParticles);
    };
    requestAnimationFrame(drawParticles);
  }
})();
