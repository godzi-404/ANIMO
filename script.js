// Apply saved theme early to avoid flash
(function applySavedTheme(){
  try{
    // support both legacy 'site-theme' and new 'theme' keys; prefer 'theme'
    const saved = localStorage.getItem('theme') || localStorage.getItem('site-theme');
    if(saved === 'dark') {
      document.documentElement.classList.add('theme-dark');
      document.documentElement.dataset.theme = 'dark';
    } else if(saved === 'light') {
      document.documentElement.classList.remove('theme-dark');
      document.documentElement.dataset.theme = 'light';
    }
  }catch(e){/* ignore */}
})();

// ========== DOM READY ==========
document.addEventListener('DOMContentLoaded', function() {
  console.log('🎨 UI/UX Component Library Loaded!');

  initDropdowns();
  initTabs();
  initAccordions();

  // advanced tab concepts
  initAdvancedTabs();
  initAdvancedAccordions();

  // BUTTON DEMOS INIT
  initGradientHoverButton();
  initRippleButton();
  init3DButton();
  initLoadingButton();
  initInteractiveCards();
  initToggleConcepts();
  initProgressConcepts();
  initDropdownConcepts();
  initLayoutShell();

  // === SEARCH/FILTER LOGIC ===
  const searchInput = document.getElementById('search');
  if (searchInput) {
    // Search feature removed
  }
});

// Build component grids: wrap groups in component-card and assemble into component-grid
function buildComponentGrids(){
  document.querySelectorAll('.component-section').forEach(section => {
    // find immediate .component-group children
    const groups = Array.from(section.querySelectorAll(':scope > .component-group'));
    if(!groups.length) return;

    // create grid container
    const grid = document.createElement('div'); grid.className = 'component-grid';

    groups.forEach(g => {
      // skip if already a card
      if(g.classList.contains('component-card')) { grid.appendChild(g); return; }
      const hadReveal = g.classList.contains('reveal-on-scroll');
      const hadLeft = g.classList.contains('reveal-left');
      const card = document.createElement('div'); card.className = 'component-card';
      // transfer reveal classes from the group into the card so the card itself animates
      if(hadReveal) { card.classList.add('reveal-on-scroll'); g.classList.remove('reveal-on-scroll'); }
      if(hadLeft) { card.classList.add('reveal-left'); g.classList.remove('reveal-left'); }
      // move the group into the card
      g.parentNode.replaceChild(card, g);
      card.appendChild(g);
      grid.appendChild(card);
    });

    // no-op: signup demos removed

    // append the grid after the section title if not already inserted
    const existing = section.querySelector(':scope > .component-grid');
    if(!existing) {
      // find where to insert: after the section title
      const title = section.querySelector('.section-title');
      if(title && title.nextSibling) section.insertBefore(grid, title.nextSibling);
      else section.appendChild(grid);
    }
  });
}

// Signup demos removed — initSignupDemos() deleted

// run early so layout updates before component inits
document.addEventListener('DOMContentLoaded', function() { setTimeout(buildComponentGrids, 40); });

// Initialize microinteractions: scroll reveals and small hover enhancements
function initMicrointeractions(){
  // IntersectionObserver for reveal-on-scroll
  const revealEls = document.querySelectorAll('.reveal-on-scroll, .reveal-left');
  if(revealEls.length){
    const ro = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => {
        if(en.isIntersecting){
          en.target.classList.add('visible');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.3, rootMargin: '0px 0px -20px 0px' });
    revealEls.forEach(el => ro.observe(el));
  }

  // keyboard-friendly hover hint for sidebar links
  document.querySelectorAll('.sidebar-menu a').forEach(a => {
    a.addEventListener('focus', () => a.classList.add('focused'));
    a.addEventListener('blur', () => a.classList.remove('focused'));
    // small hover pulse for pointer users
    a.addEventListener('mouseenter', () => a.classList.add('hovered'));
    a.addEventListener('mouseleave', () => a.classList.remove('hovered'));
  });
}

// call microinteractions after other inits
document.addEventListener('DOMContentLoaded', function() { setTimeout(initMicrointeractions, 180); });

// Auto-annotate common elements to reveal on scroll across the site
function annotateRevealsSitewide(){
  // add fade-up reveals to main sections, demo areas, and cards
  document.querySelectorAll('.component-section, .demo-area, .card, .demo-card, .component-group').forEach(el => {
    if(!el.classList.contains('reveal-on-scroll')) el.classList.add('reveal-on-scroll');
  });

  // add left-reveal to headings and titles for a subtle stagger
  document.querySelectorAll('.section-title, .page-header h1, .component-group h3, .demo-card-title').forEach(h => {
    if(!h.classList.contains('reveal-left')) h.classList.add('reveal-left');
  });

  // small elements get a quick reveal-on-scroll as well
  document.querySelectorAll('.btn, .card-fold, .card-timelapse, .card-fragment').forEach(el => {
    if(!el.classList.contains('reveal-on-scroll')) el.classList.add('reveal-on-scroll');
  });
}

// run annotation early so observer picks them up
document.addEventListener('DOMContentLoaded', function() { annotateRevealsSitewide(); });

// ===== Dropdown Concepts Initialization =====
function initDropdownConcepts() {
  initFluidMorphDropdowns();
  initFloatingDropdowns();
  initIconTrailDropdowns();
  initStackDropdowns();
  initRevealDropdowns();
}

function closeAllDropdowns() {
  document.querySelectorAll('.dd-panel.show').forEach(p => {
    p.classList.remove('show');
    const btn = p.closest('[class^="dropdown"]').querySelector('.dd-toggle');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    p.setAttribute('aria-hidden', 'true');
  });
}

// 1) Fluid Morph Dropdown
function initFluidMorphDropdowns() {
  document.querySelectorAll('.dropdown-fluid').forEach(el => {
    const btn = el.querySelector('.dd-toggle');
    const panel = el.querySelector('.dd-panel');
    if (!btn || !panel) return;
    btn.addEventListener('click', (e) => {
      const open = panel.classList.toggle('show');
      btn.setAttribute('aria-expanded', String(open));
      panel.setAttribute('aria-hidden', String(!open));
      if (open) {
        // offset to center the panel relative to button
        panel.style.left = '0px';
      }
    });
  });
}

// 2) Floating Context Dropdown
function initFloatingDropdowns() {
  document.querySelectorAll('.dropdown-float').forEach(el => {
    const btn = el.querySelector('.dd-toggle');
    const panel = el.querySelector('.dd-panel');
    if (!btn || !panel) return;
    let mouseHandler;
    btn.addEventListener('click', (e) => {
      const open = panel.classList.toggle('show');
      btn.setAttribute('aria-expanded', String(open));
      panel.setAttribute('aria-hidden', String(!open));
      if (open) {
        // position panel near button but floating
        const rect = btn.getBoundingClientRect();
        panel.style.left = rect.width > 160 ? 'auto' : '0px';
        // follow cursor lightly while open
        mouseHandler = (ev) => {
          const dx = (ev.clientX - (rect.left + rect.width/2)) * 0.02;
          const dy = (ev.clientY - (rect.top + rect.height/2)) * 0.02;
          panel.style.transform = `translate(${dx}px, ${dy}px)`;
        };
        window.addEventListener('mousemove', mouseHandler);
      } else {
        panel.style.transform = '';
        window.removeEventListener('mousemove', mouseHandler);
      }
    });
  });
}

// 3) Icon Trail Dropdown
function initIconTrailDropdowns() {
  document.querySelectorAll('.dropdown-icons').forEach(el => {
    const btn = el.querySelector('.dd-toggle');
    const panel = el.querySelector('.dd-panel');
    if (!btn || !panel) return;
    btn.addEventListener('click', () => {
      const open = panel.classList.toggle('show');
      btn.setAttribute('aria-expanded', String(open));
      panel.setAttribute('aria-hidden', String(!open));
    });

    // enhance hover for trail effect - ensure icons have pointer events
    panel.querySelectorAll('.dd-item').forEach(item => {
      item.addEventListener('mouseenter', () => {
        const icon = item.querySelector('.item-icon');
        if (icon) icon.style.transform = 'translateX(8px) rotate(8deg)';
      });
      item.addEventListener('mouseleave', () => {
        const icon = item.querySelector('.item-icon');
        if (icon) icon.style.transform = '';
      });
    });
  });
}

// 4) Layered Stack Dropdown
function initStackDropdowns() {
  document.querySelectorAll('.dropdown-stack').forEach(el => {
    const btn = el.querySelector('.dd-toggle');
    const panel = el.querySelector('.dd-panel');
    if (!btn || !panel) return;
    btn.addEventListener('click', () => {
      const open = panel.classList.toggle('show');
      btn.setAttribute('aria-expanded', String(open));
      panel.setAttribute('aria-hidden', String(!open));
    });
    // when hovering an item bring it to front
    panel.querySelectorAll('.dd-item').forEach((it, idx) => {
      it.addEventListener('mouseenter', () => {
        panel.querySelectorAll('.dd-item').forEach(i => i.style.zIndex = '1');
        it.style.zIndex = '99';
        it.style.transform = 'translateX(8px) translateZ(18px) scale(1.02)';
      });
      it.addEventListener('mouseleave', () => {
        it.style.zIndex = '';
        it.style.transform = '';
      });
      it.addEventListener('click', () => {
        // pop to front effect
        it.style.transition = 'transform .28s ease, box-shadow .28s';
        it.style.transform = 'translateZ(30px) translateX(6px)';
        setTimeout(() => {
          it.style.transform = '';
          closeAllDropdowns();
        }, 420);
      });
    });
  });
}

// 5) Progressive Reveal Dropdown
function initRevealDropdowns() {
  document.querySelectorAll('.dropdown-reveal').forEach(el => {
    const btn = el.querySelector('.dd-toggle');
    const panel = el.querySelector('.dd-panel');
    if (!btn || !panel) return;
    btn.addEventListener('click', () => {
      const open = panel.classList.toggle('show');
      btn.setAttribute('aria-expanded', String(open));
      panel.setAttribute('aria-hidden', String(!open));
      if (open) {
        // ensure staggered transition by toggling show class (CSS handles delays)
      }
    });
  });
}

// close dropdowns when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown-fluid') && !e.target.closest('.dropdown-float') && !e.target.closest('.dropdown-icons') && !e.target.closest('.dropdown-stack') && !e.target.closest('.dropdown-reveal')) {
    closeAllDropdowns();
  }
});

// ========== PROGRESS CONCEPTS ==========
function initProgressConcepts() {
  initEcosystemBar();
  initHorizonBar();
  initParticleTrailBar();
  initJourneyBar();
  initLiquidEnergyBar();
  initSegmentedBar();
  initWaveBar();
  initStepperBar();
  initRadialBar();
  initIconBar();
}

