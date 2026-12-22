/* ==========================================================================
   CELEBRATION ENGINE (Floating Hearts & Blush/Gold Confetti) + AMBIENT HEARTS
   ========================================================================== */

(function () {
  const PALETTE = ['#C47B86', '#EED1D6', '#DFB3BC', '#D9A77E', '#F7E7E9', '#B16672'];
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let canvas = null;
  let ctx = null;
  let particles = [];
  let animFrameId = null;

  function setupCanvas() {
    canvas = document.getElementById('celebration-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawHeart(context, x, y, size, rotation, color, alpha) {
    context.save();
    context.translate(x, y);
    context.rotate(rotation);
    context.globalAlpha = Math.max(0, alpha);
    context.fillStyle = color;
    context.beginPath();
    const s = size * 0.55;
    context.moveTo(0, s * 0.35);
    context.bezierCurveTo(-s, -s * 0.45, -s * 1.15, s * 0.7, 0, s * 1.35);
    context.bezierCurveTo(s * 1.15, s * 0.7, s, -s * 0.45, 0, s * 0.35);
    context.closePath();
    context.fill();
    context.restore();
  }

  function drawPetal(context, x, y, size, rotation, color, alpha) {
    context.save();
    context.translate(x, y);
    context.rotate(rotation);
    context.globalAlpha = Math.max(0, alpha);
    context.fillStyle = color;
    context.beginPath();
    context.roundRect(-size * 0.45, -size * 0.22, size * 0.9, size * 0.44, size * 0.2);
    context.fill();
    context.restore();
  }

  function tick() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rotation += p.vRot;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > window.innerHeight + 60) {
        particles.splice(i, 1);
        continue;
      }

      if (p.shape === 'heart') {
        drawHeart(ctx, p.x, p.y, p.size, p.rotation, p.color, p.life);
      } else {
        drawPetal(ctx, p.x, p.y, p.size, p.rotation, p.color, p.life);
      }
    }

    if (particles.length > 0) {
      animFrameId = window.requestAnimationFrame(tick);
    } else {
      animFrameId = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function burst(options) {
    if (prefersReducedMotion || !ctx) return;
    const opts = options || {};
    const originX = typeof opts.x === 'number' ? opts.x : window.innerWidth * 0.5;
    const originY = typeof opts.y === 'number' ? opts.y : window.innerHeight * 0.5;
    const count = opts.count || 48;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = 2.6 + Math.random() * 6.4;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        gravity: 0.14 + Math.random() * 0.06,
        size: 8 + Math.random() * 9,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        shape: Math.random() > 0.42 ? 'heart' : 'petal',
        life: 1,
        decay: 0.011 + Math.random() * 0.008
      });
    }

    if (!animFrameId) {
      animFrameId = window.requestAnimationFrame(tick);
    }
  }

  function shower() {
    if (prefersReducedMotion || !ctx) return;
    const width = window.innerWidth;
    for (let i = 0; i < 65; i++) {
      particles.push({
        x: Math.random() * width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 1.8,
        vy: 1.5 + Math.random() * 2.6,
        gravity: 0.03,
        size: 9 + Math.random() * 9,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        shape: Math.random() > 0.3 ? 'heart' : 'petal',
        life: 1,
        decay: 0.006 + Math.random() * 0.005
      });
    }

    if (!animFrameId) {
      animFrameId = window.requestAnimationFrame(tick);
    }
  }

  function initAmbientHearts() {
    if (prefersReducedMotion) return;
    const container = document.getElementById('ambient-hearts');
    if (!container) return;

    const count = 10;
    for (let i = 0; i < count; i++) {
      const heart = document.createElement('span');
      heart.className = 'ambient-heart';
      heart.textContent = '♡';
      heart.style.left = `${6 + i * 9.5 + (Math.random() * 4 - 2)}%`;
      heart.style.fontSize = `${14 + Math.floor(Math.random() * 12)}px`;
      heart.style.setProperty('--float-duration', `${15 + Math.random() * 12}s`);
      heart.style.setProperty('--float-delay', `${-Math.random() * 16}s`);
      heart.style.setProperty('--float-opacity', (0.14 + Math.random() * 0.14).toFixed(2));
      heart.style.setProperty('--float-drift', `${(Math.random() - 0.5) * 44}px`);
      container.appendChild(heart);
    }
  }

  window.Celebration = {
    init: function () {
      setupCanvas();
      initAmbientHearts();
    },
    burst: burst,
    shower: shower
  };
})();
