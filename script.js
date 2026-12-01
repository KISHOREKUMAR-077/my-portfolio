/* ==========================================================================
   KISHORE KUMAR S — MONOCHROME PARTICLE PORTFOLIO
   Vanilla JavaScript (ES6+)
   ========================================================================== */

(() => {
  'use strict';

  /**
   * Optional live links configuration.
   * Populate these URLs when your repositories or hosted demos are published.
   */
  const PROJECT_LINKS = {
    githubProfile: '',
    mistroGithub: '',
    mistroLiveDemo: ''
  };

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = () => motionQuery.matches;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* --------------------------------------------------------------------------
     1. TOAST HELPER
     -------------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast-banner');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    toast.setAttribute('aria-hidden', 'false');

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
      toast.setAttribute('aria-hidden', 'true');
    }, 3200);
  }

  /* --------------------------------------------------------------------------
     2. STICKY NAVIGATION, ACTIVE SECTION HIGHLIGHT & MOBILE DRAWER
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const header = $('#site-header');
    const hamburgerBtn = $('#hamburger-btn');
    const mobileDrawer = $('#mobile-drawer');
    const mobileCloseBtn = $('#mobile-close-btn');
    const mobileBackdrop = $('#mobile-drawer-backdrop');
    const navLinks = $$('.nav-link');
    const mobileLinks = $$('.mobile-nav-link');
    const trackedSections = ['home', 'about', 'education', 'skills', 'projects', 'certifications', 'achievements', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const onScrollHeader = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScrollHeader, { passive: true });
    onScrollHeader();

    const setActiveNav = (sectionId) => {
      [...navLinks, ...mobileLinks].forEach((link) => {
        link.classList.toggle('active', link.dataset.section === sectionId);
      });
    };

    if ('IntersectionObserver' in window && trackedSections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.id);
            }
          });
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
      );
      trackedSections.forEach((sec) => observer.observe(sec));
    }

    const openDrawer = () => {
      if (!mobileDrawer || !hamburgerBtn) return;
      mobileDrawer.classList.add('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('drawer-open');
      mobileCloseBtn?.focus();
    };

    const closeDrawer = () => {
      if (!mobileDrawer || !hamburgerBtn) return;
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('drawer-open');
    };

    hamburgerBtn?.addEventListener('click', openDrawer);
    mobileCloseBtn?.addEventListener('click', closeDrawer);
    mobileBackdrop?.addEventListener('click', closeDrawer);
    mobileLinks.forEach((link) => link.addEventListener('click', closeDrawer));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer?.classList.contains('is-open')) {
        closeDrawer();
        hamburgerBtn?.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. MONOCHROME AMBIENT PARTICLES & HERO PORTRAIT PARTICLES
     -------------------------------------------------------------------------- */
  function initParticles() {
    const bgCanvas = $('#particle-canvas');
    if (bgCanvas) {
      const ctx = bgCanvas.getContext('2d');
      if (ctx) {
        let width = 0;
        let height = 0;
        let dpr = 1;
        let particles = [];

        const buildParticles = () => {
          const count = Math.min(55, Math.max(22, Math.floor((width * height) / 28000)));
          particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 1.4 + 0.5,
            vx: (Math.random() - 0.5) * 0.18,
            vy: (Math.random() - 0.5) * 0.18,
            alpha: Math.random() * 0.35 + 0.12
          }));
        };

        const resizeBg = () => {
          width = window.innerWidth;
          height = window.innerHeight;
          dpr = Math.min(window.devicePixelRatio || 1, 2);
          bgCanvas.width = Math.floor(width * dpr);
          bgCanvas.height = Math.floor(height * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          buildParticles();
        };

        resizeBg();
        window.addEventListener('resize', resizeBg);

        const renderBg = () => {
          ctx.clearRect(0, 0, width, height);
          for (const p of particles) {
            if (!prefersReducedMotion()) {
              p.x += p.vx;
              p.y += p.vy;
              if (p.x < -8) p.x = width + 8;
              if (p.x > width + 8) p.x = -8;
              if (p.y < -8) p.y = height + 8;
              if (p.y > height + 8) p.y = -8;
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
            ctx.fill();
          }
          if (!prefersReducedMotion()) {
            window.requestAnimationFrame(renderBg);
          }
        };
        renderBg();
      }
    }

    // Subtle floating particles surrounding the hero section & particle-human portrait
    const portraitCanvas = $('#portrait-particles');
    if (portraitCanvas) {
      const pCtx = portraitCanvas.getContext('2d');
      if (pCtx) {
        let pw = 0;
        let ph = 0;
        let pDpr = 1;
        let auraDots = [];
        let tick = 0;

        const initAuraDots = () => {
          auraDots = Array.from({ length: 44 }, () => {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 0.22 + 0.06;
            return {
              x: Math.random() * pw,
              y: Math.random() * ph,
              r: Math.random() * 1.6 + 0.45,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - 0.05,
              baseAlpha: Math.random() * 0.48 + 0.14,
              phase: Math.random() * Math.PI * 2,
              swayAmp: Math.random() * 0.14 + 0.04,
              glow: Math.random() > 0.7
            };
          });
        };

        const resizePortrait = () => {
          const rect = portraitCanvas.getBoundingClientRect();
          pw = Math.max(1, rect.width);
          ph = Math.max(1, rect.height);
          pDpr = Math.min(window.devicePixelRatio || 1, 2);
          portraitCanvas.width = Math.floor(pw * pDpr);
          portraitCanvas.height = Math.floor(ph * pDpr);
          pCtx.setTransform(pDpr, 0, 0, pDpr, 0, 0);
          initAuraDots();
        };

        resizePortrait();
        window.addEventListener('resize', resizePortrait);

        const renderPortraitDots = () => {
          pCtx.clearRect(0, 0, pw, ph);
          tick += 0.015;
          for (const d of auraDots) {
            if (!prefersReducedMotion()) {
              d.x += d.vx + Math.sin(tick + d.phase) * d.swayAmp;
              d.y += d.vy + Math.cos(tick * 0.8 + d.phase) * (d.swayAmp * 0.6);
              if (d.y < -8) d.y = ph + 8;
              if (d.y > ph + 8) d.y = -8;
              if (d.x < -8) d.x = pw + 8;
              if (d.x > pw + 8) d.x = -8;
            }
            const pulse = prefersReducedMotion() ? 1 : 0.78 + 0.22 * Math.sin(tick * 1.4 + d.phase);
            pCtx.save();
            if (d.glow) {
              pCtx.shadowColor = 'rgba(255, 255, 255, 0.65)';
              pCtx.shadowBlur = 6;
            }
            pCtx.beginPath();
            pCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            pCtx.fillStyle = `rgba(255, 255, 255, ${(d.baseAlpha * pulse).toFixed(3)})`;
            pCtx.fill();
            pCtx.restore();
          }
          if (!prefersReducedMotion()) {
            window.requestAnimationFrame(renderPortraitDots);
          }
        };
        renderPortraitDots();
      }
    }
  }

  /* --------------------------------------------------------------------------
     4. SCROLL REVEALS & EDUCATION TIMELINE PROGRESS
     -------------------------------------------------------------------------- */
  function initScrollReveals() {
    const reveals = $$('.reveal');
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    }

    const timeline = $('#education-timeline');
    const railGlow = $('#timeline-rail-glow');
    if (!timeline || !railGlow) return;

    const updateRail = () => {
      const rect = timeline.getBoundingClientRect();
      const targetLine = window.innerHeight * 0.72;
      const ratio = Math.min(1, Math.max(0, (targetLine - rect.top) / Math.max(1, rect.height)));
      railGlow.style.height = `${(ratio * 100).toFixed(1)}%`;
    };
    window.addEventListener('scroll', updateRail, { passive: true });
    updateRail();
  }

  /* --------------------------------------------------------------------------
     5. INTERACTIVE TECHNICAL SKILLS CATEGORY FILTER
     -------------------------------------------------------------------------- */
  function initSkillsFilter() {
    const filterButtons = $$('.filter-btn');
    const skillCards = $$('.skill-card');
    if (!filterButtons.length || !skillCards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.dataset.filter;

        filterButtons.forEach((item) => {
          const isActive = item === btn;
          item.classList.toggle('active', isActive);
          item.setAttribute('aria-selected', String(isActive));
        });

        skillCards.forEach((card) => {
          const matches = selected === 'all' || card.dataset.category === selected;
          card.classList.toggle('is-hidden', !matches);
          if (matches) {
            card.classList.add('is-visible');
          }
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. REUSABLE MODAL SYSTEM (MISTRO DEMO, CERTIFICATES & GITHUB LINKS)
     -------------------------------------------------------------------------- */
  function createModalController() {
    const modal = $('#portfolio-modal');
    const backdrop = $('#modal-backdrop');
    const closeBtn = $('#modal-close-btn');
    const kickerEl = $('#modal-kicker');
    const titleEl = $('#modal-title');
    const bodyEl = $('#modal-body');

    const open = ({ kicker, title, html }) => {
      if (!modal || !bodyEl) return;
      if (kickerEl) kickerEl.textContent = kicker;
      if (titleEl) titleEl.textContent = title;
      bodyEl.innerHTML = html;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      closeBtn?.focus();
    };

    const close = () => {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    };

    closeBtn?.addEventListener('click', close);
    backdrop?.addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
        close();
      }
    });

    return { open, close };
  }

  function initProjectAndCertificates(modal) {
    const MISTRO_MODULES = {
      browsing: {
        kicker: 'MODULE 01 // SERVICE BROWSING',
        title: 'Service Browsing & Verified Pros',
        desc: 'Responsive, mobile-first interface connecting homeowners with verified service professionals.'
      },
      booking: {
        kicker: 'MODULE 02 // BOOKING & SCHEDULING',
        title: 'Service Booking & Scheduling',
        desc: 'Core HTML, CSS, and JavaScript flows for selecting services, time slots, and confirming appointments.'
      },
      tracking: {
        kicker: 'MODULE 03 // JOB TRACKING',
        title: 'Interactive Job Tracking & Communication',
        desc: 'Real-time job milestone visibility paired with clear homeowner-to-professional communication.'
      },
      earnings: {
        kicker: 'MODULE 04 // EARNINGS & PROFILES',
        title: 'Earnings Management & Pro Profiles',
        desc: 'Dedicated verified professional profiles and transparent earnings management dashboards.'
      }
    };

    const moduleBtns = $$('[data-module]');
    const kickerEl = $('#mistro-module-kicker');
    const titleEl = $('#mistro-module-title');
    const descEl = $('#mistro-module-desc');

    moduleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mod = MISTRO_MODULES[btn.dataset.module];
        if (!mod) return;

        moduleBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });

        if (kickerEl) kickerEl.textContent = mod.kicker;
        if (titleEl) titleEl.textContent = mod.title;
        if (descEl) descEl.textContent = mod.desc;
      });
    });

    // GitHub Links (Hero, Project, Contact)
    const bindGithubLink = (anchorEl, url, labelText, setupTitle, configKey) => {
      if (!anchorEl) return;
      if (url) {
        anchorEl.setAttribute('href', url);
        anchorEl.setAttribute('target', '_blank');
        anchorEl.setAttribute('rel', 'noopener noreferrer');
        if (labelText) labelText.textContent = url.replace(/^https?:\/\//, '');
      } else {
        anchorEl.addEventListener('click', (e) => {
          e.preventDefault();
          modal.open({
            kicker: 'REPOSITORY CONFIGURATION',
            title: setupTitle,
            html: `
              <p>No GitHub URL was listed in <code>Resume.pdf</code> yet. Add your URL to <code>PROJECT_LINKS.${configKey}</code> inside <code>script.js</code> to enable direct navigation.</p>
              <div class="modal-box">
                <strong>Example in script.js</strong>
                <p><code>${configKey}: 'https://github.com/your-username'</code></p>
              </div>
            `
          });
        });
      }
    };

    bindGithubLink(
      $('#hero-github-link'),
      PROJECT_LINKS.githubProfile,
      null,
      'Connect Your GitHub Profile',
      'githubProfile'
    );
    bindGithubLink(
      $('#contact-github-link'),
      PROJECT_LINKS.githubProfile,
      $('#contact-github-value'),
      'Connect Your GitHub Profile',
      'githubProfile'
    );
    bindGithubLink(
      $('#mistro-github-btn'),
      PROJECT_LINKS.mistroGithub,
      null,
      'Connect Mistro GitHub Repository',
      'mistroGithub'
    );

    // Mistro Live Demo
    const mistroDemoBtn = $('#mistro-demo-btn');
    mistroDemoBtn?.addEventListener('click', () => {
      if (PROJECT_LINKS.mistroLiveDemo) {
        window.open(PROJECT_LINKS.mistroLiveDemo, '_blank', 'noopener,noreferrer');
        return;
      }

      modal.open({
        kicker: 'PROJECT WALKTHROUGH',
        title: 'Mistro — Smart Home Service Platform',
        html: `
          <p>Built with HTML, CSS, JavaScript, and Canva mockups as Frontend Developer and UI/UX Designer. Configure <code>PROJECT_LINKS.mistroLiveDemo</code> in <code>script.js</code> to link a deployed URL.</p>
          <div class="modal-grid">
            <div class="modal-box">
              <strong>Service Browsing</strong>
              <p>Mobile-first interface connecting homeowners with verified home service specialists.</p>
            </div>
            <div class="modal-box">
              <strong>Booking &amp; Scheduling</strong>
              <p>Structured scheduling workflows for selecting services and confirming bookings.</p>
            </div>
            <div class="modal-box">
              <strong>Job Tracking &amp; Chat</strong>
              <p>Interactive dashboards for live job tracking and user communication.</p>
            </div>
            <div class="modal-box">
              <strong>Earnings &amp; Profiles</strong>
              <p>Integrated verified professional profiles and earnings management views.</p>
            </div>
          </div>
        `
      });
    });

    // Certificate Gallery Viewer
    $$('.view-cert-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const title = btn.dataset.certTitle || 'Certificate';
        const issuer = btn.dataset.certIssuer || 'Verified Issuer';
        const imgSrc = btn.dataset.certImg || '';

        modal.open({
          kicker: `CERTIFICATION // ${issuer.toUpperCase()}`,
          title,
          html: `
            ${imgSrc ? `<img src="${imgSrc}" alt="${title} certificate preview" class="modal-cert-image" />` : ''}
            <p>Verified credential listed in Kishore Kumar S's resume, issued by <strong>${issuer}</strong>.</p>
            <div>
              <a href="Resume.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Resume PDF</a>
            </div>
          `
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     7. COPY BUTTONS & CONTACT FORM VALIDATION
     -------------------------------------------------------------------------- */
  function initCopyButtons() {
    $$('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.dataset.copy;
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          btn.textContent = 'Copied';
          showToast(`Copied: ${value}`);
          window.setTimeout(() => {
            btn.textContent = 'Copy';
          }, 1800);
        } catch (_) {
          showToast(`Copy manually: ${value}`);
        }
      });
    });
  }

  function initContactForm() {
    const form = $('#contact-form');
    const statusBox = $('#form-status');
    if (!form || !statusBox) return;

    const fields = {
      name: {
        input: $('#contact-name'),
        error: $('#error-name'),
        validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter at least 2 characters for your name.')
      },
      email: {
        input: $('#contact-email'),
        error: $('#error-email'),
        validate: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address.'
      },
      subject: {
        input: $('#contact-subject'),
        error: $('#error-subject'),
        validate: (v) => (v.trim().length >= 3 ? '' : 'Please enter a subject of at least 3 characters.')
      },
      message: {
        input: $('#contact-message'),
        error: $('#error-message'),
        validate: (v) => (v.trim().length >= 10 ? '' : 'Please enter a message of at least 10 characters.')
      }
    };

    const validateField = (key) => {
      const f = fields[key];
      if (!f || !f.input || !f.error) return true;
      const msg = f.validate(f.input.value);
      const group = f.input.closest('.field');
      f.error.textContent = msg;
      group?.classList.toggle('has-error', Boolean(msg));
      return !msg;
    };

    Object.keys(fields).forEach((key) => {
      fields[key].input?.addEventListener('blur', () => validateField(key));
      fields[key].input?.addEventListener('input', () => {
        if (fields[key].input.closest('.field')?.classList.contains('has-error')) {
          validateField(key);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      statusBox.className = 'form-status';
      statusBox.textContent = '';

      const isValid = Object.keys(fields).map(validateField).every(Boolean);
      if (!isValid) {
        statusBox.classList.add('is-error');
        statusBox.textContent = 'Please correct the highlighted fields above before continuing.';
        const firstBad = Object.values(fields).find((f) =>
          f.input?.closest('.field')?.classList.contains('has-error')
        );
        firstBad?.input?.focus();
        return;
      }

      const nameVal = fields.name.input.value.trim();
      const emailVal = fields.email.input.value.trim();
      const subjectVal = fields.subject.input.value.trim();
      const messageVal = fields.message.input.value.trim();

      const mailtoHref = `mailto:k44316021@gmail.com?subject=${encodeURIComponent(
        `[Portfolio] ${subjectVal}`
      )}&body=${encodeURIComponent(`From: ${nameVal} (${emailVal})\n\n${messageVal}`)}`;

      statusBox.classList.add('is-success');
      statusBox.innerHTML = `
        <div>Form validated. No backend mail server is connected to this static site, so please send via your email app below:</div>
        <a class="status-mailto-link" href="${mailtoHref}">Open prefilled email to k44316021@gmail.com →</a>
      `;

      showToast('Validation passed — email draft link ready.');
      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     BOOTSTRAP
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const modal = createModalController();
    initNavigation();
    initParticles();
    initScrollReveals();
    initSkillsFilter();
    initProjectAndCertificates(modal);
    initCopyButtons();
    initContactForm();
  });
})();
