(function () {
  const style = document.createElement('style');
  style.textContent = `
    /* 1. Branded Welcome Splash Screen */
    #psoWelcomeSplash {
      position: fixed;
      inset: 0;
      background: radial-gradient(circle at center, #0c192c 0%, #03050a 70%);
      z-index: 12000;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 24px;
      color: #f8fafc;
      font-family: 'Plus Jakarta Sans', 'Noto Sans Telugu', system-ui, sans-serif;
      transition: opacity 0.65s ease, visibility 0.65s ease;
    }
    #psoWelcomeSplash.hide {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .ws-logo-ring {
      width: 92px; height: 92px;
      border-radius: 50%;
      background: conic-gradient(from 0deg, #38bdf8, #1e40af, #f59e0b, #38bdf8);
      padding: 3px;
      display: grid; place-items: center;
      box-shadow: 0 0 45px rgba(56, 189, 248, 0.45);
      margin-bottom: 22px;
      animation: wsPulse 2s ease-in-out infinite;
    }
    @keyframes wsPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.06); }
    }
    .ws-logo-inner {
      width: 100%; height: 100%;
      border-radius: 50%;
      background: #090d16;
      display: grid; place-items: center;
      overflow: hidden;
      font-weight: 900; font-size: 20px; color: #f8fafc; letter-spacing: 1px;
    }
    .ws-logo-inner img { width: 100%; height: 100%; object-fit: cover; }
    .ws-kicker {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.76rem;
      letter-spacing: 3.5px;
      color: #38bdf8;
      text-transform: uppercase;
      margin-bottom: 8px;
      font-weight: 700;
    }
    .ws-title {
      font-size: clamp(1.9rem, 5vw, 3.2rem);
      font-weight: 900;
      letter-spacing: -0.8px;
      margin-bottom: 10px;
      background: linear-gradient(135deg, #ffffff 30%, #38bdf8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .ws-sub {
      font-size: 0.96rem;
      color: #94a3b8;
      max-width: 500px;
      margin-bottom: 28px;
    }
    .ws-bar {
      width: 220px; height: 3px;
      background: rgba(255,255,255,0.1);
      border-radius: 999px; overflow: hidden;
    }
    .ws-bar-fill {
      height: 100%; width: 0%;
      background: linear-gradient(90deg, #38bdf8, #f59e0b);
      animation: wsLoad 2.1s ease forwards;
    }
    @keyframes wsLoad { to { width: 100%; } }
    .ws-skip {
      margin-top: 20px;
      background: transparent;
      border: 1px solid rgba(255,255,255,0.2);
      color: #cbd5e1;
      padding: 6px 16px;
      border-radius: 999px;
      font-size: 0.75rem;
      cursor: pointer;
    }

    /* 2. Full-Screen 3D Spiral Overlay */
    #pso3dOverlay {
      position: fixed;
      inset: 0;
      background: #03050a;
      color: #f8fafc;
      z-index: 9999;
      display: none;
      overflow: hidden;
      user-select: none;
      touch-action: none;
      font-family: 'Plus Jakarta Sans', 'Noto Sans Telugu', system-ui, sans-serif;
    }
    #pso3dOverlay.open { display: block; animation: p3dFade 0.35s ease; }
    @keyframes p3dFade { from { opacity: 0; } to { opacity: 1; } }

    #p3dParticles {
      position: fixed; inset: 0;
      width: 100vw; height: 100vh;
      pointer-events: none; z-index: 1;
      opacity: 0.55;
    }

    .p3d-progress-track {
      position: fixed; top: 0; left: 0; width: 100%; height: 2px;
      background: rgba(255,255,255,0.06); z-index: 30;
    }
    #p3dProgressFill {
      height: 100%; width: 12.5%;
      background: linear-gradient(90deg, #38bdf8, #f59e0b);
      transition: width 0.3s ease;
    }

    #p3dGlow {
      position: fixed; top: 50%; left: 50%;
      width: 620px; height: 620px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: radial-gradient(circle, rgba(56, 189, 248, 0.16), transparent 68%);
      filter: blur(70px);
      pointer-events: none;
      transition: background 0.7s ease;
      z-index: 0;
    }

    #pso3dOverlay::before {
      content: ""; position: fixed; inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
      background-size: 72px 72px;
      mask-image: radial-gradient(circle at center, black 40%, transparent 90%);
      -webkit-mask-image: radial-gradient(circle at center, black 40%, transparent 90%);
      pointer-events: none;
      z-index: 1;
    }

    .p3d-top {
      position: fixed; top: 0; left: 0; width: 100%;
      padding: 18px 24px;
      display: flex; justify-content: space-between; align-items: center;
      z-index: 25;
    }
    .p3d-brand-wrap { display: flex; align-items: center; gap: 12px; }
    .p3d-logo-3d {
      width: 46px; height: 46px; border-radius: 50%;
      background: conic-gradient(from 0deg, #38bdf8, #1e40af, #f59e0b, #38bdf8);
      padding: 2px; display: grid; place-items: center;
      box-shadow: 0 0 24px rgba(56, 189, 248, 0.35);
      animation: p3dSpin 8s linear infinite;
    }
    @keyframes p3dSpin {
      0% { transform: perspective(400px) rotateY(-12deg); }
      50% { transform: perspective(400px) rotateY(12deg); }
      100% { transform: perspective(400px) rotateY(-12deg); }
    }
    .p3d-logo-inner {
      width: 100%; height: 100%; border-radius: 50%;
      background: #090d16; display: grid; place-items: center;
      overflow: hidden; font-weight: 800; font-size: 12px; color: #f8fafc; letter-spacing: 0.8px;
    }
    .p3d-logo-inner img { width: 100%; height: 100%; object-fit: cover; }
    .p3d-brand-text strong { display: block; font-size: 14px; font-weight: 800; letter-spacing: 0.6px; }
    .p3d-brand-text small { display: block; font-size: 9.5px; color: #94a3b8; letter-spacing: 1.4px; font-weight: 600; }

    .p3d-welcome-pill {
      display: flex; align-items: center; gap: 10px;
      font-size: 11px; font-weight: 700; letter-spacing: 1.8px; color: #cbd5e1;
      padding: 6px 16px; border-radius: 999px;
      border: 1px solid rgba(56, 189, 248, 0.25);
      background: rgba(56, 189, 248, 0.06);
    }
    .p3d-welcome-pill b { color: #38bdf8; }

    .p3d-top-actions { display: flex; gap: 8px; }
    .p3d-menu-btn, .p3d-close {
      padding: 9px 18px; border-radius: 999px;
      font-weight: 700; font-size: 12.5px; letter-spacing: 0.4px;
      cursor: pointer; transition: all 0.2s ease;
    }
    .p3d-menu-btn { background: #38bdf8; color: #03050a; border: none; }
    .p3d-menu-btn:hover { background: #7dd3fc; }
    .p3d-close {
      background: rgba(255,255,255,0.06); color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.15);
    }
    .p3d-close:hover { background: rgba(255,255,255,0.15); }

    .p3d-watermark {
      position: fixed; top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      font-size: clamp(100px, 24vw, 240px);
      font-weight: 900; color: rgba(255, 255, 255, 0.022);
      letter-spacing: 18px; pointer-events: none; z-index: 1;
    }

    .p3d-dots {
      position: fixed; right: 20px; top: 50%;
      transform: translateY(-50%);
      display: flex; flex-direction: column; gap: 10px; z-index: 25;
    }
    .p3d-dot {
      width: 7px; height: 7px; border-radius: 50%;
      background: rgba(255,255,255,0.2); border: none; padding: 0; cursor: pointer;
      transition: all 0.3s ease;
    }
    .p3d-dot.active {
      height: 22px; border-radius: 999px;
      background: #38bdf8; box-shadow: 0 0 12px rgba(56, 189, 248, 0.7);
    }

    .p3d-stage {
      position: fixed; inset: 0;
      perspective: 1200px;
      display: flex; align-items: center; justify-content: center;
      cursor: grab; z-index: 5;
    }
    .p3d-stage:active { cursor: grabbing; }
    .p3d-carousel {
      position: relative; width: 325px; height: 220px;
      transform-style: preserve-3d;
    }
    .p3d-card {
      position: absolute; inset: 0;
      border-radius: 22px; padding: 24px;
      display: flex; flex-direction: column; justify-content: space-between;
      color: #f8fafc; text-decoration: none;
      background: rgba(13, 19, 33, 0.86);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(255, 255, 255, 0.12);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75);
      overflow: hidden;
      transition: border-color 0.35s ease;
      cursor: pointer;
    }
    .p3d-card::before {
      content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3px;
      background: var(--accent, #38bdf8);
    }
    .p3d-card.is-active { border-color: var(--accent, #38bdf8); }
    .p3d-card-top { display: flex; justify-content: space-between; align-items: center; }
    .p3d-badge {
      font-size: 9.5px; font-weight: 800; letter-spacing: 1px;
      padding: 4px 10px; border-radius: 999px;
      background: rgba(255,255,255,0.07);
      border: 1px solid rgba(255,255,255,0.12);
      color: var(--accent, #38bdf8);
    }
    .p3d-num { font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.35); letter-spacing: 1px; }
    .p3d-card h2 { font-size: 20px; font-weight: 800; margin: 0 0 6px 0; letter-spacing: -0.2px; }
    .p3d-card p { font-size: 12.5px; color: #cbd5e1; margin: 0; line-height: 1.45; }
    .p3d-open { font-size: 12px; font-weight: 700; color: #f8fafc; display: inline-flex; align-items: center; gap: 6px; }
    .p3d-open span { color: var(--accent, #38bdf8); font-size: 14px; }

    .p3d-controls-wrap {
      position: fixed; bottom: 84px; left: 50%;
      transform: translateX(-50%); text-align: center; z-index: 25;
    }
    .p3d-controls { display: flex; gap: 10px; justify-content: center; margin-bottom: 8px; }
    .p3d-ctrl {
      width: 42px; height: 42px; border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.16);
      background: rgba(15, 23, 42, 0.7); color: #f8fafc;
      font-size: 15px; cursor: pointer; backdrop-filter: blur(10px);
    }
    .p3d-ctrl:hover { border-color: #38bdf8; color: #38bdf8; }
    .p3d-hint { font-size: 9.5px; letter-spacing: 2.2px; color: #64748b; margin: 0; }

    .p3d-bottom {
      position: fixed; bottom: 18px; left: 24px; right: 24px;
      display: flex; justify-content: space-between; align-items: center; z-index: 25;
    }
    .p3d-founder { display: flex; align-items: center; gap: 10px; }
    .p3d-founder img {
      width: 38px; height: 38px; border-radius: 50%;
      object-fit: cover; object-position: top;
      border: 1.5px solid #f59e0b;
    }
    .p3d-founder small { display: block; font-size: 8.5px; color: #94a3b8; letter-spacing: 1.2px; font-weight: 700; }
    .p3d-founder strong { font-size: 12.5px; color: #f8fafc; }
    .p3d-credit { font-size: 10px; color: #64748b; letter-spacing: 1px; font-weight: 600; }

    @media (max-width: 720px) {
      .p3d-dots, .p3d-credit, .p3d-welcome-pill { display: none; }
      .p3d-carousel { width: 285px; height: 210px; }
    }
  `;
  document.head.appendChild(style);

  // Determine if we are on the home page
  const path = window.location.pathname;
  const isHome = !window.location.hash && (path.endsWith('index.html') || path.endsWith('/') || path.endsWith('/PSO-ORG'));

  let splash = null;
  if (isHome) {
    splash = document.createElement('div');
    splash.id = 'psoWelcomeSplash';
    splash.innerHTML = `
      <div class="ws-logo-ring">
        <div class="ws-logo-inner" id="wsLogoInner">
          <img src="pso.png" alt="PSO" onerror="this.remove(); document.getElementById('wsLogoInner').textContent='PSO';">
        </div>
      </div>
      <div class="ws-kicker">PUBLIC SERVICE ORGANIZATION</div>
      <h1 class="ws-title">Welcome to PSO Career Hub</h1>
      <p class="ws-sub">A-to-Z Career Roadmaps • Entrance Exams • Scholarships • Free Study Materials</p>
      <div class="ws-bar"><div class="ws-bar-fill"></div></div>
      <button class="ws-skip" id="wsSkipBtn">Skip Intro →</button>
    `;
    document.body.appendChild(splash);
  }

  const overlay = document.createElement('div');
  overlay.id = 'pso3dOverlay';
  overlay.innerHTML = `
    <canvas id="p3dParticles"></canvas>
    <div class="p3d-progress-track"><div id="p3dProgressFill"></div></div>
    <div id="p3dGlow"></div>
    <div class="p3d-watermark">PSO</div>

    <div class="p3d-top">
      <div class="p3d-brand-wrap">
        <div class="p3d-logo-3d">
          <div class="p3d-logo-inner" id="p3dLogoInner">
            <img src="pso.png" alt="PSO" onerror="this.remove(); document.getElementById('p3dLogoInner').textContent='PSO';">
          </div>
        </div>
        <div class="p3d-brand-text">
          <strong>PSO</strong>
          <small>PUBLIC SERVICE ORGANIZATION</small>
        </div>
      </div>
      <div class="p3d-welcome-pill">WELCOME TO <b>PSO CAREER HUB</b> &nbsp;|&nbsp; <span id="p3dCounter">01 / 08</span></div>
      <div class="p3d-top-actions">
        <button class="p3d-menu-btn" id="p3dFullSiteBtn">Full Site ↗</button>
        <button class="p3d-close" id="p3dCloseBtn">✕</button>
      </div>
    </div>

    <div class="p3d-dots" id="p3dDots"></div>

    <div class="p3d-stage" id="p3dStage">
      <div class="p3d-carousel" id="p3dCarousel"></div>
    </div>

    <div class="p3d-controls-wrap">
      <div class="p3d-controls">
        <button class="p3d-ctrl" id="p3dPrev">↑</button>
        <button class="p3d-ctrl" id="p3dPause">⏸</button>
        <button class="p3d-ctrl" id="p3dNext">↓</button>
      </div>
      <p class="p3d-hint">SCROLL • DRAG • ARROW KEYS</p>
    </div>

    <div class="p3d-bottom">
      <div class="p3d-founder">
        <img src="kullayappa.jpeg" alt="K. Kullayappa" onerror="this.style.display='none'">
        <div>
          <small>FOUNDER & CHAIRMAN</small>
          <strong>Hon'ble Mr. K. Kullayappa</strong>
        </div>
      </div>
      <div class="p3d-credit">POWERED BY AVR TECH LABS</div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Floating Particles
  const pCanvas = document.getElementById('p3dParticles');
  const pCtx = pCanvas.getContext('2d');
  let particles = [];
  function resizeParticles() { pCanvas.width = window.innerWidth; pCanvas.height = window.innerHeight; }
  resizeParticles();
  window.addEventListener('resize', resizeParticles);
  for (let i = 0; i < 40; i++) {
    particles.push({
      x: Math.random() * pCanvas.width,
      y: Math.random() * pCanvas.height,
      r: Math.random() * 1.6 + 0.4,
      dx: (Math.random() - 0.5) * 0.35,
      dy: (Math.random() - 0.5) * 0.35
    });
  }
  function drawParticles() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    pCtx.fillStyle = 'rgba(56, 189, 248, 0.55)';
    particles.forEach((p) => {
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > pCanvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > pCanvas.height) p.dy *= -1;
      pCtx.beginPath(); pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); pCtx.fill();
    });
  }

  const items = [
    { badge: "MASTER MAP", title: "A-to-Z Career Roadmap", desc: "10th ➔ Inter / Diploma ➔ UG ➔ PG & Govt Jobs పూర్తి రూట్ మ్యాప్.", accent: "#38bdf8", glow: "rgba(56,189,248,0.2)", link: "roadmap.html" },
    { badge: "ENCYCLOPEDIA", title: "Detailed Course Guide", desc: "MPC, BiPC, CEC, MEC, HEC, Polytechnic, ITI, B.Tech & Degree.", accent: "#10b981", glow: "rgba(16,185,129,0.2)", link: "guidance.html" },
    { badge: "EXAMS & AID", title: "Exams & Scholarships", desc: "EAPCET, POLYCET, JEE, NEET, NSP & State Fee Reimbursement.", accent: "#f59e0b", glow: "rgba(245,158,11,0.2)", link: "exams.html" },
    { badge: "LIBRARY", title: "Materials, IMP & PYQs", desc: "Gun-Shot IMP Questions, Official Keys & Study Notes.", accent: "#a855f7", glow: "rgba(168,85,247,0.2)", link: "materials.html" },
    { badge: "ASSESSMENT", title: "Smart Career Quiz", desc: "4 ప్రశ్నలతో మీ భవిష్యత్తు మార్గాన్ని తెలుసుకోండి.", accent: "#f43f5e", glow: "rgba(244,63,94,0.2)", link: "quiz.html" },
    { badge: "SMART TOOLS", title: "Student Calculators", desc: "Age Eligibility, Marks to % & CGPA converters.", accent: "#14b8a6", glow: "rgba(20,184,166,0.2)", link: "index.html#student-tools" },
    { badge: "FREE BUILDER", title: "Instant Resume Maker", desc: "1-Click లో ప్రొఫెషనల్ PDF Resume తయారు చేసుకోండి.", accent: "#6366f1", glow: "rgba(99,102,241,0.2)", link: "index.html#resume-builder" },
    { badge: "LIVE FEED", title: "Latest Govt Updates", desc: "తాజా నోటిఫికేషన్లు & ఉద్యోగ వార్తలు.", accent: "#fb923c", glow: "rgba(251,146,60,0.2)", link: "index.html#news" }
  ];

  const carousel = document.getElementById('p3dCarousel');
  const stage = document.getElementById('p3dStage');
  const counterEl = document.getElementById('p3dCounter');
  const glowEl = document.getElementById('p3dGlow');
  const progressFill = document.getElementById('p3dProgressFill');
  const dotsWrap = document.getElementById('p3dDots');

  let progress = 0, target = 0, isPaused = false, isDragging = false, moved = false, startY = 0, animId = null, lastIdx = -1;
  const dots = [];

  const cards = items.map((item, i) => {
    const el = document.createElement('a');
    el.className = 'p3d-card';
    el.href = item.link;
    el.style.setProperty('--accent', item.accent);
    el.innerHTML = `
      <div class="p3d-card-top">
        <span class="p3d-badge">${item.badge}</span>
        <span class="p3d-num">${String(i + 1).padStart(2, '0')}</span>
      </div>
      <div>
        <h2>${item.title}</h2>
        <p>${item.desc}</p>
      </div>
      <span class="p3d-open">Explore Module <span>↗</span></span>
    `;

    // Click anywhere on ANY card to open directly (ignores drags)
    el.addEventListener('click', (e) => {
      if (moved) {
        e.preventDefault();
        return;
      }
      close3D();
    });
    carousel.appendChild(el);

    const dot = document.createElement('button');
    dot.className = 'p3d-dot';
    dot.addEventListener('click', () => {
      const total = items.length;
      const activeIdx = ((Math.round(progress) % total) + total) % total;
      let diff = i - activeIdx;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      target = Math.round(progress) + diff;
    });
    dotsWrap.appendChild(dot);
    dots.push(dot);
    return el;
  });

  function updateSpiral() {
    drawParticles();
    if (!isPaused && !isDragging) target += 0.0028;
    progress += (target - progress) * 0.085;
    const total = cards.length;
    const radius = window.innerWidth < 600 ? 225 : 340;
    const yStep = 144;

    const activeIdx = ((Math.round(progress) % total) + total) % total;
    if (activeIdx !== lastIdx) {
      lastIdx = activeIdx;
      counterEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      glowEl.style.background = `radial-gradient(circle, ${items[activeIdx].glow}, transparent 68%)`;
      progressFill.style.width = `${((activeIdx + 1) / total) * 100}%`;
      dots.forEach((d, idx) => d.classList.toggle('active', idx === activeIdx));
      cards.forEach((c, idx) => c.classList.toggle('is-active', idx === activeIdx));
    }

    cards.forEach((card, i) => {
      let offset = (i - progress) % total;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const angle = offset * 0.68;
      const x = Math.sin(angle) * radius * 0.72;
      const z = Math.cos(angle) * radius - radius;
      const y = offset * yStep;
      const rotY = -angle * (180 / Math.PI) * 0.62;
      const dist = Math.abs(offset);

      card.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg) scale(${Math.max(0.58, 1.07 - dist * 0.22)})`;
      card.style.filter = `blur(${Math.max(0, (dist - 0.35) * 3.5)}px)`;
      card.style.opacity = Math.max(0.14, 1 - dist * 0.34);
      card.style.zIndex = Math.round(100 - dist * 20);
    });
    animId = requestAnimationFrame(updateSpiral);
  }

  function open3D() { overlay.classList.add('open'); if (!animId) updateSpiral(); }
  function close3D() { overlay.classList.remove('open'); if (animId) { cancelAnimationFrame(animId); animId = null; } }

  // Splash Screen Transition -> 3D Spiral
  if (splash) {
    const finishSplash = () => {
      splash.classList.add('hide');
      open3D();
    };
    const splashTimer = setTimeout(finishSplash, 2200);
    document.getElementById('wsSkipBtn').addEventListener('click', () => {
      clearTimeout(splashTimer);
      finishSplash();
    });
  }

  document.getElementById('p3dCloseBtn').addEventListener('click', close3D);
  document.getElementById('p3dFullSiteBtn').addEventListener('click', close3D);

  overlay.addEventListener('wheel', (e) => { target += e.deltaY * 0.0025; });
  stage.addEventListener('pointerdown', (e) => { isDragging = true; moved = false; startY = e.clientY; });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    if (Math.abs(startY - e.clientY) > 6) moved = true;
    target += (startY - e.clientY) * 0.006;
    startY = e.clientY;
  });
  window.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    target = Math.round(target);
  });

  const pauseBtn = document.getElementById('p3dPause');
  document.getElementById('p3dPrev').addEventListener('click', () => target = Math.round(target) - 1);
  document.getElementById('p3dNext').addEventListener('click', () => target = Math.round(target) + 1);
  pauseBtn.addEventListener('click', () => { isPaused = !isPaused; pauseBtn.textContent = isPaused ? '▶' : '⏸'; });

  window.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') target = Math.round(target) + 1;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') target = Math.round(target) - 1;
    else if (e.key === ' ') { e.preventDefault(); isPaused = !isPaused; pauseBtn.textContent = isPaused ? '▶' : '⏸'; }
    else if (e.key === 'Escape') close3D();
  });

  // Subtle 3D Mouse Tilt on 2D Cards
  const tiltTargets = document.querySelectorAll('.portal-tile, .founder-card, .deep-detail-box');
  tiltTargets.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${y * -6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
})();
