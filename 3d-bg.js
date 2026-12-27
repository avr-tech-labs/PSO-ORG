(function () {
  const style = document.createElement('style');
  style.textContent = `
    .pso-3d-launch-btn {
      position: fixed;
      bottom: 78px;
      left: 16px;
      z-index: 1500;
      padding: 10px 18px;
      border-radius: 999px;
      border: 1px solid rgba(56, 189, 248, 0.5);
      background: linear-gradient(135deg, #090d16, #1e3a8a);
      color: #f8fafc;
      font-weight: 700;
      font-size: 13px;
      letter-spacing: 0.3px;
      cursor: pointer;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.65), inset 0 1px 0 rgba(255,255,255,0.2);
      display: inline-flex;
      align-items: center;
      gap: 7px;
      transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.25s ease;
    }
    .pso-3d-launch-btn:hover {
      transform: translateY(-2px) scale(1.03);
      box-shadow: 0 14px 36px rgba(37, 99, 235, 0.45);
    }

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

    /* Top Progress Bar */
    .p3d-progress-track {
      position: fixed;
      top: 0; left: 0; width: 100%; height: 2px;
      background: rgba(255,255,255,0.06);
      z-index: 30;
    }
    #p3dProgressFill {
      height: 100%; width: 12.5%;
      background: linear-gradient(90deg, #38bdf8, #f59e0b);
      transition: width 0.3s ease;
    }

    /* Ambient Spotlight */
    #p3dGlow {
      position: fixed;
      top: 50%; left: 50%;
      width: 600px; height: 600px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: radial-gradient(circle, rgba(56, 189, 248, 0.16), transparent 68%);
      filter: blur(65px);
      pointer-events: none;
      transition: background 0.7s ease;
    }

    /* Refined Architectural Grid */
    #pso3dOverlay::before {
      content: "";
      position: fixed;
      inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
      background-size: 72px 72px;
      mask-image: radial-gradient(circle at center, black 40%, transparent 90%);
      -webkit-mask-image: radial-gradient(circle at center, black 40%, transparent 90%);
      pointer-events: none;
    }

    /* Header Bar */
    .p3d-top {
      position: fixed;
      top: 0; left: 0; width: 100%;
      padding: 18px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 25;
    }
    .p3d-brand-wrap {
      display: flex; align-items: center; gap: 12px;
    }
    .p3d-logo-3d {
      width: 46px; height: 46px;
      border-radius: 50%;
      background: conic-gradient(from 0deg, #38bdf8, #1e40af, #f59e0b, #38bdf8);
      padding: 2px;
      display: grid; place-items: center;
      box-shadow: 0 0 24px rgba(56, 189, 248, 0.35);
      animation: p3dSpin 8s linear infinite;
    }
    @keyframes p3dSpin {
      0% { transform: perspective(400px) rotateY(-12deg); }
      50% { transform: perspective(400px) rotateY(12deg); }
      100% { transform: perspective(400px) rotateY(-12deg); }
    }
    .p3d-logo-inner {
      width: 100%; height: 100%;
      border-radius: 50%;
      background: #090d16;
      display: grid; place-items: center;
      overflow: hidden;
      font-weight: 800; font-size: 12px; color: #f8fafc; letter-spacing: 0.8px;
    }
    .p3d-logo-inner img { width: 100%; height: 100%; object-fit: cover; }
    .p3d-brand-text strong { display: block; font-size: 14px; font-weight: 800; letter-spacing: 0.6px; }
    .p3d-brand-text small { display: block; font-size: 9.5px; color: #94a3b8; letter-spacing: 1.4px; font-weight: 600; }

    .p3d-counter {
      font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: #cbd5e1;
      padding: 6px 14px; border-radius: 999px;
      border: 1px solid rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.03);
    }

    .p3d-top-actions { display: flex; gap: 8px; }
    .p3d-menu-btn, .p3d-close {
      padding: 9px 18px; border-radius: 999px;
      font-weight: 700; font-size: 12.5px; letter-spacing: 0.4px;
      cursor: pointer; transition: all 0.2s ease;
    }
    .p3d-menu-btn { background: #f8fafc; color: #090d16; border: none; }
    .p3d-menu-btn:hover { background: #e2e8f0; }
    .p3d-close {
      background: rgba(255,255,255,0.06); color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.15);
    }
    .p3d-close:hover { background: rgba(255,255,255,0.15); }

    /* Center Watermark */
    .p3d-watermark {
      position: fixed;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      font-size: clamp(100px, 24vw, 240px);
      font-weight: 900;
      color: rgba(255, 255, 255, 0.022);
      letter-spacing: 18px;
      pointer-events: none;
      z-index: 1;
    }

    /* Right Side Vertical Dots */
    .p3d-dots {
      position: fixed;
      right: 20px; top: 50%;
      transform: translateY(-50%);
      display: flex; flex-direction: column; gap: 10px;
      z-index: 25;
    }
    .p3d-dot {
      width: 7px; height: 7px; border-radius: 50%;
      background: rgba(255,255,255,0.2);
      border: none; padding: 0; cursor: pointer;
      transition: all 0.3s ease;
    }
    .p3d-dot.active {
      height: 22px; border-radius: 999px;
      background: #38bdf8;
      box-shadow: 0 0 12px rgba(56, 189, 248, 0.7);
    }

    /* 3D Stage & Glass Cards */
    .p3d-stage {
      position: fixed; inset: 0;
      perspective: 1200px;
      display: flex; align-items: center; justify-content: center;
      cursor: grab; z-index: 5;
    }
    .p3d-stage:active { cursor: grabbing; }
    .p3d-carousel {
      position: relative; width: 320px; height: 215px;
      transform-style: preserve-3d;
    }
    .p3d-card {
      position: absolute; inset: 0;
      border-radius: 22px; padding: 24px;
      display: flex; flex-direction: column; justify-content: space-between;
      color: #f8fafc; text-decoration: none;
      background: rgba(13, 19, 33, 0.82);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(255, 255, 255, 0.12);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75);
      overflow: hidden;
      transition: border-color 0.35s ease;
    }
    .p3d-card::before {
      content: "";
      position: absolute;
      top: 0; left: 0; right: 0; height: 3px;
      background: var(--accent, #38bdf8);
    }
    .p3d-card::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%);
      pointer-events: none;
    }
    .p3d-card.is-active {
      border-color: var(--accent, #38bdf8);
    }
    .p3d-card-top {
      display: flex; justify-content: space-between; align-items: center;
    }
    .p3d-badge {
      font-size: 9.5px; font-weight: 800; letter-spacing: 1px;
      padding: 4px 10px; border-radius: 999px;
      background: rgba(255,255,255,0.07);
      border: 1px solid rgba(255,255,255,0.12);
      color: var(--accent, #38bdf8);
    }
    .p3d-num {
      font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.35);
      letter-spacing: 1px;
    }
    .p3d-card h2 {
      font-size: 20px; font-weight: 800; margin: 0 0 6px 0; letter-spacing: -0.2px;
    }
    .p3d-card p {
      font-size: 12.5px; color: #94a3b8; margin: 0; line-height: 1.45;
    }
    .p3d-open {
      font-size: 12px; font-weight: 700; color: #f8fafc;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .p3d-open span {
      color: var(--accent, #38bdf8); font-size: 14px;
    }

    /* Controls */
    .p3d-controls-wrap {
      position: fixed; bottom: 84px; left: 50%;
      transform: translateX(-50%);
      text-align: center; z-index: 25;
    }
    .p3d-controls { display: flex; gap: 10px; justify-content: center; margin-bottom: 8px; }
    .p3d-ctrl {
      width: 42px; height: 42px; border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.16);
      background: rgba(15, 23, 42, 0.7); color: #f8fafc;
      font-size: 15px; cursor: pointer; backdrop-filter: blur(10px);
      transition: all 0.2s ease;
    }
    .p3d-ctrl:hover { border-color: #38bdf8; color: #38bdf8; transform: translateY(-1px); }
    .p3d-hint { font-size: 9.5px; letter-spacing: 2.2px; color: #64748b; margin: 0; }

    /* Bottom Footer Bar */
    .p3d-bottom {
      position: fixed; bottom: 18px; left: 24px; right: 24px;
      display: flex; justify-content: space-between; align-items: center;
      z-index: 25;
    }
    .p3d-founder { display: flex; align-items: center; gap: 10px; }
    .p3d-founder img {
      width: 38px; height: 38px; border-radius: 50%;
      object-fit: cover; object-position: top;
      border: 1.5px solid #f59e0b;
    }
    .p3d-founder small { display: block; font-size: 8.5px; color: #64748b; letter-spacing: 1.2px; font-weight: 700; }
    .p3d-founder strong { font-size: 12.5px; color: #f8fafc; }
    .p3d-credit { font-size: 10px; color: #475569; letter-spacing: 1px; font-weight: 600; }

    /* Full-Screen 2D Index Menu */
    #p3dMenu {
      position: fixed; inset: 0;
      background: rgba(3, 5, 10, 0.8);
      backdrop-filter: blur(16px);
      z-index: 10000;
      display: none; align-items: center; justify-content: center;
      padding: 18px;
    }
    #p3dMenu.open { display: flex; animation: p3dFade 0.25s ease; }
    .p3d-menu-card {
      width: 100%; max-width: 440px;
      background: #0b1120; color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 26px; padding: 26px;
      box-shadow: 0 30px 80px rgba(0,0,0,0.75);
      max-height: 90vh; overflow-y: auto;
    }
    .p3d-menu-head {
      display: flex; justify-content: space-between; align-items: center;
      font-size: 10.5px; font-weight: 700; letter-spacing: 1.8px;
      color: #64748b; margin-bottom: 16px;
    }
    .p3d-menu-close {
      width: 34px; height: 34px; border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.15);
      background: rgba(255,255,255,0.06); color: #f8fafc;
      cursor: pointer; font-size: 14px;
    }
    .p3d-menu-links a {
      display: flex; align-items: center; gap: 14px;
      padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,0.07);
      text-decoration: none; color: #e2e8f0;
      font-size: 20px; font-weight: 700; text-transform: capitalize;
      transition: color 0.2s ease, padding-left 0.2s ease;
    }
    .p3d-menu-links a:hover { color: #38bdf8; padding-left: 6px; }
    .p3d-menu-links a span:first-child { font-size: 11px; color: #475569; font-weight: 700; }
    .p3d-menu-links a .arr {
      margin-left: auto; font-size: 13px; color: #64748b;
      width: 28px; height: 28px;
      border: 1px solid rgba(255,255,255,0.12); border-radius: 50%;
      display: grid; place-items: center;
    }
    .p3d-menu-foot {
      margin-top: 18px; display: flex; justify-content: space-between;
      font-size: 11px; color: #64748b; font-weight: 600;
    }

    @media (max-width: 600px) {
      .p3d-dots, .p3d-credit { display: none; }
      .p3d-counter { display: none; }
      .p3d-carousel { width: 285px; height: 200px; }
    }
  `;
  document.head.appendChild(style);

  const launchBtn = document.createElement('button');
  launchBtn.className = 'pso-3d-launch-btn';
  launchBtn.innerHTML = '✨ 3D Spiral View';
  document.body.appendChild(launchBtn);

  const overlay = document.createElement('div');
  overlay.id = 'pso3dOverlay';
  overlay.innerHTML = `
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
      <div class="p3d-counter" id="p3dCounter">01 / 08</div>
      <div class="p3d-top-actions">
        <button class="p3d-menu-btn" id="p3dMenuBtn">Index •</button>
        <button class="p3d-close" id="p3dCloseBtn">✕</button>
      </div>
    </div>

    <div class="p3d-dots" id="p3dDots"></div>

    <div class="p3d-stage" id="p3dStage">
      <div class="p3d-carousel" id="p3dCarousel"></div>
    </div>

    <div class="p3d-controls-wrap">
      <div class="p3d-controls">
        <button class="p3d-ctrl" id="p3dPrev" title="Previous">↑</button>
        <button class="p3d-ctrl" id="p3dPause" title="Pause / Play">⏸</button>
        <button class="p3d-ctrl" id="p3dNext" title="Next">↓</button>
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

    <div id="p3dMenu">
      <div class="p3d-menu-card">
        <div class="p3d-menu-head">
          <span>PSO CAREER HUB • DIRECTORY</span>
          <button class="p3d-menu-close" id="p3dMenuClose">✕</button>
        </div>
        <div class="p3d-menu-links">
          <a href="index.html"><span>01</span> Home <span class="arr">↗</span></a>
          <a href="roadmap.html"><span>02</span> Career Roadmap <span class="arr">↗</span></a>
          <a href="guidance.html"><span>03</span> Course Guidance <span class="arr">↗</span></a>
          <a href="exams.html"><span>04</span> Exams & Scholarships <span class="arr">↗</span></a>
          <a href="materials.html"><span>05</span> Materials & PYQs <span class="arr">↗</span></a>
          <a href="quiz.html"><span>06</span> Smart Career Quiz <span class="arr">↗</span></a>
          <a href="index.html#student-tools"><span>07</span> Student Calculators <span class="arr">↗</span></a>
          <a href="index.html#resume-builder"><span>08</span> Resume Builder <span class="arr">↗</span></a>
        </div>
        <div class="p3d-menu-foot">
          <span>Public Service Organization</span>
          <span>+91 9392962003</span>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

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

  let progress = 0, target = 0, isPaused = false, isDragging = false, startY = 0, animId = null, lastIdx = -1;

  // Build cards & vertical dots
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
    // Click side card -> bring to center first; click center card -> open link
    el.addEventListener('click', (e) => {
      const total = items.length;
      const activeIdx = ((Math.round(progress) % total) + total) % total;
      if (i !== activeIdx) {
        e.preventDefault();
        let diff = i - activeIdx;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        target = Math.round(progress) + diff;
      }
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

  function open3D() {
    overlay.classList.add('open');
    if (!animId) updateSpiral();
  }
  function close3D() {
    overlay.classList.remove('open');
    if (animId) { cancelAnimationFrame(animId); animId = null; }
  }

  launchBtn.addEventListener('click', open3D);
  document.getElementById('p3dCloseBtn').addEventListener('click', close3D);

  const p3dMenu = document.getElementById('p3dMenu');
  document.getElementById('p3dMenuBtn').addEventListener('click', () => p3dMenu.classList.add('open'));
  document.getElementById('p3dMenuClose').addEventListener('click', () => p3dMenu.classList.remove('open'));
  p3dMenu.addEventListener('click', (e) => { if (e.target === p3dMenu) p3dMenu.classList.remove('open'); });

  overlay.addEventListener('wheel', (e) => { target += e.deltaY * 0.0025; });
  stage.addEventListener('pointerdown', (e) => { isDragging = true; startY = e.clientY; });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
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
  pauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    pauseBtn.textContent = isPaused ? '▶' : '⏸';
  });

  // Keyboard Navigation (Presentation Ready)
  window.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') target = Math.round(target) + 1;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') target = Math.round(target) - 1;
    else if (e.key === ' ') {
      e.preventDefault();
      isPaused = !isPaused;
      pauseBtn.textContent = isPaused ? '▶' : '⏸';
    } else if (e.key === 'Escape') {
      if (p3dMenu.classList.contains('open')) p3dMenu.classList.remove('open');
      else close3D();
    }
  });
})();
