(function () {
  const style = document.createElement('style');
  style.textContent = `
    /* 1. Branded Welcome Splash Screen */
    #psoWelcomeSplash {
      position: fixed;
      inset: 0;
      background: radial-gradient(circle at center, #091326 0%, #03060d 70%);
      z-index: 12000;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 24px;
      color: #f8fafc;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      transition: opacity 0.65s ease, visibility 0.65s ease;
    }
    #psoWelcomeSplash.hide {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .ws-logo-ring {
      width: 86px; height: 86px;
      border-radius: 22px;
      background: conic-gradient(from 0deg, #10B981, #0ea5e9, #38BDF8, #10B981);
      padding: 3px;
      display: grid; place-items: center;
      box-shadow: 0 0 40px rgba(16, 185, 129, 0.45);
      margin-bottom: 20px;
      animation: wsPulse 2s ease-in-out infinite;
    }
    @keyframes wsPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.06); }
    }
    .ws-logo-inner {
      width: 100%; height: 100%;
      border-radius: 19px;
      background: #0f172a;
      display: grid; place-items: center;
      color: #10B981;
      font-weight: 900;
      font-size: 1.4rem;
      letter-spacing: 1px;
    }
    .ws-kicker {
      font-size: 0.72rem;
      letter-spacing: 3px;
      color: #10B981;
      text-transform: uppercase;
      margin-bottom: 8px;
      font-weight: 700;
    }
    .ws-title {
      font-size: clamp(1.7rem, 5.8vw, 2.8rem);
      font-weight: 900;
      letter-spacing: -0.8px;
      margin-bottom: 10px;
      background: linear-gradient(135deg, #ffffff 30%, #10B981 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .ws-sub {
      font-size: 0.9rem;
      color: #94a3b8;
      max-width: 440px;
      margin-bottom: 26px;
    }
    .ws-bar {
      width: 210px; height: 3px;
      background: rgba(255,255,255,0.1);
      border-radius: 999px; overflow: hidden;
    }
    .ws-bar-fill {
      height: 100%; width: 0%;
      background: linear-gradient(90deg, #10B981, #38BDF8);
      animation: wsLoad 1.9s ease forwards;
    }
    @keyframes wsLoad { to { width: 100%; } }
    .ws-skip {
      margin-top: 18px;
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
      background: #050507;
      color: #f8fafc;
      z-index: 10000;
      display: none;
      overflow: hidden;
      user-select: none;
      touch-action: none;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
    }
    #pso3dOverlay.open { display: block; animation: p3dFade 0.3s ease; }
    @keyframes p3dFade { from { opacity: 0; } to { opacity: 1; } }

    /* Live Starfield / Particle Canvas Background */
    #p3dBgCanvas {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 0;
      opacity: 0.65;
    }

    /* Moving Ambient Aurora Spotlight */
    #p3dGlow {
      position: fixed; top: 50%; left: 50%;
      width: 540px; height: 540px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: radial-gradient(circle, rgba(16, 185, 129, 0.14), rgba(56, 189, 248, 0.04) 45%, transparent 72%);
      filter: blur(85px);
      pointer-events: none;
      z-index: 1;
      animation: auroraDrift 11s ease-in-out infinite alternate;
    }
    @keyframes auroraDrift {
      0% { transform: translate(-54%, -52%) scale(0.95); }
      50% { transform: translate(-46%, -48%) scale(1.08); }
      100% { transform: translate(-50%, -54%) scale(1); }
    }

    /* Subtle Dark Grid */
    #pso3dOverlay::before {
      content: "";
      position: fixed; inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.032) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.032) 1px, transparent 1px);
      background-size: 56px 56px;
      mask-image: radial-gradient(circle at center, black 42%, transparent 92%);
      -webkit-mask-image: radial-gradient(circle at center, black 42%, transparent 92%);
      pointer-events: none;
      z-index: 2;
    }

    /* Top Header */
    .p3d-top {
      position: fixed; top: 0; left: 0; width: 100%;
      padding: 16px 18px;
      display: flex; justify-content: space-between; align-items: center;
      z-index: 200;
    }

    /* Live Moving 3D Mood Orb (6 Moods, No Sound) */
    .p3d-brand-wrap {
      display: flex; align-items: center; gap: 10px;
      position: relative;
    }
    .p3d-mood-orb {
      width: 52px; height: 52px;
      border-radius: 50%;
      display: grid; place-items: center;
      cursor: pointer;
      position: relative;
      z-index: 2;
      overflow: hidden;
      background: radial-gradient(circle at 32% 26%, #dcfce7 0%, #22c55e 42%, #052e16 95%);
      box-shadow:
        0 10px 26px rgba(34, 197, 94, 0.5),
        inset 0 4px 10px rgba(255,255,255,0.72),
        inset 0 -8px 14px rgba(0,0,0,0.55);
      animation: orbFloat 3.4s ease-in-out infinite;
      transition: background 0.35s ease, box-shadow 0.35s ease;
    }
    @keyframes orbFloat {
      0%, 100% { transform: translateY(0px) rotate(-6deg) scale(1); }
      25% { transform: translateY(-4px) rotate(4deg) scale(1.04); }
      50% { transform: translateY(1px) rotate(8deg) scale(0.98); }
      75% { transform: translateY(-3px) rotate(-4deg) scale(1.03); }
    }
    .p3d-mood-orb::before {
      content: "";
      position: absolute;
      inset: -40%;
      background: linear-gradient(120deg, transparent 35%, rgba(255,255,255,0.45) 50%, transparent 65%);
      animation: orbShine 3.8s ease-in-out infinite;
      pointer-events: none;
    }
    @keyframes orbShine {
      0% { transform: translateX(-80%) rotate(10deg); }
      50%, 100% { transform: translateX(80%) rotate(10deg); }
    }
    .p3d-mood-orb::after {
      content: "";
      position: absolute;
      top: 5px; left: 9px;
      width: 22px; height: 10px;
      border-radius: 50%;
      background: linear-gradient(180deg, rgba(255,255,255,0.85), rgba(255,255,255,0.1));
      filter: blur(1px);
      transform: rotate(-20deg);
      pointer-events: none;
    }
    .p3d-mood-orb:active { transform: scale(0.9) !important; }

    .p3d-mood-orb.mood-0 {
      background: radial-gradient(circle at 32% 26%, #dcfce7 0%, #22c55e 42%, #052e16 95%);
      box-shadow: 0 10px 26px rgba(34, 197, 94, 0.55), inset 0 4px 10px rgba(255,255,255,0.7), inset 0 -8px 14px rgba(0,0,0,0.55);
    }
    .p3d-mood-orb.mood-1 {
      background: radial-gradient(circle at 32% 26%, #fee2e2 0%, #ef4444 45%, #450a0a 95%);
      box-shadow: 0 10px 28px rgba(239, 68, 68, 0.65), inset 0 4px 10px rgba(255,255,255,0.6), inset 0 -8px 14px rgba(0,0,0,0.55);
    }
    .p3d-mood-orb.mood-2 {
      background: radial-gradient(circle at 32% 26%, #fce7f3 0%, #ec4899 45%, #500724 95%);
      box-shadow: 0 10px 28px rgba(236, 72, 153, 0.65), inset 0 4px 10px rgba(255,255,255,0.7), inset 0 -8px 14px rgba(0,0,0,0.5);
    }
    .p3d-mood-orb.mood-3 {
      background: radial-gradient(circle at 32% 26%, #cffafe 0%, #06b6d4 45%, #083344 95%);
      box-shadow: 0 10px 28px rgba(6, 182, 212, 0.65), inset 0 4px 10px rgba(255,255,255,0.7), inset 0 -8px 14px rgba(0,0,0,0.55);
    }
    .p3d-mood-orb.mood-4 {
      background: radial-gradient(circle at 32% 26%, #fef3c7 0%, #f59e0b 45%, #451a03 95%);
      box-shadow: 0 10px 28px rgba(245, 158, 11, 0.6), inset 0 4px 10px rgba(255,255,255,0.7), inset 0 -8px 14px rgba(0,0,0,0.55);
    }
    .p3d-mood-orb.mood-5 {
      background: radial-gradient(circle at 32% 26%, #ede9fe 0%, #8b5cf6 45%, #2e1065 95%);
      box-shadow: 0 10px 28px rgba(139, 92, 246, 0.65), inset 0 4px 10px rgba(255,255,255,0.7), inset 0 -8px 14px rgba(0,0,0,0.55);
    }

    .p3d-mood-svg {
      width: 32px; height: 32px;
      pointer-events: none;
      filter: drop-shadow(0 2px 2px rgba(0,0,0,0.35));
      animation: faceLook 4.2s ease-in-out infinite;
    }
    @keyframes faceLook {
      0%, 100% { transform: translate(0px, 0px); }
      25% { transform: translate(2.5px, -1.5px); }
      50% { transform: translate(0px, 1.5px); }
      75% { transform: translate(-2.5px, -1px); }
    }

    .p3d-click-bubble {
      position: absolute;
      top: 58px;
      left: 0;
      background: #bef264;
      color: #052e16;
      font-size: 10px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 999px;
      white-space: nowrap;
      box-shadow: 0 6px 18px rgba(190, 242, 100, 0.35);
      animation: p3dBounce 1.8s ease-in-out infinite;
      pointer-events: none;
      transition: background 0.3s ease, color 0.3s ease;
    }
    .p3d-click-bubble::before {
      content: "";
      position: absolute;
      top: -4px;
      left: 18px;
      width: 8px;
      height: 8px;
      background: inherit;
      transform: rotate(45deg);
    }
    @keyframes p3dBounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(4px); }
    }

    .p3d-top-center {
      font-size: 11px;
      color: rgba(255,255,255,0.45);
      letter-spacing: 0.6px;
      font-weight: 600;
    }

    .p3d-top-actions { display: flex; gap: 8px; align-items: center; }
    .p3d-menu-btn {
      background: #f5f2e9;
      color: #111111;
      border: none;
      padding: 8px 16px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 12px;
      cursor: pointer;
    }
    .p3d-close {
      background: rgba(255,255,255,0.08);
      color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.16);
      width: 34px; height: 34px;
      border-radius: 50%;
      font-size: 13px;
      cursor: pointer;
      display: grid; place-items: center;
    }

    /* Helical Spiral Stage */
    .p3d-stage {
      position: fixed; inset: 0;
      display: flex; align-items: center; justify-content: center;
      cursor: grab; z-index: 5;
      overflow: hidden;
    }
    .p3d-stage:active { cursor: grabbing; }
    .p3d-carousel {
      position: relative;
      width: 260px; height: 156px;
    }
    .p3d-card {
      position: absolute; inset: 0;
      border-radius: 15px;
      padding: 15px 17px;
      display: flex; flex-direction: column; justify-content: space-between;
      color: #f8fafc; text-decoration: none;
      background: linear-gradient(155deg, rgba(26, 29, 36, 0.96), rgba(16, 17, 21, 0.96));
      border: 1px solid rgba(255,255,255,0.16);
      box-shadow: 0 18px 42px rgba(0,0,0,0.88);
      overflow: hidden;
      cursor: pointer;
      will-change: transform, opacity;
      transition: border-color 0.25s ease, background 0.25s ease;
    }
    .p3d-card::before {
      content: ""; position: absolute; top: 0; left: 0; right: 0; height: 2.5px;
      background: var(--accent, #10B981);
    }
    .p3d-card.is-active {
      background: linear-gradient(155deg, rgba(31, 35, 44, 0.98), rgba(19, 21, 26, 0.98));
      border-color: rgba(255,255,255,0.34);
      box-shadow: 0 26px 65px rgba(0,0,0,0.95);
    }
    .p3d-card-top { display: flex; justify-content: space-between; align-items: center; }
    .p3d-badge {
      font-size: 8px; font-weight: 800; letter-spacing: 0.8px;
      padding: 2px 8px; border-radius: 999px;
      background: rgba(255,255,255,0.08);
      color: var(--accent, #10B981);
    }
    .p3d-num { font-size: 9.5px; font-weight: 700; color: rgba(255,255,255,0.4); }
    .p3d-card h2 { font-size: 16.5px; font-weight: 800; margin: 0 0 4px 0; letter-spacing: -0.2px; }
    .p3d-card p { font-size: 11px; color: #a1a1aa; margin: 0; line-height: 1.38; }
    .p3d-card-foot {
      display: flex; justify-content: space-between; align-items: center;
      padding-top: 7px; border-top: 1px solid rgba(255,255,255,0.08);
    }
    .p3d-metric {
      font-family: monospace;
      font-size: 9.5px; color: var(--accent, #10B981); font-weight: 700;
    }
    .p3d-open { font-size: 10.5px; font-weight: 700; color: #f8fafc; }

    /* Bottom Controls (Clean White SVG Glass Buttons) */
    .p3d-controls-wrap {
      position: fixed; bottom: 72px; left: 50%;
      transform: translateX(-50%); text-align: center; z-index: 200;
      padding: 7px 14px;
      border-radius: 20px;
      background: rgba(6, 6, 6, 0.62);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }
    .p3d-controls { display: flex; gap: 10px; justify-content: center; margin-bottom: 6px; }
    .p3d-ctrl {
      width: 36px; height: 36px; border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.2);
      background: rgba(255,255,255,0.08); color: #f8fafc;
      cursor: pointer;
      display: grid; place-items: center;
    }
    .p3d-ctrl svg { width: 14px; height: 14px; stroke: #f8fafc; fill: none; }
    .p3d-hint { font-size: 8.5px; letter-spacing: 2px; color: rgba(255,255,255,0.68); margin: 0; white-space: nowrap; }

    .p3d-bottom {
      position: fixed; bottom: 16px; left: 18px; right: 18px;
      display: flex; justify-content: space-between; align-items: center; z-index: 200;
    }
    .p3d-bio { display: flex; align-items: center; gap: 10px; }
    .p3d-bio-badge {
      width: 34px; height: 34px; border-radius: 50%;
      background: linear-gradient(135deg, #10B981, #0ea5e9);
      display: grid; place-items: center;
      font-size: 11px; font-weight: 900; color: #052e16;
    }
    .p3d-bio small { display: block; font-size: 8px; color: #71717a; letter-spacing: 1px; font-weight: 700; }
    .p3d-bio strong { display: block; font-size: 11.5px; color: #f4f4f5; }
    .p3d-credit { font-size: 10px; color: #52525b; font-weight: 600; }

    @media (max-width: 720px) {
      .p3d-top-center, .p3d-credit { display: none; }
      .p3d-carousel { width: 250px; height: 150px; }
    }
  `;
  document.head.appendChild(style);

  // Welcome Splash Screen
  const splash = document.createElement('div');
  splash.id = 'psoWelcomeSplash';
  splash.innerHTML = `
    <div class="ws-logo-ring">
      <div class="ws-logo-inner">PSO</div>
    </div>
    <div class="ws-kicker">PUBLIC SERVICE ORGANISATION</div>
    <h1 class="ws-title">Welcome to PSO Career Hub</h1>
    <p class="ws-sub">Bilingual Career Roadmaps • Study Materials • Student Calculators • Live Updates</p>
    <div class="ws-bar"><div class="ws-bar-fill"></div></div>
    <button class="ws-skip" id="psoWsSkipBtn">Skip Intro →</button>
  `;
  document.body.appendChild(splash);

  const pauseIconSvg = `<svg viewBox="0 0 24 24" stroke-width="2.2" stroke-linecap="round"><line x1="9" y1="6" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="18"/></svg>`;
  const playIconSvg = `<svg viewBox="0 0 24 24" stroke-width="2" stroke-linejoin="round"><polygon points="8,5 19,12 8,19" fill="#f8fafc"/></svg>`;

  // 3D Spiral Overlay HTML
  const overlay = document.createElement('div');
  overlay.id = 'pso3dOverlay';
  overlay.innerHTML = `
    <canvas id="p3dBgCanvas"></canvas>
    <div id="p3dGlow"></div>

    <div class="p3d-top">
      <div class="p3d-brand-wrap">
        <div class="p3d-mood-orb mood-0" id="p3dMoodOrb" title="Click me!">
          <svg class="p3d-mood-svg" id="p3dMoodSvg" viewBox="0 0 64 64"></svg>
        </div>
        <div class="p3d-click-bubble" id="p3dClickBubble">click me!</div>
      </div>
      <div class="p3d-top-center">PSO career hub</div>
      <div class="p3d-top-actions">
        <button class="p3d-menu-btn" id="p3dFullSiteBtn">menu &bull;</button>
        <button class="p3d-close" id="p3dCloseBtn">✕</button>
      </div>
    </div>

    <div class="p3d-stage" id="p3dStage">
      <div class="p3d-carousel" id="p3dCarousel"></div>
    </div>

    <div class="p3d-controls-wrap">
      <div class="p3d-controls">
        <button class="p3d-ctrl" id="p3dPrev" aria-label="Previous">
          <svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="6 11 12 5 18 11"/></svg>
        </button>
        <button class="p3d-ctrl" id="p3dPause" aria-label="Pause or Play">${pauseIconSvg}</button>
        <button class="p3d-ctrl" id="p3dNext" aria-label="Next">
          <svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="18 13 12 19 6 13"/></svg>
        </button>
      </div>
      <p class="p3d-hint">SCROLL OR DRAG TO EXPLORE</p>
    </div>

    <div class="p3d-bottom">
      <div class="p3d-bio">
        <div class="p3d-bio-badge">PSO</div>
        <div>
          <small>PUBLIC SERVICE ORG</small>
          <strong>Career Guidance & Student Portal.</strong>
        </div>
      </div>
      <div class="p3d-credit">© 2026 PSO HUB</div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Floating "3D" Toggle Button on Home Page (Home -> 3D)
  const float3dBtn = document.createElement('button');
  float3dBtn.id = 'psoFloat3dBtn';
  float3dBtn.textContent = '3D';
  float3dBtn.title = 'Open 3D View';
  float3dBtn.style.cssText = `
    position: fixed;
    right: 16px;
    bottom: 84px;
    z-index: 9990;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 1.5px solid rgba(16, 185, 129, 0.7);
    background: rgba(15, 23, 42, 0.92);
    color: #10B981;
    font-weight: 900;
    font-size: 13px;
    letter-spacing: 0.5px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45), 0 0 16px rgba(16, 185, 129, 0.35);
    cursor: pointer;
    display: grid;
    place-items: center;
  `;
  float3dBtn.addEventListener('click', open3D);
  document.body.appendChild(float3dBtn);

  // Live Ambient Starfield Background Canvas
  const bgCanvas = document.getElementById('p3dBgCanvas');
  const bgCtx = bgCanvas.getContext('2d');
  let bgParticles = [];

  function resizeBg() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resizeBg();
  window.addEventListener('resize', resizeBg);

  const particleCount = window.innerWidth < 720 ? 34 : 58;
  for (let i = 0; i < particleCount; i++) {
    bgParticles.push({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      r: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      alpha: Math.random() * 0.55 + 0.2,
      color: i % 3 === 0 ? 'rgba(16, 185, 129,' : 'rgba(255, 255, 255,'
    });
  }

  function renderBg() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    for (let i = 0; i < bgParticles.length; i++) {
      const p = bgParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = bgCanvas.width;
      if (p.x > bgCanvas.width) p.x = 0;
      if (p.y < 0) p.y = bgCanvas.height;
      if (p.y > bgCanvas.height) p.y = 0;

      bgCtx.beginPath();
      bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      bgCtx.fillStyle = `${p.color} ${p.alpha})`;
      bgCtx.fill();
    }
  }

  // 6 Realistic Moving SVG Faces (No Sound)
  const moods = [
    { name: 'smile', bubbleBg: '#bef264', bubbleColor: '#052e16', svg: `<circle cx="22" cy="26" r="4.5" fill="#052e16"/><circle cx="42" cy="26" r="4.5" fill="#052e16"/><path d="M16 38 Q32 54 48 38" stroke="#052e16" stroke-width="5.5" stroke-linecap="round" fill="none"/>` },
    { name: 'angry', bubbleBg: '#fca5a5', bubbleColor: '#450a0a', svg: `<path d="M14 20 L28 26" stroke="#450a0a" stroke-width="5" stroke-linecap="round"/><path d="M50 20 L36 26" stroke="#450a0a" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="30" r="3.8" fill="#450a0a"/><circle cx="42" cy="30" r="3.8" fill="#450a0a"/><path d="M18 47 Q32 37 46 47" stroke="#450a0a" stroke-width="5" stroke-linecap="round" fill="none"/>` },
    { name: 'love', bubbleBg: '#fbcfe8', bubbleColor: '#500724', svg: `<path d="M22 31 C22 25 14 21 14 16 C14 12 18 11 22 15 C26 11 30 12 30 16 C30 21 22 25 22 31 Z" fill="#881337"/><path d="M42 31 C42 25 34 21 34 16 C34 12 38 11 42 15 C46 11 50 12 50 16 C50 21 42 25 42 31 Z" fill="#881337"/><path d="M18 40 Q32 52 46 40" stroke="#500724" stroke-width="5" stroke-linecap="round" fill="none"/>` },
    { name: 'cool', bubbleBg: '#a5f3fc', bubbleColor: '#083344', svg: `<rect x="11" y="21" width="18" height="12" rx="4" fill="#083344"/><rect x="35" y="21" width="18" height="12" rx="4" fill="#083344"/><line x1="29" y1="26" x2="35" y2="26" stroke="#083344" stroke-width="4"/><path d="M20 44 Q32 50 44 42" stroke="#083344" stroke-width="4.5" stroke-linecap="round" fill="none"/>` },
    { name: 'wink', bubbleBg: '#fde68a', bubbleColor: '#451a03', svg: `<circle cx="22" cy="26" r="4.5" fill="#451a03"/><path d="M36 27 Q42 20 48 27" stroke="#451a03" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M18 40 Q32 52 46 40" stroke="#451a03" stroke-width="5" stroke-linecap="round" fill="none"/>` },
    { name: 'shock', bubbleBg: '#ddd6fe', bubbleColor: '#2e1065', svg: `<circle cx="22" cy="25" r="5.5" fill="#2e1065"/><circle cx="42" cy="25" r="5.5" fill="#2e1065"/><ellipse cx="32" cy="44" rx="7" ry="9" fill="#2e1065"/>` }
  ];

  let moodIdx = 0;
  const moodOrb = document.getElementById('p3dMoodOrb');
  const moodSvg = document.getElementById('p3dMoodSvg');
  const clickBubble = document.getElementById('p3dClickBubble');

  function applyMood(idx) {
    const m = moods[idx];
    moodOrb.className = `p3d-mood-orb mood-${idx}`;
    moodSvg.innerHTML = m.svg;
    clickBubble.style.background = m.bubbleBg;
    clickBubble.style.color = m.bubbleColor;
    clickBubble.textContent = idx === 0 ? 'click me!' : m.name + '!';
  }
  applyMood(0);
  moodOrb.addEventListener('click', () => {
    moodIdx = (moodIdx + 1) % moods.length;
    applyMood(moodIdx);
  });

  // 7 PSO Career Hub Items with keywords for automatic tab/button matching
  const items = [
    { badge: "ROADMAPS", title: "10th & Inter Roadmaps", desc: "Complete MPC, BiPC, CEC, MEC & HEC career paths.", metric: "Bilingual", accent: "#10B981", link: "#roadmaps", keys: ["roadmap", "career", "10th", "inter"] },
    { badge: "DEGREE & PG", title: "Degree & Higher Studies", desc: "B.Tech, B.Sc, B.Com & competitive exam pathways.", metric: "A-to-Z Guide", accent: "#38BDF8", link: "#roadmaps", keys: ["degree", "roadmap", "pg", "b.tech"] },
    { badge: "MATERIALS", title: "Study Materials Hub", desc: "Download PDFs, notes & model papers anytime.", metric: "Free PDFs", accent: "#A855F7", link: "#materials", keys: ["material", "study", "pdf", "notes"] },
    { badge: "UPDATES", title: "Live Job & Exam Alerts", desc: "Firebase-powered real-time notifications & posts.", metric: "Live Feed", accent: "#F59E0B", link: "#updates", keys: ["update", "alert", "job", "exam", "news"] },
    { badge: "TOOLS", title: "Student Calculators", desc: "Quick percentage, GPA & planning calculators.", metric: "Instant Tool", accent: "#00E1D9", link: "#calculators", keys: ["calc", "tool", "percentage", "gpa"] },
    { badge: "FOUNDER", title: "About PSO Org", desc: "Hon'ble Mr. K. Kullayappa's vision for students.", metric: "Community", accent: "#EC4899", link: "#about", keys: ["about", "founder", "pso"] },
    { badge: "SUPPORT", title: "Contact & Guidance", desc: "Direct WhatsApp help & student inquiry portal.", metric: "24/7 Help", accent: "#F43F5E", link: "#contact", keys: ["contact", "support", "help", "whatsapp"] }
  ];

  const carousel = document.getElementById('p3dCarousel');
  const stage = document.getElementById('p3dStage');
  let progress = 0, target = 0, isPaused = false, isDragging = false, moved = false, startY = 0, animId = null, lastIdx = -1;

  function navigateToSection(item) {
    if (!item.link.startsWith('#')) {
      window.open(item.link, '_blank', 'noopener,noreferrer');
      return;
    }

    const keys = item.keys || [item.link.replace('#', '').toLowerCase()];

    // 1. Direct section scroll attempt (visible ayithe matrame)
    const targetEl = document.querySelector(item.link);
    if (targetEl && targetEl.offsetParent !== null) {
      setTimeout(() => {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
      return;
    }

    // 2. Strict Tab-based / SPA auto button matcher (3D buttons & reload links ni skip chesthundi)
    const navCandidates = Array.from(document.querySelectorAll('a, button, [role="tab"], .nav-item, .tab-btn'));
    const matchedBtn = navCandidates.find((btn) => {
      if (btn.closest('#pso3dOverlay') || btn.closest('#psoWelcomeSplash') || btn === float3dBtn) return false;
      const text = (btn.textContent || '').trim().toLowerCase();
      if (text === '3d' || text.includes('3d')) return false;
      const href = (btn.getAttribute('href') || '').toLowerCase();
      const dataTarget = (btn.getAttribute('data-tab') || btn.getAttribute('data-target') || btn.getAttribute('data-section') || '').toLowerCase();
      const onClickAttr = (btn.getAttribute('onclick') || '').toLowerCase();
      return keys.some((k) => href === `#${k}` || dataTarget.includes(k) || onClickAttr.includes(k) || text.includes(k));
    });

    if (matchedBtn) {
      setTimeout(() => matchedBtn.click(), 180);
    } else if (targetEl) {
      window.location.hash = item.link;
    }
  }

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
      <div class="p3d-card-foot">
        <span class="p3d-metric">${item.metric}</span>
        <span class="p3d-open">Explore ↗</span>
      </div>
    `;
    el.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (moved) return;
      clearTimeout(splashTimer);
      isDragging = false;
      close3D();
      navigateToSection(item);
    });
    carousel.appendChild(el);
    return el;
  });

  function updateSpiral() {
    renderBg();
    if (!isPaused && !isDragging) target += 0.0055;
    progress += (target - progress) * 0.09;
    const total = cards.length;
    const isMobile = window.innerWidth < 720;

    const activeIdx = ((Math.round(progress) % total) + total) % total;
    if (activeIdx !== lastIdx) {
      lastIdx = activeIdx;
      cards.forEach((c, idx) => c.classList.toggle('is-active', idx === activeIdx));
    }

    cards.forEach((card, i) => {
      let offset = (i - progress) % total;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const dist = Math.abs(offset);
      const theta = offset * (isMobile ? 0.92 : 0.85);
      const radiusX = isMobile ? 142 : 290;
      const x = Math.sin(theta) * radiusX;
      const depth = Math.cos(theta);
      const y = offset * (isMobile ? 118 : 132);

      const scale = isMobile
        ? 0.48 + (depth + 1) * 0.24
        : 0.52 + (depth + 1) * 0.25;

      const rotY = -Math.sin(theta) * (isMobile ? 34 : 38);
      const rotZ = offset * (isMobile ? 3.2 : 2.2);

      card.style.transform = `perspective(900px) translate3d(${x}px, ${y}px, 0px) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`;
      card.style.opacity = Math.max(0.24, 0.34 + (depth + 1) * 0.35);
      card.style.zIndex = Math.round(50 + depth * 45);
      card.style.filter = depth < 0.35 ? `blur(${Math.min(2.2, (0.35 - depth) * 2.2)}px)` : 'none';
      card.style.pointerEvents = dist > 2.8 ? 'none' : 'auto';
    });
    animId = requestAnimationFrame(updateSpiral);
  }

  function open3D() {
    overlay.classList.add('open');
    float3dBtn.style.display = 'none';
    if (!animId) updateSpiral();
  }
  function close3D() {
    overlay.classList.remove('open');
    float3dBtn.style.display = 'grid';
    if (animId) { cancelAnimationFrame(animId); animId = null; }
  }

  const finishSplash = () => {
    splash.classList.add('hide');
    open3D();
  };
  const splashTimer = setTimeout(finishSplash, 2000);
  document.getElementById('psoWsSkipBtn').addEventListener('click', () => {
    clearTimeout(splashTimer); finishSplash();
  });

  document.getElementById('p3dCloseBtn').addEventListener('click', close3D);
  document.getElementById('p3dFullSiteBtn').addEventListener('click', close3D);

  overlay.addEventListener('wheel', (e) => { target += e.deltaY * 0.0025; });
  stage.addEventListener('pointerdown', (e) => { isDragging = true; moved = false; startY = e.clientY; });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    if (Math.abs(startY - e.clientY) > 15) moved = true;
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
    pauseBtn.innerHTML = isPaused ? playIconSvg : pauseIconSvg;
  });

  window.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') target = Math.round(target) + 1;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') target = Math.round(target) - 1;
    else if (e.key === ' ') {
      e.preventDefault();
      isPaused = !isPaused;
      pauseBtn.innerHTML = isPaused ? playIconSvg : pauseIconSvg;
    }
    else if (e.key === 'Escape') close3D();
  });
})();