// Segmented Milestone Bar
function initSegmentedBar() {
  document.querySelectorAll('.progress-segmented').forEach(wrap => {
    const segs = Array.from(wrap.querySelectorAll('.segment'));
    let pct = parseInt(wrap.getAttribute('data-progress') || '0', 10);
    function render() {
      // each segment has a data-value threshold
      segs.forEach(s => {
        const val = parseInt(s.getAttribute('data-value'), 10);
        const fill = s.querySelector('::after');
        if (pct >= val) {
          s.classList.add('completed');
          // set pseudo width via inline style on a child element exists? use style.setProperty on dataset
          s.style.setProperty('--fill', '100%');
          s.classList.add('pulse');
          setTimeout(() => s.classList.remove('pulse'), 900);
          // visually fill by adjusting a child overlay if present
          const after = s.querySelector('.seg-fill');
          if (after) after.style.width = '100%';
          // fallback: set background directly
          s.style.background = 'linear-gradient(90deg,var(--primary),var(--secondary))';
        } else {
          s.classList.remove('completed');
          s.style.background = '';
          const after = s.querySelector('.seg-fill'); if (after) after.style.width = '0%';
        }
      });
    }
    render();
    const btn = document.querySelector('[data-segment-action]');
    if (btn) btn.addEventListener('click', () => { pct = Math.min(100, pct + 25); wrap.setAttribute('data-progress', pct); render(); });
  });
}

// Numeric Wave Bar
function initWaveBar() {
  document.querySelectorAll('.progress-wave').forEach(wrap => {
    const fill = wrap.querySelector('.wave-fill');
    const num = wrap.querySelector('.wave-number');
    let pct = parseInt(wrap.getAttribute('data-progress') || '0', 10);
    function render() { fill.style.height = pct + '%'; num.textContent = pct + '%'; }
    render();
    const btn = document.querySelector('[data-wave-action]');
    if (btn) btn.addEventListener('click', () => { pct = Math.min(100, pct + 12); wrap.setAttribute('data-progress', pct); render(); });
  });
}

// Stepper Progress Bar
function initStepperBar() {
  document.querySelectorAll('.progress-stepper').forEach(wrap => {
    const steps = Array.from(wrap.querySelectorAll('.step'));
    const fillWrap = wrap.querySelector('.step-fill');
    const fillInner = fillWrap && fillWrap.querySelector('.fill-inner');
    let pct = parseFloat(wrap.getAttribute('data-progress') || '0');

    function compute() {
      // total steps
      const n = steps.length;
      // clamp
      pct = Math.max(0, Math.min(100, pct));
      // determine full steps and partial remainder
      const per = 100 / n;
      const full = Math.floor(pct / per);
      const remainder = (pct - full * per) / per; // 0..1 proportion for next step
      return { n, per, full, remainder };
    }

    function render() {
      const { n, per, full, remainder } = compute();
      // 1) update fill bar width
      if (fillInner) fillInner.style.width = pct + '%';

      // 2) update each step state and aria
      steps.forEach((s, i) => {
        const idx = i; // zero-based
        s.classList.toggle('active', idx < full);
        // aria-current for the step in progress
        if (idx === full && remainder > 0) {
          s.setAttribute('aria-current', 'step');
        } else {
          s.removeAttribute('aria-current');
        }
        // show partial overlay visually by setting a css background using gradient when it's the next step
        if (idx === full && remainder > 0) {
          s.style.background = `linear-gradient(90deg, var(--primary) ${remainder * 100}%, #f8fafc ${remainder * 100}%)`;
        } else if (idx > full) {
          s.style.background = '';
        }
        // set accessible label for each step to indicate complete/partial
        const labelText = s.querySelector('.step-label') && s.querySelector('.step-label').textContent;
        if (idx < full) s.setAttribute('aria-label', `Completed: ${labelText}`);
        else if (idx === full && remainder > 0) s.setAttribute('aria-label', `In progress: ${labelText} ${Math.round(remainder*100)}%`);
        else s.setAttribute('aria-label', `${labelText}`);
      });
    }

    // initial render
    render();

    // wire controls
    const btn = document.querySelector('[data-stepper-action]');
    if (btn) btn.addEventListener('click', () => { pct = Math.min(100, pct + (100 / steps.length)); wrap.setAttribute('data-progress', pct); render(); });

    // steps clickable + keyboard accessible
    steps.forEach((s, idx) => {
      s.setAttribute('tabindex', '0');
      s.addEventListener('click', () => {
        // clicking a step moves progress to that step's start (exactly idx * per)
        const per = 100 / steps.length;
        pct = idx * per;
        wrap.setAttribute('data-progress', pct);
        render();
      });
      s.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault(); s.click();
        }
        // left/right navigate
        if (e.key === 'ArrowRight') { const per = 100 / steps.length; pct = Math.min(100, pct + per); wrap.setAttribute('data-progress', pct); render(); }
        if (e.key === 'ArrowLeft') { const per = 100 / steps.length; pct = Math.max(0, pct - per); wrap.setAttribute('data-progress', pct); render(); }
      });
    });
  });
}

// Radial Progress
function initRadialBar() {
  document.querySelectorAll('.progress-radial').forEach(wrap => {
    const fg = wrap.querySelector('.radial-fg');
    const label = wrap.querySelector('.radial-label');
    let pct = parseInt(wrap.getAttribute('data-progress') || '0', 10);
    // circumference = 2 * PI * r (r=40)
    const circ = 2 * Math.PI * 40;
    function render() {
      const offset = circ - (pct / 100) * circ;
      if (fg) fg.style.strokeDashoffset = offset;
      if (label) label.textContent = pct + '%';
    }
    // ensure svg stroke-dasharray is set
    if (fg) { fg.style.strokeDasharray = '' + circ; fg.style.strokeDashoffset = '' + circ; }
    render();
    const btn = document.querySelector('[data-radial-action]');
    if (btn) btn.addEventListener('click', () => { pct = Math.min(100, pct + 12); wrap.setAttribute('data-progress', pct); render(); });
  });
}

// Icon-filled progress
function initIconBar() {
  document.querySelectorAll('.progress-icons').forEach(wrap => {
    const icons = Array.from(wrap.querySelectorAll('.icon'));
    let pct = parseInt(wrap.getAttribute('data-progress') || '0', 10);
    function render() {
      const total = icons.length;
      const totalProgress = (pct/100) * total;
      icons.forEach((ic, i) => {
        const fillEl = ic.querySelector('.icon-fill');
        const idx = i + 1;
        if (idx <= Math.floor(totalProgress)) {
          ic.classList.add('filled');
          if (fillEl) fillEl.style.width = '100%';
        } else if (idx === Math.ceil(totalProgress) && totalProgress % 1 !== 0) {
          ic.classList.add('filled');
          if (fillEl) fillEl.style.width = ( (totalProgress % 1) * 100 ) + '%';
        } else {
          ic.classList.remove('filled');
          if (fillEl) fillEl.style.width = '0%';
        }
      });
    }
    render();
    const btn = document.querySelector('[data-icons-action]');
    if (btn) btn.addEventListener('click', () => { pct = Math.min(100, pct + 7); wrap.setAttribute('data-progress', pct); render(); });
  });
}

// 1) Growing Ecosystem
function initEcosystemBar() {
  const wrap = document.querySelector('.progress-eco');
  if (!wrap) return;
  const bar = wrap.querySelector('.eco-bar');
  const scene = wrap.querySelector('.eco-scene');
  const button = document.querySelector('[data-eco-action]');
  let pct = parseInt(wrap.getAttribute('data-progress') || '8', 10);

  function createSprout(x, scale) {
    const s = document.createElement('div');
    s.className = 'sprout';
    s.style.left = x + 'px';
    s.style.transform = `scale(${scale})`;
    const leaf = document.createElement('div'); leaf.className = 'leaf'; leaf.style.left = '6px';
    s.appendChild(leaf);
    return s;
  }

  function render() {
    bar.style.width = pct + '%';
    // scene: show more plants/leaves as percent grows
    scene.innerHTML = '';
    const plants = Math.max(0, Math.floor((pct / 100) * 6));
    for (let i = 0; i < plants; i++) {
      const x = 12 + i * 44;
      const scale = 0.6 + (pct / 180);
      const s = createSprout(x, scale);
      scene.appendChild(s);
      // animate leaf reveal slightly staggered
      setTimeout(() => { s.querySelector('.leaf').style.transform = 'rotate(-12deg) translateX(6px) scale(1)'; s.style.opacity = '1'; }, 120 + i * 130);
    }

    // final bloom effect
    if (pct >= 100) {
      const b = document.createElement('div'); b.className = 'eco-bloom'; b.style.left = '50%'; b.style.bottom = '18px'; scene.appendChild(b);
      setTimeout(() => b.remove(), 2200);
    }
  }

  render();
  if (button) button.addEventListener('click', () => { pct = Math.min(100, pct + 12); wrap.setAttribute('data-progress', pct); render(); });
}

