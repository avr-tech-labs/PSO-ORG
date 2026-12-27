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
      border: 1px solid rgba(56, 189, 248, 0.65);
      background: linear-gradient(135deg, #0f172a, #1d4ed8);
      color: #f8fafc;
      font-weight: 800;
      font-size: 13px;
      cursor: pointer;
      box-shadow: 0 8px 28px rgba(29, 78, 216, 0.55);
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .pso-3d-launch-btn:hover { transform: scale(1.06); box-shadow: 0 12px 32px rgba(56, 189, 248, 0.5); }

    #pso3dOverlay {
      position: fixed;
      inset: 0;
      background: #060608;
      color: #f8fafc;
      z-index: 9999;
      display: none;
      overflow: hidden;
      user-select: none;
      touch-action: none;
      font-family: 'Plus Jakarta Sans', 'Noto Sans Telugu', sans-serif;
    }
    #pso3dOverlay.open { display: block; animation: p3dFadeIn 0.3s ease; }
    @keyframes p3dFadeIn { from { opacity: 0; } to { opacity: 1; } }

    #p3dGlow {
      position: fixed;
      top: 50%; left: 50%;
      width: 540px; height: 540px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: radial-gradient(circle, rgba(37, 99, 235, 0.3), transparent 70%);
      filter: blur(55px);
      pointer-events: none;
      transition: background 0.6s ease;
    }

    #pso3dOverlay::before {
      content: "";
      position: fixed;
      inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
      background-size: 64px 64px;
      pointer-events: none;
    }

    .p3d-top {
      position: fixed;
      top: 0; left: 0; width: 100%;
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 20;
    }

    /* 3D Rotating PSO Logo Emblem */
    .p3d-brand-wrap {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .p3d-logo-3d {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      position: relative;
      display: grid;
      place-items: center;
      background: linear-gradient(135deg, #2563eb, #0ea5e9, #f59e0b);
      padding: 2px;
      box-shadow: 0 0 24px rgba(14, 165, 233, 0.55);
      animation: p3dLogoSpin 6s linear infinite;
      transform-style: preserve-3d;
    }
    .p3d-logo-inner {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: #0f172a;
      display: grid;
      place-items: center;
      overflow: hidden;
      font-weight: 900;
      font-size: 13px;
      color: #f8fafc;
      letter-spacing: 0.8px;
    }
    .p3d-logo-inner img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    @keyframes p3dLogoSpin {
      0% { transform: perspective(400px) rotateY(0deg); }
      50% { transform: perspective(400px) rotateY(22deg); }
      100% { transform: perspective(400px) rotateY(0deg); }
    }
    .p3d-brand-text strong {
      display: block;
      font-size: 14px;
      letter-spacing: 0.5px;
      color: #f8fafc;
    }
    .p3d-brand-text small {
      display: block;
      font-size: 9.5px;
      color: #38bdf8;
      letter-spacing: 1px;
      font-weight: 700;
    }

    .p3d-counter {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 2px;
      opacity: 0.8;
    }
    .p3d-top-actions { display: flex; gap: 8px; }
    .p3d-menu-btn, .p3d-close {
      background: #f5f5ef; color: #0a0a0a; border: none;
      padding: 9px 16px; border-radius: 999px;
      font-weight: 800; font-size: 13px; cursor: pointer;
    }
    .p3d-close { background: rgba(255,255,255,0.14); color: #fff; border: 1px solid rgba(255,255,255,0.22); }

    /* Center Watermark Logo Behind Cards */
    .p3d-watermark {
      position: fixed;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      font-size: clamp(90px, 24vw, 220px);
      font-weight: 900;
      color: rgba(255, 255, 255, 0.03);
      letter-spacing: 14px;
      pointer-events: none;
      z-index: 1;
    }

    .p3d-stage {
      position: fixed; inset: 0;
      perspective: 1150px;
      display: flex; align-items: center; justify-content: center;
      cursor: grab;
      z-index: 5;
    }
    .p3d-stage:active { cursor: grabbing; }
    .p3d-carousel {
      position: relative; width: 310px; height: 210px;
      transform-style: preserve-3d;
    }
    .p3d-card {
      position: absolute; inset: 0;
      border-radius: 24px; padding: 24px;
      display: flex; flex-direction: column; justify-content: space-between;
      color: #fff; text-decoration: none;
      border: 1px solid rgba(255,255,255,0.28);
      box-shadow: 0 28px 65px rgba(0,0,0,0.72);
      overflow: hidden;
    }
    .p3d-card::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(125deg, rgba(255,255,255,0.22) 0%, transparent 45%);
      pointer-events: none;
    }
    .p3d-badge {
      width: fit-content; font-size: 10px; font-weight: 800;
      padding: 4px 10px; border-radius: 999px;
      background: rgba(255,255,255,0.22);
      letter-spacing: 0.6px;
    }
    .p3d-card h2 { font-size: 21px; margin: 0 0 6px 0; }
    .p3d-card p { font-size: 12.5px; opacity: 0.92; margin: 0; line-height: 1.4; }
    .p3d-open { font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; gap: 4px; }

    .p3d-controls-wrap {
      position: fixed; bottom: 86px; left: 50%;
      transform: translateX(-50%);
      text-align: center; z-index: 20;
    }
    .p3d-controls { display: flex; gap: 12px; justify-content: center; margin-bottom: 8px; }
    .p3d-ctrl {
      width: 44px; height: 44px; border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.25);
      background: rgba(20,20,20,0.75); color: #fff;
      font-size: 16px; cursor: pointer; backdrop-filter: blur(8px);
    }
    .p3d-ctrl:hover { border-color: #38bdf8; color: #38bdf8; }
    .p3d-hint { font-size: 10px; letter-spacing: 2px; opacity: 0.55; margin: 0; }

    .p3d-bottom {
      position: fixed; bottom: 18px; left: 22px; right: 22px;
      display: flex; justify-content: space-between; align-items: center;
      z-index: 20;
    }
    .p3d-founder { display: flex; align-items: center; gap: 10px; }
    .p3d-founder img {
      width: 40px; height: 40px; border-radius: 50%;
      object-fit: cover; object-position: top;
      border: 2px solid #f59e0b;
    }
    .p3d-founder small { display: block; font-size: 9px; opacity: 0.6; letter-spacing: 1px; }
    .p3d-founder strong { font-size: 13px; }

    #p3dMenu {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.75);
      backdrop-filter: blur(12px);
      z-index: 10000;
      display: none; align-items: center; justify-content: center;
      padding: 18px;
    }
    #p3dMenu.open { display: flex; }
    .p3d-menu-card {
      width: 100%; max-width: 430px;
      background: #f5f5ef; color: #0f172a;
      border-radius: 26px; padding: 24px;
      box-shadow: 0 30px 70px rgba(0,0,0,0.6);
      max-height: 90vh; overflow-y: auto;
    }
    .p3d-menu-head {
      display: flex; justify-content: space-between; align-items: center;
      font-size: 11px; font-weight: 800; letter-spacing: 1.4px;
      opacity: 0.7; margin-bottom: 14px;
    }
    .p3d-menu-close {
      width: 36px; height: 36px; border-radius: 50%;
      border: none; background: #0f172a; color: #fff;
      cursor: pointer; font-size: 15px;
    }
    .p3d-menu-links a {
      display: flex; align-items: center; gap: 14px;
      padding: 13px 0; border-bottom: 1px solid rgba(15,23,42,0.12);
      text-decoration: none; color: #0f172a;
      font-size: 22px; font-weight: 800; text-transform: lowercase;
    }
    .p3d-menu-links a span:first-child { font-size: 11px; opacity: 0.45; }
    .p3d-menu-links a .arr {
      margin-left: auto; font-size: 14px;
      width: 30px; height: 30px;
      border: 1px solid rgba(15,23,42,0.22); border-radius: 50%;
      display: grid; place-items: center;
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
          <small>CAREER HUB</small>
        </div>
      </div>
      <div class="p3d-counter" id="p3dCounter">01 / 08</div>
      <div class="p3d-top-actions">
        <button class="p3d-menu-btn" id="p3dMenuBtn">menu •</button>
        <button class="p3d-close" id="p3dCloseBtn">✕</button>
      </div>
    </div>
    <div class="p3d-stage" id="p3dStage">
      <div class="p3d-carousel" id="p3dCarousel"></div>
    </div>
    <div class="p3d-controls-wrap">
      <div class="p3d-controls">
        <button class="p3d-ctrl" id="p3dPrev">↑</button>
        <button class="p3d-ctrl" id="p3dPause">⏸</button>
        <button class="p3d-ctrl" id="p3dNext">↓</button>
      </div>
      <p class="p3d-hint">SCROLL OR DRAG TO EXPLORE</p>
    </div>
    <div class="p3d-bottom">
      <div class="p3d-founder">
        <img src="kullayappa.jpeg" alt="K. Kullayappa" onerror="this.style.display='none'">
        <div>
          <small>FOUNDER & CHAIRMAN</small>
          <strong>Hon'ble Mr. K. Kullayappa</strong>
        </div>
      </div>
    </div>
    <div id="p3dMenu">
      <div class="p3d-menu-card">
        <div class="p3d-menu-head">
          <span>PSO CAREER HUB • INDEX</span>
          <button class="p3d-menu-close" id="p3dMenuClose">✕</button>
        </div>
        <div class="p3d-menu-links">
          <a href="index.html"><span>01</span> home <span class="arr">↗</span></a>
          <a href="roadmap.html"><span>02</span> roadmap <span class="arr">↗</span></a>
          <a href="guidance.html"><span>03</span> guidance <span class="arr">↗</span></a>
          <a href="exams.html"><span>04</span> exams <span class="arr">↗</span></a>
          <a href="materials.html"><span>05</span> materials <span class="arr">↗</span></a>
          <a href="quiz.html"><span>06</span> quiz <span class="arr">↗</span></a>
          <a href="index.html#student-tools"><span>07</span> calculators <span class="arr">↗</span></a>
          <a href="index.html#resume-builder"><span>08</span> resume <span class="arr">↗</span></a>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const items = [
    { badge: "01 • MASTER MAP", title: "A-to-Z Career Roadmap", desc: "10th ➔ Inter / Diploma ➔ UG ➔ PG & Govt Jobs పూర్తి రూట్ మ్యాప్.", bg: "linear-gradient(135deg, #2563eb, #0ea5e9)", glow: "rgba(14,165,233,0.34)", link: "roadmap.html" },
    { badge: "02 • ENCYCLOPEDIA", title: "Detailed Course Guide", desc: "MPC, BiPC, CEC, MEC, HEC, Polytechnic, ITI, B.Tech & Degree.", bg: "linear-gradient(135deg, #059669, #10b981)", glow: "rgba(16,185,129,0.34)", link: "guidance.html" },
    { badge: "03 • EXAMS & AID", title: "Exams & Scholarships", desc: "EAPCET, POLYCET, JEE, NEET, NSP & State Fee Reimbursement.", bg: "linear-gradient(135deg, #d97706, #f59e0b)", glow: "rgba(245,158,11,0.34)", link: "exams.html" },
    { badge: "04 • LIBRARY", title: "Materials, IMP & PYQs", desc: "Gun-Shot IMP Questions, Official Keys & Study Notes.", bg: "linear-gradient(135deg, #7c3aed, #a855f7)", glow: "rgba(168,85,247,0.34)", link: "materials.html" },
    { badge: "05 • ASSESSMENT", title: "Smart Career Quiz", desc: "4 ప్రశ్నలతో మీ భవిష్యత్తు మార్గాన్ని తెలుసుకోండి.", bg: "linear-gradient(135deg, #db2777, #f43f5e)", glow: "rgba(244,63,94,0.34)", link: "quiz.html" },
    { badge: "06 • SMART TOOLS", title: "Student Calculators", desc: "Age Eligibility, Marks to % & CGPA converters.", bg: "linear-gradient(135deg, #0f766e, #14b8a6)", glow: "rgba(20,184,166,0.34)", link: "index.html#student-tools" },
    { badge: "07 • FREE BUILDER", title: "Instant Resume Maker", desc: "1-Click లో ప్రొఫెషనల్ PDF Resume తయారు చేసుకోండి.", bg: "linear-gradient(135deg, #1d4ed8, #4f46e5)", glow: "rgba(79,70,229,0.34)", link: "index.html#resume-builder" },
    { badge: "08 • LIVE FEED", title: "Latest Govt Updates", desc: "తాజా నోటిఫికేషన్లు & ఉద్యోగ వార్తలు.", bg: "linear-gradient(135deg, #b91c1c, #f97316)", glow: "rgba(249,115,22,0.34)", link: "index.html#news" }
  ];

  const carousel = document.getElementById('p3dCarousel');
  const stage = document.getElementById('p3dStage');
  const counterEl = document.getElementById('p3dCounter');
  const glowEl = document.getElementById('p3dGlow');

  const cards = items.map((item) => {
    const el = document.createElement('a');
    el.className = 'p3d-card';
    el.href = item.link;
    el.style.background = item.bg;
    el.innerHTML = `<span class="p3d-badge">${item.badge}</span><div><h2>${item.title}</h2><p>${item.desc}</p></div><span class="p3d-open">Open Section ↗</span>`;
    carousel.appendChild(el);
    return el;
  });

  let progress = 0, target = 0, isPaused = false, isDragging = false, startY = 0, animId = null, lastIdx = -1;

  function updateSpiral() {
    if (!isPaused && !isDragging) target += 0.003;
    progress += (target - progress) * 0.085;
    const total = cards.length;
    const radius = window.innerWidth < 600 ? 225 : 330;
    const yStep = 142;

    const activeIdx = ((Math.round(progress) % total) + total) % total;
    if (activeIdx !== lastIdx) {
      lastIdx = activeIdx;
      counterEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      glowEl.style.background = `radial-gradient(circle, ${items[activeIdx].glow}, transparent 70%)`;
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
      card.style.opacity = Math.max(0.16, 1 - dist * 0.32);
      card.style.zIndex = Math.round(100 - dist * 20);
    });
    animId = requestAnimationFrame(updateSpiral);
  }

  launchBtn.addEventListener('click', () => {
    overlay.classList.add('open');
    if (!animId) updateSpiral();
  });
  document.getElementById('p3dCloseBtn').addEventListener('click', () => {
    overlay.classList.remove('open');
    if (animId) { cancelAnimationFrame(animId); animId = null; }
  });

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

  document.getElementById('p3dPrev').addEventListener('click', () => target = Math.round(target) - 1);
  document.getElementById('p3dNext').addEventListener('click', () => target = Math.round(target) + 1);
  const pauseBtn = document.getElementById('p3dPause');
  pauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    pauseBtn.textContent = isPaused ? '▶' : '⏸';
  });
})();
