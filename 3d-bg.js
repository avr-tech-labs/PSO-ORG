(function () {
  // 1. Add floating "✨ 3D Spiral View" button on all PSO pages
  const style = document.createElement('style');
  style.textContent = `
    .pso-3d-launch-btn {
      position: fixed;
      bottom: 78px;
      left: 16px;
      z-index: 1500;
      padding: 10px 16px;
      border-radius: 999px;
      border: 1px solid rgba(56, 189, 248, 0.55);
      background: linear-gradient(135deg, #0f172a, #1d4ed8);
      color: #f8fafc;
      font-weight: 800;
      font-size: 13px;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(29, 78, 216, 0.45);
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: transform 0.2s ease;
    }
    .pso-3d-launch-btn:hover { transform: scale(1.06); }

    /* Full-Screen 3D Spiral Overlay */
    #pso3dOverlay {
      position: fixed;
      inset: 0;
      background: #080808;
      color: #f8fafc;
      z-index: 9999;
      display: none;
      overflow: hidden;
      user-select: none;
      touch-action: none;
      font-family: 'Plus Jakarta Sans', 'Noto Sans Telugu', sans-serif;
    }
    #pso3dOverlay.open { display: block; }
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
    .p3d-logo {
      width: 42px; height: 42px; border-radius: 50%;
      background: linear-gradient(135deg, #2563eb, #0ea5e9);
      color: #fff; font-weight: 800; font-size: 13px;
      display: grid; place-items: center;
    }
    .p3d-close {
      background: #f5f5ef; color: #0a0a0a; border: none;
      padding: 9px 16px; border-radius: 999px;
      font-weight: 800; font-size: 13px; cursor: pointer;
    }
    .p3d-stage {
      position: fixed; inset: 0;
      perspective: 1100px;
      display: flex; align-items: center; justify-content: center;
      cursor: grab;
    }
    .p3d-carousel {
      position: relative; width: 300px; height: 200px;
      transform-style: preserve-3d;
    }
    .p3d-card {
      position: absolute; inset: 0;
      border-radius: 22px; padding: 22px;
      display: flex; flex-direction: column; justify-content: space-between;
      color: #fff; text-decoration: none;
      border: 1px solid rgba(255,255,255,0.22);
      box-shadow: 0 24px 60px rgba(0,0,0,0.65);
    }
    .p3d-badge {
      width: fit-content; font-size: 10px; font-weight: 800;
      padding: 4px 10px; border-radius: 999px;
      background: rgba(255,255,255,0.22);
    }
    .p3d-card h2 { font-size: 20px; margin: 0 0 5px 0; }
    .p3d-card p { font-size: 12px; opacity: 0.92; margin: 0; line-height: 1.4; }
    .p3d-open { font-size: 12px; font-weight: 700; }
    .p3d-controls {
      position: fixed; bottom: 32px; left: 50%;
      transform: translateX(-50%);
      display: flex; gap: 12px; z-index: 20;
    }
    .p3d-ctrl {
      width: 44px; height: 44px; border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.25);
      background: rgba(20,20,20,0.75); color: #fff;
      font-size: 16px; cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  // Launch button
  const launchBtn = document.createElement('button');
  launchBtn.className = 'pso-3d-launch-btn';
  launchBtn.innerHTML = '✨ 3D Spiral View';
  document.body.appendChild(launchBtn);

  // Overlay HTML
  const overlay = document.createElement('div');
  overlay.id = 'pso3dOverlay';
  overlay.innerHTML = `
    <div class="p3d-top">
      <div class="p3d-logo">PSO</div>
      <div style="font-size:13px;opacity:0.7;">career hub • 3d</div>
      <button class="p3d-close" id="p3dCloseBtn">✕ Close</button>
    </div>
    <div class="p3d-stage" id="p3dStage">
      <div class="p3d-carousel" id="p3dCarousel"></div>
    </div>
    <div class="p3d-controls">
      <button class="p3d-ctrl" id="p3dPrev">↑</button>
      <button class="p3d-ctrl" id="p3dPause">⏸</button>
      <button class="p3d-ctrl" id="p3dNext">↓</button>
    </div>
  `;
  document.body.appendChild(overlay);

  const items = [
    { badge: "01 • MASTER MAP", title: "A-to-Z Career Roadmap", desc: "10th ➔ Inter / Diploma ➔ UG ➔ PG & Govt Jobs పూర్తి రూట్ మ్యాప్.", bg: "linear-gradient(135deg, #2563eb, #0ea5e9)", link: "roadmap.html" },
    { badge: "02 • ENCYCLOPEDIA", title: "Detailed Course Guide", desc: "MPC, BiPC, CEC, MEC, HEC, Polytechnic, ITI, B.Tech & Degree.", bg: "linear-gradient(135deg, #059669, #10b981)", link: "guidance.html" },
    { badge: "03 • EXAMS & AID", title: "Exams & Scholarships", desc: "EAPCET, POLYCET, JEE, NEET, NSP & State Fee Reimbursement.", bg: "linear-gradient(135deg, #d97706, #f59e0b)", link: "exams.html" },
    { badge: "04 • LIBRARY", title: "Materials, IMP & PYQs", desc: "Gun-Shot IMP Questions, Official Keys & Study Notes.", bg: "linear-gradient(135deg, #7c3aed, #a855f7)", link: "materials.html" },
    { badge: "05 • ASSESSMENT", title: "Smart Career Quiz", desc: "4 ప్రశ్నలతో మీ భవిష్యత్తు మార్గాన్ని తెలుసుకోండి.", bg: "linear-gradient(135deg, #db2777, #f43f5e)", link: "quiz.html" },
    { badge: "06 • SMART TOOLS", title: "Student Calculators", desc: "Age Eligibility, Marks to % & CGPA converters.", bg: "linear-gradient(135deg, #0f766e, #14b8a6)", link: "index.html#student-tools" },
    { badge: "07 • FREE BUILDER", title: "Instant Resume Maker", desc: "1-Click లో ప్రొఫెషనల్ PDF Resume తయారు చేసుకోండి.", bg: "linear-gradient(135deg, #1d4ed8, #4f46e5)", link: "index.html#resume-builder" },
    { badge: "08 • LIVE FEED", title: "Latest Govt Updates", desc: "తాజా నోటిఫికేషన్లు & ఉద్యోగ వార్తలు.", bg: "linear-gradient(135deg, #b91c1c, #f97316)", link: "index.html#news" }
  ];

  const carousel = document.getElementById('p3dCarousel');
  const stage = document.getElementById('p3dStage');
  const cards = items.map((item) => {
    const el = document.createElement('a');
    el.className = 'p3d-card';
    el.href = item.link;
    el.style.background = item.bg;
    el.innerHTML = `<span class="p3d-badge">${item.badge}</span><div><h2>${item.title}</h2><p>${item.desc}</p></div><span class="p3d-open">Open Section ↗</span>`;
    carousel.appendChild(el);
    return el;
  });

  let progress = 0, target = 0, isPaused = false, isDragging = false, startY = 0, animId = null;

  function updateSpiral() {
    if (!isPaused && !isDragging) target += 0.0035;
    progress += (target - progress) * 0.08;
    const total = cards.length;
    const radius = window.innerWidth < 600 ? 220 : 320;
    const yStep = 140;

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

      card.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg) scale(${Math.max(0.58, 1.06 - dist * 0.22)})`;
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

  overlay.addEventListener('wheel', (e) => { target += e.deltaY * 0.0025; });
  stage.addEventListener('pointerdown', (e) => { isDragging = true; startY = e.clientY; });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    target += (startY - e.clientY) * 0.006;
    startY = e.clientY;
  });
  window.addEventListener('pointerup', () => { isDragging = false; });

  document.getElementById('p3dPrev').addEventListener('click', () => target -= 1);
  document.getElementById('p3dNext').addEventListener('click', () => target += 1);
  const pauseBtn = document.getElementById('p3dPause');
  pauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    pauseBtn.textContent = isPaused ? '▶' : '⏸';
  });
})();