// 2) Filling Horizon
function initHorizonBar() {
  const wrap = document.querySelector('.progress-horizon');
  if (!wrap) return;
  const sky = wrap.querySelector('.sky');
  const sun = wrap.querySelector('.sun');
  const fill = wrap.querySelector('.horizon-fill');
  const btn = document.querySelector('[data-horizon-action]');
  let pct = parseInt(wrap.getAttribute('data-progress') || '0', 10);

  // spawn a few clouds for motion
  if (!wrap.querySelectorAll('.cloud').length) {
    for (let i = 0; i < 3; i++) {
      const c = document.createElement('div'); c.className = 'cloud'; c.style.left = (8 + i * 28) + '%'; c.style.opacity = (0.4 + Math.random() * 0.6); wrap.appendChild(c);
      const dur = 12000 + Math.random() * 10000;
      c.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${240 + Math.random() * 160}px)` }], { duration: dur, iterations: Infinity });
    }
  }

  function render() {
    fill.style.width = pct + '%';
    // interpolate sky color by ranges
    if (pct < 20) sky.style.background = 'linear-gradient(180deg,#041022,#08243c)';
    else if (pct < 50) sky.style.background = 'linear-gradient(180deg,#0c2a44,#2b5d8a)';
    else if (pct < 85) sky.style.background = 'linear-gradient(180deg,#87c1f2,#dbeafe)';
    else sky.style.background = 'linear-gradient(180deg,#fff6da,#fff3e8)';
    // sun vertical position maps to progress (higher = day)
    sun.style.transform = `translateY(${60 - (pct / 100) * 90}px)`;
    sun.style.opacity = 0.4 + Math.min(0.6, pct / 100);
  }

  render();
  if (btn) btn.addEventListener('click', () => { pct = Math.min(100, pct + 16); wrap.setAttribute('data-progress', pct); render(); });
}

// 3) Particle Trail Bar (canvas)
function initParticleTrailBar() {
  document.querySelectorAll('.progress-particle').forEach(wrap => {
    const canvas = wrap.querySelector('.particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width; const h = canvas.height;
    let particles = [];

    function resetParticles(count) { particles = []; for (let i = 0; i < count; i++) particles.push({ x: Math.random() * w - 40, y: Math.random() * h, vx: 0, life: Math.random() * 100, size: 1 + Math.random() * 2 }); }
    resetParticles(60);

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += (2 + Math.random() * 3);
        p.y += Math.sin(p.x * 0.02 + p.life * 0.01) * 0.8;
        const alpha = 0.4 + Math.random() * 0.6;
        ctx.fillStyle = `rgba(99,102,241,${alpha})`;
        ctx.beginPath(); ctx.arc((p.x + w) % w, (p.y + h) % h, p.size, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();
    const btn = document.querySelector('[data-particle-action]');
    if (btn) btn.addEventListener('click', () => {
      // burst: increase particles briefly
      resetParticles(140);
      setTimeout(() => resetParticles(60), 1200);
    });
  });
}

// 4) Narrative Journey Bar
function initJourneyBar() {
  document.querySelectorAll('.progress-journey').forEach(wrap => {
    const avatar = wrap.querySelector('.journey-avatar');
    const checks = wrap.querySelectorAll('.journey-checks .chk');
    let pct = parseInt(wrap.getAttribute('data-progress') || '0', 10);
    const btn = document.querySelector('[data-journey-action]');
    const path = wrap.querySelector('.journey-path');
    const pathWidth = (path && path.clientWidth) || 360;

    function render() {
      const x = Math.max(6, Math.floor((pct / 100) * pathWidth));
      avatar.style.left = x + 'px';
      checks.forEach(ch => {
        const pos = parseInt(ch.getAttribute('data-pos'), 10);
        ch.style.left = (pos / 100 * pathWidth) + 'px';
        if (pct >= pos) ch.classList.add('active'); else ch.classList.remove('active');
      });
    }

    render();
    if (btn) btn.addEventListener('click', () => { pct = Math.min(100, pct + 18); wrap.setAttribute('data-progress', pct); render(); });
  });
}

// 5) Liquid Energy Bar
function initLiquidEnergyBar() {
  document.querySelectorAll('.progress-liquid').forEach(wrap => {
    const fill = wrap.querySelector('.liquid-fill');
    const btn = document.querySelector('[data-liquid-action]');
    let pct = parseInt(wrap.getAttribute('data-progress') || '40', 10);

    function render() { fill.style.width = pct + '%'; }
    render();

    if (btn) btn.addEventListener('click', () => {
      // splash: animate wave overlay and bump
      pct = Math.min(100, pct + 18); wrap.setAttribute('data-progress', pct); render();
      let wv = wrap.querySelector('.liquid-wave');
      if (!wv) { wv = document.createElement('div'); wv.className = 'liquid-wave'; wrap.appendChild(wv); }
      wv.style.opacity = '1';
      wv.animate([{ transform: 'translateX(-60%)' }, { transform: 'translateX(-30%)' }, { transform: 'translateX(-60%)' }], { duration: 700, easing: 'ease-out' });
      // subtle glow on completion
      fill.animate([{ boxShadow: 'inset 0 18px 50px rgba(124,58,237,0.14)' }, { boxShadow: 'inset 0 24px 80px rgba(124,58,237,0.24)' }, { boxShadow: 'inset 0 18px 50px rgba(124,58,237,0.14)' }], { duration: 800 });
      setTimeout(() => { if (wv) wv.style.opacity = '0.45'; }, 900);
    });
  });
}

// ========== INTERACTIVE CARDS ==========
function initInteractiveCards() {
  initFoldCards();
  initTimelapseCards();
  initMagneticCards();
  initFragmentCards();
  initLivingTextureCards();
}

// ========== INTERACTIVE INPUTS ==========
function initInteractiveInputs() {
  initMorphInput();
  initVoiceInput();
  initFluidInput();
  initRevealInput();
  initEmotionInput();
}

// Initialize when DOM loaded
document.addEventListener('DOMContentLoaded', function() {
  // ensure this runs after other inits
  setTimeout(initInteractiveInputs, 50);
});

// Component demo card generator: wraps each .component-section
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    document.querySelectorAll('.component-section').forEach(section => {
      // skip if already wrapped
      if (section.classList.contains('demo-card')) return;

      const titleEl = section.querySelector('.section-title') || section.querySelector('h2') || null;
      const titleText = titleEl ? titleEl.textContent.trim() : (section.getAttribute('id') || 'Component');
      const desc = section.getAttribute('data-desc') || (section.querySelector('.section-desc') ? section.querySelector('.section-desc').textContent.trim() : 'Live demo of the component');

      // create wrapper
      const card = document.createElement('div'); card.className = 'demo-card';
      const header = document.createElement('div'); header.className = 'demo-card-header';
      const left = document.createElement('div'); left.style.display = 'flex'; left.style.alignItems = 'center';
      const title = document.createElement('div'); title.className = 'demo-card-title'; title.textContent = titleText;
      const smallDesc = document.createElement('div'); smallDesc.className = 'demo-card-desc'; smallDesc.textContent = desc;
      left.appendChild(title); left.appendChild(smallDesc);

      const controls = document.createElement('div'); controls.className = 'demo-card-controls';
      const showBtn = document.createElement('button'); showBtn.className = 'btn-showcode'; showBtn.type='button'; showBtn.textContent = 'Show Code';
      const copyBtn = document.createElement('button'); copyBtn.className = 'btn-copycode'; copyBtn.type='button'; copyBtn.textContent = 'Copy Code';
      controls.appendChild(showBtn); controls.appendChild(copyBtn);

      header.appendChild(left); header.appendChild(controls);

      const body = document.createElement('div'); body.className = 'demo-card-body';
      // live area: if section has an inner .demo-live area, reuse; else wrap first children
      let live = section.querySelector('.demo-live');
      if (!live) {
        live = document.createElement('div'); live.className = 'demo-live';
        // move existing children except header/title into live
        const moveNodes = [];
        Array.from(section.childNodes).forEach(node => {
          if (node === titleEl || (node.classList && node.classList.contains('section-desc'))) return;
          moveNodes.push(node);
        });
        moveNodes.forEach(n => live.appendChild(n));
      }

      body.appendChild(live);

      // code view: pre element
      const codeView = document.createElement('pre'); codeView.className = 'code-view'; codeView.setAttribute('aria-hidden','true');
      body.appendChild(codeView);

      // replace section with card
      card.appendChild(header); card.appendChild(body);
      section.parentNode.replaceChild(card, section);

      // generate code snapshot function
      function generateCode(){
        // get innerHTML of live area and pretty-format minimally
        let src = live.innerHTML.trim();
        // small sanitization: replace multiple spaces and newlines for readability
        src = src.replace(/>\s+</g, '><');
        // add indentation by naive approach
        try {
          const formatted = src.replace(/></g, '>\n<');
          return formatted;
        } catch(e){ return src; }
      }

      // wire show/copy
      showBtn.addEventListener('click', ()=>{
        const visible = codeView.classList.toggle('show');
        showBtn.textContent = visible ? 'Hide Code' : 'Show Code';
        codeView.setAttribute('aria-hidden', String(!visible));
        if(visible){ codeView.textContent = generateCode(); }
      });

      copyBtn.addEventListener('click', async ()=>{
        const txt = generateCode();
        try {
          await navigator.clipboard.writeText(txt);
          copyBtn.textContent = 'Copied!';
          setTimeout(()=> copyBtn.textContent = 'Copy Code', 1200);
        } catch(e){
          // fallback: create textarea
          const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); copyBtn.textContent = 'Copied!'; setTimeout(()=> copyBtn.textContent = 'Copy Code', 1200); } catch(e) { alert('Copy not supported'); }
          ta.remove();
        }
      });

    });
  }, 120);
});

// 1) Morphing Shape Input
function initMorphInput() {
  const morph = document.querySelector('.morph-input');
  if (!morph) return;
  const field = morph.querySelector('.morph-field');

  morph.addEventListener('click', () => morph.classList.toggle('expanded'));
  field.addEventListener('focus', () => morph.classList.add('expanded'));
  field.addEventListener('blur', () => {
    if (!field.value) morph.classList.remove('expanded');
  });

  document.querySelectorAll('[data-morph-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = btn.getAttribute('data-morph-type');
      morph.setAttribute('data-type', t);
      const placeholder = t === 'email' ? 'you@domain.com' : (t === 'password' ? 'Enter password' : 'Your name');
      field.placeholder = placeholder;
      field.type = t === 'password' ? 'password' : 'text';
      morph.classList.add('expanded');
      field.focus();
    });
  });
}

// ========== LOADERS CONTROLS ==========
function initLoaders() {
  initDataFlowLoader();
  initMicroStoryLoader();
  initMagneticLoader();
  initMoodLoader();
  initRipple3DLoader();
}

document.addEventListener('DOMContentLoaded', function() { setTimeout(initLoaders, 80); });

// 1) Data Flow Loader
function initDataFlowLoader() {
  const container = document.querySelector('.loader-dataflow');
  if (!container) return;
  const particlesWrap = container.querySelector('.flow-particles');
  let running = false;
  let interval;

  function spawnParticle(speedFactor=1) {
    const p = document.createElement('div');
    p.className = 'flow-particle';
    const start = -12;
    const y = 18 + Math.random()*12;
    p.style.left = start + 'px';
    p.style.top = y + 'px';
    particlesWrap.appendChild(p);
    const duration = 1600 / speedFactor + Math.random()*400;
    const end = container.clientWidth + 12;
    const startTime = performance.now();
    function tick(now) {
      const t = (now - startTime) / duration;
      if (t >= 1) { p.remove(); return; }
      const x = start + (end - start) * t;
      p.style.left = x + 'px';
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  document.getElementById('startDataFlow').addEventListener('click', () => {
    if (running) return; running = true;
    interval = setInterval(() => spawnParticle(1 + Math.random()*2), 220);
  });
  document.getElementById('stopDataFlow').addEventListener('click', () => {
    running = false; clearInterval(interval);
  });
}

// 2) Micro-Story Loader
function initMicroStoryLoader() {
  const container = document.querySelector('.loader-microstory');
  if (!container) return;
  const stages = container.querySelectorAll('.story-stage');
  document.getElementById('runStory').addEventListener('click', () => {
    let pct = 0;
    const step = setInterval(() => {
      pct += 8;
      stages.forEach(s => s.classList.remove('active'));
      if (pct < 35) stages[0].classList.add('active');
      else if (pct < 70) stages[1].classList.add('active');
      else stages[2].classList.add('active');
      if (pct >= 100) { clearInterval(step); }
    }, 350);
  });
}

// 3) Magnetic Particle Loader (canvas)
function initMagneticLoader() {
  const wrap = document.querySelector('.loader-magnetic');
  if (!wrap) return;
  const canvas = wrap.querySelector('.magnetic-canvas');
  const ctx = canvas.getContext('2d');
  const w = canvas.width; const h = canvas.height;
  const particles = [];
  for (let i=0;i<120;i++) {
    particles.push({ x: Math.random()*w, y: Math.random()*h, vx:0, vy:0 });
  }

  function draw() {
    ctx.clearRect(0,0,w,h);
    for (const p of particles) {
      ctx.beginPath(); ctx.fillStyle = 'rgba(102,126,234,0.9)'; ctx.arc(p.x,p.y,2.2,0,Math.PI*2); ctx.fill();
    }
  }

  function simulateToCenter() {
    const cx = w/2, cy = h/2;
    const step = setInterval(() => {
      let allClose = true;
      for (const p of particles) {
        const dx = cx - p.x; const dy = cy - p.y; const dist = Math.sqrt(dx*dx+dy*dy);
        p.vx += (dx/dist) * 0.6;
        p.vy += (dy/dist) * 0.6;
        p.x += p.vx * 0.06; p.y += p.vy * 0.06;
        p.vx *= 0.92; p.vy *= 0.92;
        if (dist > 8) allClose = false;
      }
      draw();
      if (allClose) clearInterval(step);
    }, 16);
  }

  document.getElementById('startMagnetic').addEventListener('click', simulateToCenter);
  draw();
}

// 4) Mood Responsive Loader
function initMoodLoader() {
  document.querySelectorAll('.loader-mood [data-mood], .loader-mood').forEach(el => {
    // attach buttons
  });
  document.querySelectorAll('[data-mood]').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = btn.getAttribute('data-mood');
      document.querySelectorAll('.loader-mood').forEach(l => l.setAttribute('data-mood', m));
    });
  });
}

// 5) Dimensional Ripple 3D
function initRipple3DLoader() {
  document.querySelectorAll('.ripple-scene').forEach(scene => {
    scene.innerHTML = '';
    for (let i=0;i<4;i++) {
      const r = document.createElement('div'); r.className = 'ripple'; r.style.animationDelay = (i*0.4)+'s'; r.style.width = (60+i*30)+'px'; r.style.height = (30+i*14)+'px';
      scene.appendChild(r);
    }
  });
}

// ========== ALERT DEMOS ==========
function initAlerts() {
  // helper to attach a single listener safely
  function safeOn(id, ev, fn){
    const el = document.getElementById(id);
    if(!el) return;
    if(el.dataset._bound === 'true') return;
    el.addEventListener(ev, fn);
    el.dataset._bound = 'true';
  }

  safeOn('triggerPulse', 'click', triggerPulseAlert);
  safeOn('triggerTimeline', 'click', triggerTimelineAlert);
  safeOn('triggerDrop', 'click', triggerDropAlert);
  safeOn('triggerWhisper', 'click', triggerWhisperAlert);

  document.querySelectorAll('[data-aura]').forEach(btn => {
    btn.addEventListener('click', (evt) => triggerAuraAlert(btn.getAttribute('data-aura'), evt));
  });
}

document.addEventListener('DOMContentLoaded', function() { setTimeout(initAlerts, 120); });

function createAlertNode(html, cls, opts = {}) {
  // opts.triggerEl: optional DOM element that triggered the alert
  // If provided, prefer appending into the nearest demo-live or demo-card-body
  let container = null;
  if (opts.triggerEl) {
    // prefer closest demo-live
    container = opts.triggerEl.closest('.demo-live') || opts.triggerEl.closest('.demo-card-body') || opts.triggerEl.closest('.demo-area');
  }

  // create wrapper that will host the inline alert if needed
  const node = document.createElement('div'); node.className = cls;
  node.innerHTML = html;

  // prefer header-level visibility so alerts are visible without scrolling
  const headerAlerts = document.getElementById('headerAlerts');

  if (headerAlerts) {
    // add inline class for header placement so CSS can style it
    node.classList.add('alert-inline');
    headerAlerts.appendChild(node);
  } else if (container) {
    // ensure an inline container exists on the host
    let inlineWrap = container.querySelector('.alert-inline-container');
    if (!inlineWrap) {
      inlineWrap = document.createElement('div');
      inlineWrap.className = 'alert-inline-container';
      // append inlineWrap as the last child of the container so it sits visually next to code
      container.appendChild(inlineWrap);
    }
    // add alert as inline child and mark class for styling
    node.classList.add('alert-inline');
    inlineWrap.appendChild(node);
  } else {
    // fallback to global demo container
    const global = document.getElementById('alertsDemoContainer') || document.getElementById('toastContainer') || document.body;
    global.appendChild(node);
  }

  return node;
}

// 1) Pulse Alert
function triggerPulseAlert(evt) {
  const triggerEl = (evt && evt.currentTarget) || document.getElementById('triggerPulse');
  const node = createAlertNode('✓ Saved successfully', 'alert-pulse pulse', { triggerEl });
  setTimeout(() => node.classList.remove('pulse'), 1000);
  setTimeout(() => node.remove(), 3000);
}

// 2) Contextual Aura
function triggerAuraAlert(type, evt) {
  const triggerEl = (evt && evt.currentTarget) || null;
  const mapping = { success: 'aura-success', info: 'aura-info', error: 'aura-error' };
  const cls = 'alert-aura ' + (mapping[type] || 'aura-info');
  const node = createAlertNode((type==='error'?'✕ Error: ':'') + (type==='success'?'✓ Success':'Info: Note'), cls, { triggerEl });
  // add an aura-effect element for visual flair if missing
  if (!node.querySelector('.aura-effect')) {
    const eff = document.createElement('div'); eff.className = 'aura-effect'; node.appendChild(eff);
  }
  setTimeout(() => node.remove(), 3800);
}

// 3) Timeline Alert
function triggerTimelineAlert(evt) {
  const triggerEl = (evt && evt.currentTarget) || document.getElementById('triggerTimeline');
  const container = createAlertNode('Auto-dismiss in progress<div class="timeline-bar"><i></i></div>', 'alert-timeline', { triggerEl });
  const bar = container.querySelector('.timeline-bar > i');
  // animate with CSS transform
  setTimeout(() => { bar.style.transition = 'transform 5s linear'; bar.style.transform = 'scaleX(1)'; }, 40);
  setTimeout(() => container.remove(), 5200);
}

// 4) Spatial Drop
function triggerDropAlert(evt) {
  const triggerEl = (evt && evt.currentTarget) || document.getElementById('triggerDrop');
  const node = createAlertNode('⚠️ Dropped alert', 'alert-drop enter', { triggerEl });
  // auto dismiss with exit animation
  setTimeout(() => { node.classList.add('exit'); setTimeout(() => node.remove(), 500); }, 2600);
}

// 5) Ambient Whisper
function triggerWhisperAlert() {
  // Robust Ambient Whisper: apply to top header, page header, and body; clear prior timers when retriggered
  const topHeader = document.querySelector('.header');
  const pageHeader = document.querySelector('.page-header');
  const targets = [topHeader, pageHeader, document.body].filter(Boolean);

  // clear any pending timeouts from a previous whisper so states don't stack
  if (window.__whisperTimers && Array.isArray(window.__whisperTimers)) {
    window.__whisperTimers.forEach(t => clearTimeout(t));
  }
  window.__whisperTimers = [];

  // enter calm state
  targets.forEach(el => el.classList.add('ambient-active', 'ambient-calm'));

  // transition to notice after short delay
  window.__whisperTimers.push(setTimeout(() => {
    targets.forEach(el => {
      el.classList.remove('ambient-calm');
      el.classList.add('ambient-notice');
    });
  }, 1400));

  // clear all ambient classes after the sequence
  window.__whisperTimers.push(setTimeout(() => {
    targets.forEach(el => el.classList.remove('ambient-active', 'ambient-notice'));
    window.__whisperTimers = [];
  }, 3200));
}

// ========== TOOLTIP CONTROLS ==========
function initAdvancedTooltips() {
  const root = document.getElementById('tooltipRoot');
  if (!root) return;

  // Magnetic tooltip (simple CSS-based follow with JS smoothing)
  document.querySelectorAll('.tt-magnetic').forEach(el => {
    let follow; let tx=0,ty=0,ax=0,ay=0;
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const tooltip = getOrCreateTooltip(el, root, el.getAttribute('data-tt'));
      const targetX = e.clientX + 12; const targetY = e.clientY + 12;
      tooltip.style.opacity = '1';
      cancelAnimationFrame(follow);
      (function frame(){
        ax += (targetX - ax) * 0.16; ay += (targetY - ay) * 0.16;
        tooltip.style.transform = `translate(${ax}px, ${ay}px) scale(1)`;
        follow = requestAnimationFrame(frame);
      })();
    });
    el.addEventListener('mouseleave', () => { const t = root.querySelector(`[data-for="${getId(el)}"]`); if (t) { t.style.opacity='0'; setTimeout(()=>t.remove(),220);} });
  });

  // Spotlight tooltip (fade in radial)
  document.querySelectorAll('.tt-spotlight').forEach(el => {
    el.addEventListener('mouseenter', (e) => {
      const txt = el.getAttribute('data-tt');
      const rect = el.getBoundingClientRect();
      const node = getOrCreateTooltip(el, root, txt);
      // position spotlight tooltip centered above the element
      node.style.left = (rect.left + window.scrollX + rect.width/2) + 'px';
      node.style.top = (rect.top + window.scrollY - 8) + 'px';
      node.style.transform = 'translate(-50%,-120%) scale(1)';
      node.style.opacity = '1';
    });
    el.addEventListener('mouseleave', () => removeTooltipFor(el, root));
  });

  // Voice bubble with typing indicator
  document.querySelectorAll('.tt-voice').forEach(el => {
    el.innerHTML += '<span class="typing-indicator"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></span>';
    el.addEventListener('mouseenter', () => showSimpleTooltip(el, root, el.getAttribute('data-tt')));
    el.addEventListener('mouseleave', () => removeTooltipFor(el, root));
  });

  // Context morph tooltips
  document.querySelectorAll('.tt-morph').forEach(el => {
    el.addEventListener('mouseenter', () => showSimpleTooltip(el, root, el.getAttribute('data-tt-mode')));
    el.addEventListener('mouseleave', () => removeTooltipFor(el, root));
  });

  // 3D perspective: create anchored tooltip and rotate with pointer
  document.querySelectorAll('.tt-3d').forEach(el => {
    let t;
    el.addEventListener('mouseenter', (e) => { t = getOrCreateTooltip(el, root, el.getAttribute('data-tt')); t.style.opacity='1'; });
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width/2; const cy = rect.top + rect.height/2;
      const dx = (e.clientX - cx)/rect.width; const dy = (e.clientY - cy)/rect.height;
      const tooltip = root.querySelector(`[data-for="${getId(el)}"]`);
      if (tooltip) {
        // position the tooltip anchored near the pointer but stable using left/top
        tooltip.style.left = (e.clientX + 12 + window.scrollX) + 'px';
        tooltip.style.top = (e.clientY + 12 + window.scrollY) + 'px';
        // rotation is applied without altering translate anchor
        tooltip.style.transform = `translate(-50%,-50%) rotateX(${ -dy*8 }deg) rotateY(${ dx*10 }deg)`;
      }
    });
    el.addEventListener('mouseleave', () => removeTooltipFor(el, root));
  });
}

function getId(el) { if (!el._ttid) el._ttid = 'tt' + Math.random().toString(36).slice(2,9); return el._ttid; }

function getOrCreateTooltip(el, root, text) {
  const id = getId(el);
  let node = root.querySelector(`[data-for="${id}"]`);
  // determine a node type from trigger classes (3d, spotlight, voice, morph, magnetic)
  function detectType() {
    if (el.classList.contains('tt-3d')) return '3d';
    if (el.classList.contains('tt-spotlight')) return 'spotlight';
    if (el.classList.contains('tt-voice')) return 'voice';
    if (el.classList.contains('tt-morph')) return 'morph';
    if (el.classList.contains('tt-magnetic')) return 'magnetic';
    return 'default';
  }

  const typ = detectType();
  if (!node) {
    node = document.createElement('div');
    node.className = 'tt-style';
    node.setAttribute('data-for', id);
    root.appendChild(node);
  }
  // ensure node has a type-specific modifier class
  node.classList.remove('tt-node-3d','tt-node-spotlight','tt-node-voice','tt-node-morph','tt-node-magnetic','tt-node-default');
  node.classList.add('tt-node-' + typ);
  node.textContent = text || '';
  return node;
}

function showSimpleTooltip(el, root, text) {
  const rect = el.getBoundingClientRect();
  const node = getOrCreateTooltip(el, root, text);
  node.style.left = (rect.left + window.scrollX + rect.width/2) + 'px';
  node.style.top = (rect.top + window.scrollY - 12) + 'px';
  node.style.opacity = '1';
  node.style.transform = 'translate(-50%,-120%) scale(1)';
}

function removeTooltipFor(el, root) {
  const node = root.querySelector(`[data-for="${getId(el)}"]`);
  if (node) { node.style.opacity = '0'; setTimeout(()=>node.remove(), 220); }
}

document.addEventListener('DOMContentLoaded', function() { setTimeout(initAdvancedTooltips, 160); });

// ========== TOGGLE CONCEPTS ==========
function initToggleConcepts() {
  initLiquidSwitch();
  initGravitySwitch();
  initPortalSwitch();
  initMoodSwitch();
  initCreatureSwitch();
}

// 1) Liquid Flow Switch
function initLiquidSwitch() {
  document.querySelectorAll('.toggle-liquid').forEach(lbl => {
    const input = lbl.querySelector('.liquid-input');
    const fill = lbl.querySelector('.liquid-fill');
    const glow = lbl.querySelector('.liquid-glow');
    if (!input || !fill) return;

    // create subtle shimmer animation by toggling translateX offsets
    function setState(on) {
      if (on) {
        fill.style.transition = 'transform 1.1s cubic-bezier(.16,.9,.2,1)';
        fill.style.transform = 'translateX(40%)';
        glow.style.opacity = '1';
      } else {
        fill.style.transition = 'transform 0.9s cubic-bezier(.2,.9,.2,1)';
        fill.style.transform = 'translateX(-8%)';
        glow.style.opacity = '0';
      }
    }

    // initial
    setState(input.checked);

    input.addEventListener('change', () => {
      setState(input.checked);
      // when turned off, quick ripple drain effect
      if (!input.checked) {
        fill.style.transition = 'transform 0.9s cubic-bezier(.2,.6,.3,1)';
        fill.style.transform = 'translateX(-100%)';
        setTimeout(() => { fill.style.transform = 'translateX(-8%)'; }, 420);
      }
    });
  });
}

// 2) Gravity Flip Toggle — simple physics-ish flip
function initGravitySwitch() {
  document.querySelectorAll('.toggle-gravity').forEach(lbl => {
    const input = lbl.querySelector('.gravity-input');
    const lever = lbl.querySelector('.gravity-lever');
    if (!input || !lever) return;

    // simple springy animation using JS to add temporal easing
    function animateFlip(on) {
      lever.style.transition = 'transform 0.6s cubic-bezier(.22,.8,.28,1)';
      if (on) {
        lever.style.transform = 'rotate(18deg) translateY(6px)';
      } else {
        lever.style.transform = 'rotate(-18deg) translateY(-6px)';
      }
      // small bounce
      setTimeout(() => { lever.style.transform += ' translateY(' + (on ? -3 : 3) + 'px)'; }, 260);
      setTimeout(() => { lever.style.transform = on ? 'rotate(18deg) translateY(6px)' : 'rotate(-18deg) translateY(-6px)'; }, 420);
    }

    animateFlip(input.checked);
    input.addEventListener('change', () => animateFlip(input.checked));
  });
}

// 3) Light Portal Toggle — animate core and spawn particles
function initPortalSwitch() {
  document.querySelectorAll('.toggle-portal').forEach(lbl => {
    const input = lbl.querySelector('.portal-input');
    const core = lbl.querySelector('.portal-core');
    if (!input || !core) return;

    function spawnParticle(coreEl) {
      const p = document.createElement('div');
      p.className = 'portal-particle';
      p.style.position = 'absolute';
      p.style.width = '6px'; p.style.height = '6px'; p.style.borderRadius = '50%';
      p.style.left = (coreEl.offsetLeft + coreEl.offsetWidth/2) + 'px';
      p.style.top = (coreEl.offsetTop + coreEl.offsetHeight/2) + 'px';
      p.style.background = 'rgba(99,102,241,' + (0.6 + Math.random()*0.3) + ')';
      p.style.transform = 'translate(-50%,-50%) scale(0.6)';
      p.style.boxShadow = '0 6px 18px rgba(99,102,241,0.12)';
      lbl.querySelector('.portal-slider').appendChild(p);
      const dx = (Math.random() - 0.5) * 120; const dy = (Math.random() - 0.9) * 80;
      p.animate([{ transform: 'translate(-50%,-50%) scale(0.6)', opacity: 1 }, { transform: `translate(${dx}px, ${dy}px) scale(0.1)`, opacity: 0 }], { duration: 900 + Math.random()*700, easing: 'cubic-bezier(.2,.9,.2,1)' });
      setTimeout(() => p.remove(), 1400);
    }

    function setState(on) {
      if (on) {
        core.style.transform = 'scale(1.15)';
        core.style.boxShadow = '0 0 32px 8px rgba(99,102,241,0.12), 0 0 80px 16px rgba(99,102,241,0.06)';
        // spawn a few particles
        for (let i=0;i<6;i++) setTimeout(() => spawnParticle(core), i*80);
      } else {
        core.style.transform = '';
        core.style.boxShadow = '';
      }
    }

    setState(input.checked);
    input.addEventListener('change', () => setState(input.checked));
  });
}

// 4) Mood Switch — toggles ambient classes and adjusts an emoji inside
function initMoodSwitch() {
  const header = document.querySelector('.page-header');
  document.querySelectorAll('.toggle-mood').forEach(lbl => {
    const input = lbl.querySelector('.mood-input');
    const emoji = lbl.querySelector('.mood-emoji');
    if (!input) return;

    function applyMood(on) {
      if (on) {
        // active mood: energetic
        document.body.classList.add('ambient-active');
        header.classList.add('ambient-notice');
        emoji.textContent = '😃';
        // set color theme variable slightly
        document.documentElement.style.setProperty('--primary', '#06b6d4');
      } else {
        document.body.classList.remove('ambient-active');
        header.classList.remove('ambient-notice');
        emoji.textContent = '🙂';
        document.documentElement.style.setProperty('--primary', '#667eea');
      }
    }

    applyMood(input.checked);
    input.addEventListener('change', () => applyMood(input.checked));
  });
}

// 5) Morphing Creature Switch — animate face and states
function initCreatureSwitch() {
  document.querySelectorAll('.toggle-creature').forEach(lbl => {
    const input = lbl.querySelector('.creature-input');
    const face = lbl.querySelector('.creature-face');
    if (!input || !face) return;

    function setCreature(on) {
      if (on) {
        face.textContent = '😃';
        face.style.transform = 'translateX(44px) rotate(-6deg) scale(1.02)';
        face.style.background = 'linear-gradient(90deg,#fff7ed,#fff1c9)';
      } else {
        face.textContent = '💤';
        face.style.transform = 'translateX(0) rotate(0) scale(1)';
        face.style.background = 'linear-gradient(90deg,#fff,#f3f4f6)';
      }
    }

    setCreature(input.checked);
    input.addEventListener('change', () => {
      setCreature(input.checked);
      // little idle wiggle when on
      if (input.checked) {
        face.animate([{ transform: 'translateX(44px) rotate(-6deg) scale(1.02)' }, { transform: 'translateX(40px) rotate(-4deg) scale(1.03)' }, { transform: 'translateX(44px) rotate(-6deg) scale(1.02)' }], { duration: 900, iterations: 1 });
      }
    });
  });
}


// 2) Voice & Text Hybrid Input (Web Speech API with fallback)
function initVoiceInput() {
  const container = document.querySelector('.voice-input');
  if (!container) return;
  const input = container.querySelector('.voice-field');
  const wave = container.querySelector('.voice-wave');

  let recognition;
  let listening = false;
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SR();
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.addEventListener('start', () => { listening = true; wave.style.opacity = '1'; createWaveBars(wave); });
    recognition.addEventListener('end', () => { listening = false; wave.style.opacity = '0'; wave.innerHTML = ''; });
    recognition.addEventListener('result', (e) => {
      let text = '';
      for (const res of e.results) {
        text += res[0].transcript;
      }
      input.value = text;
    });
  }

  // Start/stop listening on focus/blur for simplicity
  input.addEventListener('focus', () => {
    if (recognition && !listening) {
      try { recognition.start(); } catch(e){}
    }
  });
  input.addEventListener('blur', () => {
    if (recognition && listening) recognition.stop();
  });

  function createWaveBars(containerEl) {
    containerEl.innerHTML = '';
    for (let i=0;i<16;i++) {
      const b = document.createElement('span'); b.className = 'bar'; b.style.animationDelay = (i*0.03)+'s';
      containerEl.appendChild(b);
    }
  }
}

// 3) Fluid Ink Input
function initFluidInput() {
  const container = document.querySelector('.fluid-input');
  if (!container) return;
  const field = container.querySelector('.fluid-field');
  const ripples = container.querySelector('.fluid-ripples');

  field.addEventListener('input', (e) => {
    const rect = container.getBoundingClientRect();
    const span = document.createElement('span');
    span.className = 'ripple';
    const x = rect.width * 0.5;
    const y = rect.height * 0.5;
    span.style.left = (x + (Math.random()-0.5)*60) + 'px';
    span.style.top = (y + (Math.random()-0.5)*12) + 'px';
    span.style.width = span.style.height = (20 + Math.random()*40) + 'px';
    ripples.appendChild(span);
    setTimeout(() => span.remove(), 900);
  });
}

// 4) Progressive Reveal Input
function initRevealInput() {
  document.querySelectorAll('.reveal-input').forEach(label => {
    const input = label.querySelector('.reveal-field');
    const progress = label.querySelector('.reveal-progress::after');
    const progressBar = label.querySelector('.reveal-progress');

    input.addEventListener('focus', () => {
      label.classList.add('focused');
    });
    input.addEventListener('blur', () => {
      if (!input.value) label.classList.remove('focused');
    });
    input.addEventListener('input', () => {
      const pct = Math.min(100, Math.round((input.value.length / 40) * 100));
      // set width on pseudo via inline style trick
      progressBar.style.setProperty('--reveal-progress', pct + '%');
      const after = progressBar.querySelector('::after');
      // fallback: set a CSS var used in stylesheet (already handled there via transition) — instead update style
      progressBar.querySelector('::after');
      progressBar.style.background = ''; // keep visual
      progressBar.firstElementChild && (progressBar.firstElementChild.style.width = pct + '%');
      // update label position when typing
      if (pct > 0) label.classList.add('focused');
    });
  });
}

// 5) Smart Emotion Input (basic keyword-based tone detection)
function initEmotionInput() {
  const el = document.querySelector('.emotion-input');
  if (!el) return;
  const input = el.querySelector('.emotion-field');
  const face = el.querySelector('.emotion-face');

  function detectTone(text) {
    const t = text.toLowerCase();
    if (/joy|great|happy|love|awesome|fantastic/.test(t)) return 'happy';
    if (/sad|tired|down|unhappy|depressed|sick/.test(t)) return 'sad';
    if (/thanks|regards|sincerely/.test(t)) return 'formal';
    return 'neutral';
  }

  function applyEmotion(tone) {
    if (tone === 'happy') { face.textContent = '😄'; el.style.background = 'linear-gradient(90deg,#fff7c2,#fff3a7)'; }
    else if (tone === 'sad') { face.textContent = '😔'; el.style.background = 'linear-gradient(90deg,#e6f2ff,#dbeafe)'; }
    else if (tone === 'formal') { face.textContent = '🧐'; el.style.background = 'linear-gradient(90deg,#f3f4f6,#eef2ff)'; }
    else { face.textContent = '🙂'; el.style.background = ''; }
  }

  input.addEventListener('input', (e) => {
    const tone = detectTone(input.value);
    applyEmotion(tone);
  });
}

// 1) Fold Card
function initFoldCards() {
  document.querySelectorAll('.card-fold').forEach(card => {
    function setLayerOffset() {
      const front = card.querySelector('.fold-front');
      const layer = card.querySelector('.fold-layer');
      if (front && layer) {
        const h = front.getBoundingClientRect().height;
        layer.style.top = Math.max(48, h - 8) + 'px';
      }
    }

    card.addEventListener('click', function(e) {
      setLayerOffset();
      card.classList.toggle('unfold');
    });
    card.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setLayerOffset();
        card.classList.toggle('unfold');
      }
    });
    // Ensure offset is correct on load and on resize
    setLayerOffset();
    window.addEventListener('resize', setLayerOffset);
  });
}

// 2) Timelapse Card
function initTimelapseCards() {
  document.querySelectorAll('.card-timelapse').forEach(card => {
    let stages = card.querySelectorAll('.timelapse-stage');
    card.addEventListener('mouseenter', function() {
      stages.forEach((s, i) => {
        setTimeout(() => { s.style.opacity = '1'; }, i * 250);
      });
    });
    card.addEventListener('mouseleave', function() {
      stages.forEach((s, i) => { s.style.opacity = (s.classList.contains('stage-0') ? '1' : '0'); });
    });
  });
}

// 3) Magnetic Field Card
function initMagneticCards() {
  const cards = document.querySelectorAll('.card-magnetic');
  cards.forEach(card => {
    const items = card.querySelectorAll('.magnetic-item');
    const rect = () => card.getBoundingClientRect();

    function onMove(e) {
      const r = rect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const pointerX = e.clientX || (e.touches && e.touches[0].clientX) || cx;
      const pointerY = e.clientY || (e.touches && e.touches[0].clientY) || cy;

      items.forEach((it, idx) => {
        const itRect = it.getBoundingClientRect();
        const ix = itRect.left + itRect.width / 2;
        const iy = itRect.top + itRect.height / 2;
        const dx = pointerX - ix;
        const dy = pointerY - iy;
        const dist = Math.sqrt(dx*dx + dy*dy);
        const max = Math.max(r.width, r.height);
        const strength = Math.max(0, 1 - dist / (max * 0.9));
        const angle = Math.atan2(dy, dx);
        const translate = strength * 18; // px

        // move items away/attract subtly
        it.style.transform = `translate(${Math.cos(angle) * translate}px, ${Math.sin(angle) * translate}px) scale(${1 + strength*0.03})`;
        it.style.filter = `brightness(${1 + strength*0.08})`;
      });
    }

    const throttledMove = throttle(onMove, 16);
    card.addEventListener('mousemove', throttledMove);
    card.addEventListener('touchmove', throttledMove, {passive: true});
    card.addEventListener('mouseleave', function() {
      items.forEach(it => { it.style.transform = ''; it.style.filter = ''; });
    });
  });
}

// 4) Fragment Card
function initFragmentCards() {
  document.querySelectorAll('.card-fragment').forEach(card => {
    const frags = card.querySelectorAll('.frag');
    card.addEventListener('mouseenter', () => {
      frags.forEach((f, i) => {
        const rx = (Math.random() - 0.5) * 8;
        const ry = (Math.random() - 0.5) * 18;
        const rot = (Math.random() - 0.5) * 6;
        setTimeout(() => {
          f.style.transform = `translate(0,0) rotate(0deg)`;
          f.style.opacity = '1';
        }, 150 + i * 60);
      });
    });
    card.addEventListener('mouseleave', () => {
      frags.forEach((f, i) => {
        const tx = (Math.random() - 0.5) * 40;
        const ty = (Math.random() - 0.5) * 26;
        const rot = (Math.random() - 0.5) * 30;
        f.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg)`;
        f.style.opacity = '0.6';
      });
    });

    // initialize scattered state
    frags.forEach((f) => {
      const tx = (Math.random() - 0.5) * 40;
      const ty = (Math.random() - 0.5) * 26;
      const rot = (Math.random() - 0.5) * 30;
      f.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg)`;
      f.style.opacity = '0.6';
    });
  });
}

// 5) Living Texture Card
function initLivingTextureCards() {
  document.querySelectorAll('.card-living').forEach(card => {
    const canvas = card.querySelector('.living-canvas');
    if (!canvas) return;

    function onMove(e) {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      canvas.style.transform = `translate(${x * 8}px, ${y * 6}px)`;
    }

    const throttled = throttle(onMove, 20);
    card.addEventListener('mousemove', throttled);
    card.addEventListener('mouseleave', () => { canvas.style.transform = ''; });

    // subtle parallax on scroll
    window.addEventListener('scroll', throttle(() => {
      const r = canvas.getBoundingClientRect();
      const progress = 1 - Math.min(Math.max((r.top + r.height) / (window.innerHeight + r.height), 0), 1);
      canvas.style.opacity = `${0.85 + progress*0.15}`;
    }, 100));
  });
}

// ========== SIDEBAR NAVIGATION ==========
function initSidebar() {
  const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
  
  sidebarLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Remove active class from all links
      sidebarLinks.forEach(l => l.classList.remove('active'));
      
      // Add active class to clicked link
      this.classList.add('active');
      
      // Smooth scroll to section
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const yOffset = -20;
        const y = targetSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
        
        window.scrollTo({
          top: y,
          behavior: 'smooth'
        });
        // On small screens, close sidebar after navigation for proper mobile UX
        if (window.innerWidth <= 768) {
          if (typeof closeSidebar === 'function') closeSidebar();
          else {
            sidebar.classList.add('hidden');
            if (document.body) document.body.style.overflow = '';
          }
        }
      }
    });
  });
  
  // Highlight active section on scroll
  const sections = document.querySelectorAll('.component-section');
  
  window.addEventListener('scroll', function() {
    let currentSection = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (window.pageYOffset >= sectionTop - 100) {
        currentSection = section.getAttribute('id');
      }
    });
    
    sidebarLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  });
}

// Navigation & usability: scrollspy, back-to-top, smooth scrolling
function initNavigationUsability(){
  // Smooth scroll for sidebar links (enhance existing handlers)
  document.querySelectorAll('.sidebar-menu a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        const yOffset = -18; // slight offset
        const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
        // update active class immediately
        document.querySelectorAll('.sidebar-menu a').forEach(x => x.classList.remove('active'));
        this.classList.add('active');
      }
    });
  });

  // ScrollSpy: observe sections and toggle active link
  const sections = document.querySelectorAll('.component-section[id]');
  const linkMap = {};
  document.querySelectorAll('.sidebar-menu a[href^="#"]').forEach(a => { linkMap[a.getAttribute('href')] = a; });

  const spy = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      const id = '#' + en.target.id;
      const link = linkMap[id];
      if(en.isIntersecting){
        document.querySelectorAll('.sidebar-menu a').forEach(x => x.classList.remove('active'));
        if(link) link.classList.add('active');
      }
    });
  }, { threshold: 0.45, rootMargin: '-20% 0px -40% 0px' });
  sections.forEach(s => spy.observe(s));

  // Back-to-top button
  let bt = document.querySelector('.back-to-top');
  if(!bt){
    bt = document.createElement('button'); bt.className = 'back-to-top'; bt.type = 'button'; bt.setAttribute('aria-label','Back to top'); bt.innerHTML = '↑'; document.body.appendChild(bt);
  }
  function checkBackToTop(){ if(window.scrollY > 420) bt.classList.add('show'); else bt.classList.remove('show'); }
  window.addEventListener('scroll', debounce(checkBackToTop, 80));
  bt.addEventListener('click', ()=> window.scrollTo({ top: 0, behavior: 'smooth' }));
  checkBackToTop();
}

// initialize navigation utilities after DOM ready
document.addEventListener('DOMContentLoaded', function() { setTimeout(initNavigationUsability, 120); });

// ========== LAYOUT SHELL: SIDEBAR, TOPBAR, THEME ==========
function initLayoutShell(){
  const hamburger = document.querySelector('.hamburger');
  const menuToggle = document.getElementById('menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.getElementById('sidebarOverlay') || document.querySelector('.sidebar-overlay');
  const themeToggle = document.getElementById('theme-toggle');

  if(!sidebar) return; // nothing to wire

  // ensure overlay exists
  if(!overlay){
    const ov = document.createElement('div');
    ov.id = 'sidebarOverlay';
    ov.className = 'sidebar-overlay';
    document.body.appendChild(ov);
  }

  const activeOverlay = document.getElementById('sidebarOverlay') || document.querySelector('.sidebar-overlay');

  // focus trap state
  let _prevFocus = null;
  let _trapHandler = null;

  function getFocusable(container){
    return Array.from(container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null);
  }

  function openSidebar(){
    // visible state: remove hidden/collapsed, add open
    sidebar.classList.remove('hidden');
    sidebar.classList.add('open');
    sidebar.classList.remove('collapsed');
    if(activeOverlay) activeOverlay.classList.add('show');
    if(hamburger) hamburger.setAttribute('aria-expanded','true');
    if(menuToggle) menuToggle.setAttribute('aria-expanded','true');
    // lock scroll and add class for CSS
    document.body.style.overflow = 'hidden';
    document.body.classList.add('sidebar-open');

    // store previously focused element and move focus into sidebar
    _prevFocus = document.activeElement;
    const focusables = getFocusable(sidebar);
    if(focusables.length) focusables[0].focus();

    // trap keyboard focus inside sidebar
    _trapHandler = function(e){
      if(e.key !== 'Tab') return;
      const nodes = getFocusable(sidebar);
      if(nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if(e.shiftKey){
        if(document.activeElement === first){ e.preventDefault(); last.focus(); }
      } else {
        if(document.activeElement === last){ e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', _trapHandler);
  }

  function closeSidebar(){
    // hidden state: add hidden + collapsed, remove open
    sidebar.classList.add('hidden');
    sidebar.classList.remove('open');
    sidebar.classList.add('collapsed');
    if(activeOverlay) activeOverlay.classList.remove('show');
    if(hamburger) hamburger.setAttribute('aria-expanded','false');
    if(menuToggle) menuToggle.setAttribute('aria-expanded','false');
    // restore scroll and remove class
    document.body.style.overflow = '';
    document.body.classList.remove('sidebar-open');

    // remove focus trap and restore focus
    if(_trapHandler) document.removeEventListener('keydown', _trapHandler);
    _trapHandler = null;
    if(_prevFocus && typeof _prevFocus.focus === 'function') _prevFocus.focus();
    _prevFocus = null;
  }

  // expose for other modules / legacy snippets
  window.openSidebar = openSidebar;
  window.closeSidebar = closeSidebar;

  // initial collapsed state for small screens
  if(window.innerWidth <= 768){
    sidebar.classList.add('collapsed');
  }

  // hamburger toggles (menuToggle used as fallback on many pages)
  const _hamb = hamburger || menuToggle;
  if(_hamb){
    _hamb.addEventListener('click', (e)=>{
      const isOpen = sidebar.classList.contains('open');
      if(isOpen) closeSidebar(); else openSidebar();
    });
  }

  // header menu button (duplicate hookup to be robust)
  if(menuToggle){
    menuToggle.addEventListener('click', (e) => {
      const isOpen = sidebar.classList.contains('open') && !sidebar.classList.contains('hidden');
      if(isOpen) closeSidebar(); else openSidebar();
    });
  }

  // overlay closes
  if(activeOverlay){
    activeOverlay.addEventListener('click', ()=>{
      closeSidebar();
    });
  }

  // escape closes sidebar
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape') closeSidebar();
  });

  // theme toggle (persist)
  if(themeToggle){
    // unified theme applyer that sets dataset and class
    const applyTheme = (mode) => {
      if(mode === 'dark') {
        document.documentElement.classList.add('theme-dark');
        document.documentElement.dataset.theme = 'dark';
      } else {
        document.documentElement.classList.remove('theme-dark');
        document.documentElement.dataset.theme = 'light';
      }
      themeToggle.setAttribute('aria-pressed', mode === 'dark' ? 'true' : 'false');
    };

    // load saved theme (prefer 'theme' key)
    const saved = localStorage.getItem('theme') || localStorage.getItem('site-theme');
    if(saved) applyTheme(saved);

    themeToggle.addEventListener('click', ()=>{
      const current = document.documentElement.dataset.theme || (document.documentElement.classList.contains('theme-dark') ? 'dark' : 'light');
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      // write both for compatibility
      localStorage.setItem('theme', next);
      localStorage.setItem('site-theme', next);
    });
  }

  // respond to resize to reset sidebar state
  window.addEventListener('resize', debounce(()=>{
    if(window.innerWidth > 768){
      // on large screens ensure sidebar is visible and remove transient mobile-hidden state
      sidebar.classList.remove('collapsed');
      sidebar.classList.remove('open');
      sidebar.classList.remove('hidden');
      if(activeOverlay) activeOverlay.classList.remove('show');
      document.body.style.overflow = '';
    } else {
      sidebar.classList.add('collapsed');
    }
  }, 150));
}

// ========== MODAL FUNCTIONS ==========
// ========== BUTTONS: GRADIENT HOVER ==========
function initGradientHoverButton() {
  // No extra JS needed, pure CSS effect
}

// ========== BUTTONS: RIPPLE EFFECT ==========
function initRippleButton() {
  const rippleBtn = document.querySelector('.btn-ripple');
  if (!rippleBtn) return;
  rippleBtn.addEventListener('click', function(e) {
    const circle = document.createElement('span');
    circle.classList.add('ripple');
    const rect = rippleBtn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = size + 'px';
    circle.style.left = (e.clientX - rect.left - size/2) + 'px';
    circle.style.top = (e.clientY - rect.top - size/2) + 'px';
    rippleBtn.appendChild(circle);
    circle.addEventListener('animationend', () => {
      circle.remove();
    });
  });
}

// ========== BUTTONS: 3D PRESSABLE ==========
function init3DButton() {
  const btn3d = document.querySelector('.btn-3d');
  if (!btn3d) return;
  btn3d.addEventListener('mousedown', function() {
    btn3d.classList.add('pressed');
  });
  btn3d.addEventListener('mouseup', function() {
    btn3d.classList.remove('pressed');
  });
  btn3d.addEventListener('mouseleave', function() {
    btn3d.classList.remove('pressed');
  });
}

// Compatibility / explicit simple handlers (matches user's snippet expectations)
(function attachSimpleToggles(){
  // run after DOM ready
  function setup(){
    // Sidebar toggle (kebab-case id)
    const compatMenu = document.getElementById('menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    if(compatMenu && sidebar){
      compatMenu.addEventListener('click', () => {
        // Prefer central open/close helpers if present
        if (typeof openSidebar === 'function' && typeof closeSidebar === 'function') {
          const isOpen = sidebar.classList.contains('open') && !sidebar.classList.contains('hidden');
          if (isOpen) closeSidebar(); else openSidebar();
          // aria-expanded is handled inside helpers
        } else {
          // fallback
          const isHidden = sidebar.classList.toggle('hidden');
          compatMenu.setAttribute('aria-expanded', String(!isHidden));
        }
      });
    }

    // Theme toggle (kebab-case id)
    const compatTheme = document.getElementById('theme-toggle');
    if(compatTheme){
      compatTheme.addEventListener('click', () => {
        const html = document.documentElement;
        const newTheme = html.dataset.theme === 'dark' ? 'light' : 'dark';
        html.dataset.theme = newTheme;
        // keep the class-based system in sync for older code
        if(newTheme === 'dark') html.classList.add('theme-dark'); else html.classList.remove('theme-dark');
        localStorage.setItem('theme', newTheme);
        // mirror legacy key too
        localStorage.setItem('site-theme', newTheme);
        compatTheme.setAttribute('aria-pressed', newTheme === 'dark' ? 'true' : 'false');
      });
    }

    // Apply saved theme on DOMContentLoaded if not already set
    const saved = localStorage.getItem('theme') || localStorage.getItem('site-theme');
    if(saved) {
      document.documentElement.dataset.theme = saved;
      if(saved === 'dark') document.documentElement.classList.add('theme-dark');
      else document.documentElement.classList.remove('theme-dark');
    }
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();

// ========== BUTTONS: LOADING/SPINNER ==========
function initLoadingButton() {
  const loadingBtn = document.querySelector('.btn-loading');
  if (!loadingBtn) return;
  const text = loadingBtn.querySelector('.btn-loading-text');
  const spinner = loadingBtn.querySelector('.btn-spinner');
  loadingBtn.addEventListener('click', function() {
    if (spinner.style.display === 'none') {
      text.style.display = 'none';
      spinner.style.display = 'inline-block';
      loadingBtn.disabled = true;
      setTimeout(() => {
        spinner.style.display = 'none';
        text.style.display = 'inline';
        loadingBtn.disabled = false;
      }, 2000);
    }
  });
}
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  // Portal modal: brief body warp
  if (modal.dataset.mtype === 'portal') {
    document.body.style.transition = 'transform 0.45s ease';
    document.body.style.transform = 'scale(0.985) translateZ(-6px)';
    setTimeout(() => { document.body.style.transform = ''; }, 600);
  }

  // Progressive stacking: keep previous visible faintly
  if (modal.dataset.mtype === 'progressive') {
    // add show to keep stacking state
    modal.classList.add('show');
    // leave earlier progressive modals faintly visible
    document.querySelectorAll('.modal.progressive').forEach(m => {
      if (m !== modal && m.classList.contains('show')) {
        m.style.opacity = '0.6';
        m.style.transform = 'translateY(12px) scale(.98)';
      }
    });
    return;
  }

  modal.classList.add('show');

  // Conversation modal: simulate message sequence
  if (modal.dataset.mtype === 'conversation') {
    const box = modal.querySelector('.conversation-messages');
    box.innerHTML = '';
    const messages = ['Hi — I can help you get started.', 'Would you like a quick tour?', 'You can close this anytime.'];
    messages.forEach((msg, i) => {
      setTimeout(() => {
        const el = document.createElement('div'); el.className = 'msg'; el.textContent = msg; box.appendChild(el);
      }, 400 + i * 700);
    });
  }

  // Spotlight: position the spotlight center near event if present
  if (modal.dataset.mtype === 'spotlight' && openModal._lastEvent) {
    const e = openModal._lastEvent;
    const sx = (e.clientX / window.innerWidth) * 100;
    const sy = (e.clientY / window.innerHeight) * 100;
    modal.style.setProperty('--sx', sx + '%');
    modal.style.setProperty('--sy', sy + '%');
    openModal._lastEvent = null;
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('show');
  // restore progressive previous styles
  if (modal.dataset.mtype === 'progressive') {
    setTimeout(() => {
      document.querySelectorAll('.modal.progressive').forEach(m => { m.style.opacity = ''; m.style.transform = ''; });
    }, 200);
  }
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal')) {
    e.target.classList.remove('show');
  }
});

// ========== TOAST NOTIFICATIONS ==========
function showToast(type) {
  const toastContainer = document.getElementById('toastContainer');
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const messages = {
    success: '✓ Success! Action completed successfully.',
    error: '✕ Error! Something went wrong.'
  };
  
  toast.textContent = messages[type] || 'Notification';
  
  toastContainer.appendChild(toast);
  
  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// ========== PROGRESS BAR ANIMATION ==========
function animateProgress() {
  const progressBar = document.getElementById('animatedBar');
  if (progressBar) {
    progressBar.style.width = '0%';
    
    setTimeout(() => {
      progressBar.style.width = '100%';
      progressBar.textContent = '100%';
    }, 100);
    
    // Update percentage during animation
    let width = 0;
    const interval = setInterval(() => {
      if (width >= 100) {
        clearInterval(interval);
      } else {
        width += 2;
        progressBar.textContent = width + '%';
      }
    }, 40);
  }
}

// ========== DROPDOWNS ==========
function initDropdowns() {
  const dropdowns = document.querySelectorAll('.dropdown');
  
  dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.dropdown-toggle');
    
    if (toggle) {
      toggle.addEventListener('click', function(e) {
        e.stopPropagation();
        
        // Close other dropdowns
        dropdowns.forEach(d => {
          if (d !== dropdown) {
            d.classList.remove('active');
          }
        });
        
        // Toggle current dropdown
        dropdown.classList.toggle('active');
      });
    }
  });
  
  // Close dropdowns when clicking outside
  document.addEventListener('click', function() {
    dropdowns.forEach(dropdown => {
      dropdown.classList.remove('active');
    });
  });
  
  // Prevent closing when clicking inside dropdown menu
  document.querySelectorAll('.dropdown-menu').forEach(menu => {
    menu.addEventListener('click', function(e) {
      e.stopPropagation();
    });
  });
}

// ========== TABS ==========
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const tabId = this.getAttribute('data-tab');
      const tabsContainer = this.closest('.tabs');
      
      // Remove active class from all buttons and panes
      tabsContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      tabsContainer.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      
      // Add active class to clicked button and corresponding pane
      this.classList.add('active');
      const targetPane = document.getElementById(tabId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });
}

// ===== Advanced Tabs Initialization =====
function initAdvancedTabs() {
  initSlidingInkTabs();
  init3DPerspectiveTabs();
  initIconMorphTabs();
  initProgressiveRevealTabs();
  initHoverPeekTabs();
}

// Sliding Ink Tab
function initSlidingInkTabs() {
  document.querySelectorAll('.tabs-ink').forEach(wrap => {
    const nav = wrap.querySelector('.ink-nav');
    const ink = nav && nav.querySelector('.ink-bar');
    const btns = Array.from(nav.querySelectorAll('.tab-btn'));
    if (!nav || !ink || !btns.length) return;

    function positionInk(activeBtn) {
      const r = activeBtn.getBoundingClientRect();
      const nr = nav.getBoundingClientRect();
      const left = r.left - nr.left + 6;
      ink.style.transform = `translateX(${left}px)`;
      ink.style.width = (r.width - 12) + 'px';
    }

    // init position
    const active = nav.querySelector('.tab-btn.active') || btns[0];
    positionInk(active);

    btns.forEach(b => {
      b.addEventListener('click', (e) => {
        // delegate to existing initTabs behavior by dispatching click
        b.dispatchEvent(new Event('click'));
        btns.forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        btns.forEach(x => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
        positionInk(b);
      });
      // reposition on resize
      window.addEventListener('resize', () => { if (b.classList.contains('active')) positionInk(b); });
    });
  });
}

// 3D Perspective Tabs
function init3DPerspectiveTabs() {
  document.querySelectorAll('.tabs-3d').forEach(wrap => {
    const nav = wrap.querySelector('.tab-nav-3d');
    const btns = Array.from(nav.querySelectorAll('.tab-btn'));
    const panes = Array.from(wrap.querySelectorAll('.tab-pane'));
    if (!btns.length || !panes.length) return;

    btns.forEach(b => b.addEventListener('click', () => {
      // let initTabs handle active classes on panes; just add a small rotational cue
      panes.forEach(p => { if (p.classList.contains('active')) p.style.transform = 'rotateX(0deg) translateY(0)'; });
      // animate incoming pane
      const target = document.getElementById(b.getAttribute('data-tab'));
      if (target) {
        target.style.transform = 'rotateX(8deg) translateY(8px)';
        requestAnimationFrame(() => { target.style.transform = 'rotateX(0deg) translateY(0)'; });
      }
    }));
  });
}

// Icon Morph Tabs
function initIconMorphTabs() {
  document.querySelectorAll('.tabs-iconmorph').forEach(wrap => {
    const nav = wrap.querySelector('.icon-nav');
    const btns = Array.from(nav.querySelectorAll('.tab-btn'));
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      const icon = b.querySelector('.icon-morph');
      if (icon) {
        icon.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18) translateY(-2px)' }, { transform: 'scale(1)' }], { duration: 420 });
      }
    }));
  });
}

// Progressive Reveal Tabs
function initProgressiveRevealTabs() {
  document.querySelectorAll('.tabs-reveal').forEach(wrap => {
    const nav = wrap.querySelector('.reveal-nav');
    const btns = Array.from(nav.querySelectorAll('.tab-btn'));
    btns.forEach(b => b.addEventListener('click', () => {
      // after activation, stagger child elements of the pane
      const id = b.getAttribute('data-tab');
      const pane = document.getElementById(id);
      if (!pane) return;
      // give children staggered reveal
      const children = Array.from(pane.children);
      children.forEach((c, i) => {
        c.style.opacity = '0';
        c.style.transform = 'translateY(8px)';
        setTimeout(() => { c.style.transition = 'opacity .36s ease, transform .36s ease'; c.style.opacity = '1'; c.style.transform = 'translateY(0)'; }, 80 + i * 90);
      });
    }));
  });
}

// Hover Peek Tabs (also works for keyboard focus)
function initHoverPeekTabs() {
  document.querySelectorAll('.tabs-hoverpeek').forEach(wrap => {
    const nav = wrap.querySelector('.peek-nav');
    const btns = Array.from(nav.querySelectorAll('.tab-btn'));
    btns.forEach(b => {
      const preview = b.querySelector('.peek-preview');
      if (!preview) return;
      // expose preview on keyboard focus as well
      b.addEventListener('focus', () => { preview.style.opacity = '1'; preview.style.transform = 'translateY(-50%) translateX(0)'; });
      b.addEventListener('blur', () => { preview.style.opacity = '0'; preview.style.transform = 'translateY(-50%) translateX(8px)'; });
    });
    // wire clicks to default tab activation
    btns.forEach(b => b.addEventListener('click', () => { btns.forEach(x => x.classList.remove('active')); b.classList.add('active'); }));
  });
}

// ========== ACCORDIONS ==========
function initAccordions() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  
  accordionHeaders.forEach(header => {
    header.addEventListener('click', function() {
      const accordionItem = this.parentElement;
      const isActive = accordionItem.classList.contains('active');
      
      // Close all accordion items
      document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
      });
      
      // Open clicked item if it wasn't active
      if (!isActive) {
        accordionItem.classList.add('active');
      }
    });
  });
}

// ===== Advanced Accordion Concepts =====
function initAdvancedAccordions() {
  initLayeredDepthAccordion();
  initMagneticFlowAccordion();
  initNarrativeAccordion();
  initSplitViewAccordion();
  initInteractiveContentAccordion();
}

// Utility to close siblings
function closeSiblings(container, keepIndex) {
  container.querySelectorAll('.accordion-item').forEach((it, idx) => {
    if (idx !== keepIndex) {
      it.classList.remove('open');
      const btn = it.querySelector('.accordion-header'); if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  });
}

// 1) Layered Depth
function initLayeredDepthAccordion() {
  document.querySelectorAll('.layered-acc').forEach(acc => {
    const items = Array.from(acc.querySelectorAll('.accordion-item'));
    items.forEach((it, idx) => {
      const btn = it.querySelector('.accordion-header');
      const panel = it.querySelector('.accordion-content');
      btn.addEventListener('click', () => {
        const open = it.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        if (open) {
          closeSiblings(acc, idx);
          // slightly offset non-open items to feel layered
          items.forEach((o, j) => { if (o !== it) o.style.transform = `translateY(${4 + Math.abs(j-idx)*2}px) translateZ(0)`; else o.style.transform = '' });
          it.style.zIndex = 60;
        } else {
          // reset
          items.forEach(o => { o.style.transform = ''; o.style.zIndex = ''; });
        }
        // expand/collapse height
        if (open) { panel.style.maxHeight = panel.scrollHeight + 'px'; } else { panel.style.maxHeight = '0'; }
      });
      // keyboard
      btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); } });
    });
  });
}

// 2) Magnetic Flow
function initMagneticFlowAccordion() {
  document.querySelectorAll('.magnetic-acc').forEach(acc => {
    const items = Array.from(acc.querySelectorAll('.accordion-item'));
    items.forEach((it, idx) => {
      const btn = it.querySelector('.accordion-header');
      const panel = it.querySelector('.accordion-content');
      btn.addEventListener('click', () => {
        const open = it.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        if (open) {
          // others repel
          items.forEach((o, j) => {
            o.classList.remove('repel-left','repel-right');
            if (o !== it) {
              if (j < idx) o.classList.add('repel-left'); else o.classList.add('repel-right');
            }
            // collapse others content
            const p = o.querySelector('.accordion-content'); if (p) p.style.maxHeight = '0';
          });
          panel.style.maxHeight = panel.scrollHeight + 'px';
        } else {
          items.forEach(o => { o.classList.remove('repel-left','repel-right'); const p = o.querySelector('.accordion-content'); if (p) p.style.maxHeight = '0'; });
        }
      });
      btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); } });
    });
  });
}

// 3) Narrative Accordion
function initNarrativeAccordion() {
  document.querySelectorAll('.narrative-acc').forEach(acc => {
    const items = Array.from(acc.querySelectorAll('.accordion-item'));
    items.forEach((it, idx) => {
      const btn = it.querySelector('.accordion-header');
      const panel = it.querySelector('.accordion-content');
      const nextBtns = it.querySelectorAll('.narrative-next');
      btn.addEventListener('click', () => {
        const open = it.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        // highlight
        if (open) {
          it.classList.remove('nudge-next');
          panel.style.maxHeight = panel.scrollHeight + 'px';
          // remove open from others
          items.forEach((o, j) => { if (o !== it) { o.classList.remove('open'); o.querySelector('.accordion-header').setAttribute('aria-expanded','false'); o.querySelector('.accordion-content').style.maxHeight = '0'; } });
        } else {
          panel.style.maxHeight = '0';
        }
        // if closing, nudge next one
        if (!open) {
          const next = items[idx+1]; if (next) { next.classList.add('nudge-next'); setTimeout(() => next.classList.remove('nudge-next'), 900); }
        }
      });
      nextBtns.forEach(nb => nb.addEventListener('click', () => { const nextIdx = parseInt(nb.getAttribute('data-next'),10); const next = items[nextIdx]; if (next) { next.querySelector('.accordion-header').click(); } }));
      btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); } });
    });
  });
}

// 4) Split-View Accordion
function initSplitViewAccordion() {
  document.querySelectorAll('.split-acc').forEach(root => {
    const items = Array.from(root.querySelectorAll('.split-item'));
    const panels = Array.from(root.querySelectorAll('.split-panel'));
    items.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        items.forEach(b => b.setAttribute('aria-selected','false'));
        btn.setAttribute('aria-selected','true');
        const target = btn.getAttribute('data-target');
        panels.forEach(p => p.classList.toggle('active', p.id === target));
      });
      btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); } });
    });
  });
}

// 5) Interactive Content Accordion
function initInteractiveContentAccordion() {
  document.querySelectorAll('.interactive-acc').forEach(acc => {
    const items = Array.from(acc.querySelectorAll('.accordion-item'));
    items.forEach((it) => {
      const btn = it.querySelector('.accordion-header');
      const panel = it.querySelector('.accordion-content');
      btn.addEventListener('click', () => {
        const open = it.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        if (open) { panel.style.maxHeight = panel.scrollHeight + 'px';
          // animate embedded controls (simple fade-in)
          Array.from(panel.querySelectorAll('button, input')).forEach((el,i) => { el.style.opacity = 0; setTimeout(()=>el.style.transition='opacity .3s ease',20); setTimeout(()=>el.style.opacity = 1, 60 + i*80); });
        } else { panel.style.maxHeight = '0'; }
      });
      btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); } });
    });
  });
}

// ========== BUTTON INTERACTIONS ==========
// Add click feedback to all buttons
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('btn')) {
    const btn = e.target;
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      btn.style.transform = '';
    }, 100);
  }
});

// Capture clicks for spotlight positioning
document.querySelectorAll('button[onclick^="openModal(\'spotlightModal\'")], button[onclick*="spotlightModal"]').forEach(btn => {
  btn.addEventListener('click', function(e) {
    openModal._lastEvent = e;
  });
});

// ========== INPUT VALIDATIONS ==========
const inputs = document.querySelectorAll('.input');

inputs.forEach(input => {
  input.addEventListener('focus', function() {
    this.parentElement.classList.add('focused');
  });
  input.addEventListener('blur', function() {
    this.parentElement.classList.remove('focused');
    // Simple validation
    if (this.value.trim() === '' && this.hasAttribute('required')) {
      this.style.borderColor = 'var(--danger)';
    } else {
      this.style.borderColor = '';
    }
  });
});

// ========== SMOOTH SCROLL FOR ALL LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ========== COPY CODE FUNCTIONALITY ==========
function copyCode(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    const text = element.textContent;
    navigator.clipboard.writeText(text).then(() => {
      showToast('success');
    }).catch(() => {
      showToast('error');
    });
  }
}

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
// Replace earlier inline-style observer with class-based reveal using .visible
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.3, rootMargin: '0px 0px -20px 0px' });

// Initialize component sections for class-based reveals
document.querySelectorAll('.component-section').forEach(section => {
  section.classList.add('reveal-on-scroll');
  revealObserver.observe(section);
});

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', function(e) {
  // Escape key closes modals
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal.show').forEach(modal => {
      modal.classList.remove('show');
    });
    
    // Close dropdowns
    document.querySelectorAll('.dropdown.active').forEach(dropdown => {
      dropdown.classList.remove('active');
    });
  }
});

// ========== PERFORMANCE LOGGING ==========
window.addEventListener('load', function() {
  const loadTime = performance.now();
  console.log(`⚡ Page loaded in ${loadTime.toFixed(2)}ms`);
  
  // Log number of components
  const componentsCount = document.querySelectorAll('.component-section').length;
  console.log(`📦 ${componentsCount} component sections loaded`);
});

// ========== THEME PREFERENCE ==========
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

if (prefersDarkScheme.matches) {
  console.log('🌙 User prefers dark mode');
} else {
  console.log('☀️ User prefers light mode');
}

// ========== UTILITY FUNCTIONS ==========
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// ========== ASCII ART LOGO ==========
console.log(`
┌─────────────────────────────────────────┐
│                                         │
│    UI/UX Component Library              │
│    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━         │
│                                         │
│    📚 12+ Component Categories          │
│    🎨 Modern & Clean Design             │
│    ⚡ Smooth Animations                 │
│    📱 Fully Responsive                  │
│                                         │
└─────────────────────────────────────────┘

💡 Tip: Click on components in the sidebar to navigate!
`);
