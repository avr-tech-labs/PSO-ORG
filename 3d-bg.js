// 1. Automatically inject fixed 3D Canvas & Three.js if not present
(function () {
  const canvas = document.createElement('canvas');
  canvas.id = 'pso3dCanvas';
  canvas.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: -1;
    pointer-events: none;
    opacity: 0.65;
  `;
  document.body.prepend(canvas);

  // Load Three.js dynamically
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  script.onload = initPSO3D;
  document.head.appendChild(script);

  function initPSO3D() {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = window.innerWidth < 768 ? 10 : 7;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 3D Group (Right side on desktop, center on mobile)
    const group = new THREE.Group();
    group.position.x = window.innerWidth < 768 ? 0 : 2.5;
    scene.add(group);

    // Inner Glowing Wireframe Globe
    const globe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.7, 2),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
    );
    group.add(globe);

    // Outer Orbiting Gold Ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.4, 0.035, 16, 100),
      new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.7,
      })
    );
    ring.rotation.x = Math.PI / 2.4;
    group.add(ring);

    // Ambient Floating Particles
    const starCount = 220;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) {
      starPos[i] = (Math.random() - 0.5) * 20;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0x60a5fa, size: 0.05 })
    );
    scene.add(stars);

    // Scroll-driven rotation (Scrollytelling)
    let scrollY = 0;
    window.addEventListener('scroll', () => {
      scrollY = window.scrollY;
    });

    function animate() {
      requestAnimationFrame(animate);
      globe.rotation.y += 0.004;
      globe.rotation.x += 0.0015;
      ring.rotation.z -= 0.006;
      stars.rotation.y -= 0.0004;

      // Smooth scroll parallax
      group.rotation.y += (scrollY * 0.002 - group.rotation.y) * 0.05;
      renderer.render(scene, camera);
    }
    animate();

    // Responsive Resize
    window.addEventListener('resize', () => {
      const isMobile = window.innerWidth < 768;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.position.z = isMobile ? 10 : 7;
      group.position.x = isMobile ? 0 : 2.5;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  // 2. Subtle 3D Mouse Tilt on Portal Tiles & Cards (Desktop)
  document.addEventListener('DOMContentLoaded', () => {
    const tiltEls = document.querySelectorAll('.portal-tile, .founder-card, .deep-detail-box');
    tiltEls.forEach((el) => {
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
  });
})();
