// script.js - خلفية النجوم المتلألئة

(function() {
  const canvas = document.getElementById('stars-canvas');
  if (!canvas) {
    console.warn('العنصر #stars-canvas غير موجود');
    return;
  }
  const ctx = canvas.getContext('2d');

  let width, height;
  let stars = [];
  const LAYERS = 3;
  const STAR_COUNT = 220;

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    generateStars();
  }

  function generateStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const layer = Math.floor(Math.random() * LAYERS);

      let radius, speedFactor, baseOpacity;

      if (layer === 0) {
        radius = 0.8 + Math.random() * 0.7;
        speedFactor = 0.4 + Math.random() * 0.4;
        baseOpacity = 0.25 + Math.random() * 0.3;
      } else if (layer === 1) {
        radius = 1.3 + Math.random() * 0.9;
        speedFactor = 0.7 + Math.random() * 0.6;
        baseOpacity = 0.4 + Math.random() * 0.3;
      } else {
        radius = 1.8 + Math.random() * 1.2;
        speedFactor = 1.2 + Math.random() * 0.9;
        baseOpacity = 0.6 + Math.random() * 0.35;
      }

      const phase = Math.random() * Math.PI * 2;

      stars.push({
        x, y, radius, layer, speedFactor, baseOpacity, phase
      });
    }
  }

  function drawStars(time) {
    ctx.clearRect(0, 0, width, height);

    for (let s of stars) {
      const brightness = 0.5 + 0.5 * Math.sin(time * 0.001 * s.speedFactor + s.phase);
      const opacity = s.baseOpacity * (0.6 + 0.4 * brightness);

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(96, 165, 250, ${opacity})`;
      ctx.fill();

      if (s.layer === 2 && s.radius > 2.0) {
        ctx.shadowColor = `rgba(96, 165, 250, ${opacity * 0.3})`;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96, 165, 250, ${opacity * 0.15})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }
  }

  let animationId = null;

  function animate(time) {
    drawStars(time);
    animationId = requestAnimationFrame(animate);
  }

  function startAnimation() {
    if (animationId) {
      cancelAnimationFrame(animationId);
    }
    animate(0);
  }

  window.addEventListener('resize', () => {
    resizeCanvas();
  });

  resizeCanvas();
  startAnimation();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    } else {
      if (!animationId) {
        animate(performance.now());
      }
    }
  });

  return {
    resizeCanvas,
    generateStars,
    drawStars,
    startAnimation
  };
})();