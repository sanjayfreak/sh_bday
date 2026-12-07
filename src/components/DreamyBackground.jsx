import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const STAGE_GRADIENTS = {
  1: 'radial-gradient(circle at 50% 78%, rgba(255, 166, 198, 0.36) 0%, rgba(168, 62, 138, 0.28) 38%, transparent 72%), linear-gradient(180deg, #1d1847 0%, #5c2773 48%, #c95d8f 84%, #f4a4b4 100%)',
  2: 'radial-gradient(circle at 50% 45%, rgba(232, 110, 196, 0.35) 0%, rgba(132, 34, 146, 0.25) 45%, transparent 75%), linear-gradient(160deg, #270b47 0%, #5e1778 48%, #8f2385 82%, #b74593 100%)',
  3: 'radial-gradient(circle at 50% 30%, rgba(255, 212, 234, 0.32) 0%, rgba(177, 132, 219, 0.24) 45%, transparent 75%), linear-gradient(180deg, #5c4393 0%, #9b6eb3 46%, #d59ac0 82%, #f0c2cf 100%)',
  4: 'radial-gradient(circle at 50% 48%, rgba(255, 198, 215, 0.22) 0%, rgba(138, 56, 118, 0.25) 50%, transparent 80%), linear-gradient(165deg, #240c38 0%, #4e1c5e 45%, #8d3c74 82%, #c96e92 100%)',
  5: 'radial-gradient(circle at 50% 50%, rgba(255, 168, 212, 0.24) 0%, rgba(110, 32, 98, 0.28) 52%, transparent 80%), linear-gradient(160deg, #1a082b 0%, #441357 48%, #7d2374 85%, #b3428c 100%)',
  6: 'radial-gradient(circle at 50% 42%, rgba(255, 196, 128, 0.2) 0%, rgba(186, 52, 138, 0.25) 48%, transparent 78%), linear-gradient(175deg, #120624 0%, #371054 45%, #731d73 82%, #a8377c 100%)',
};

function drawMiniHeart(ctx, x, y, size, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.3);
  ctx.bezierCurveTo(-size * 0.5, -size * 0.35, -size * 1.15, size * 0.2, 0, size * 1.05);
  ctx.bezierCurveTo(size * 1.15, size * 0.2, size * 0.5, -size * 0.35, 0, size * 0.3);
  ctx.fill();
  ctx.restore();
}

export default function DreamyBackground({ stage }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const starCount = Math.min(100, Math.floor((width * height) / 14000));
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.7 + Math.random() * 1.9,
      phase: Math.random() * Math.PI * 2,
      speed: 0.012 + Math.random() * 0.025,
      vy: -0.05 - Math.random() * 0.14,
    }));

    const bokehColors = [
      'rgba(255, 192, 232, ',
      'rgba(255, 224, 178, ',
      'rgba(216, 175, 255, ',
      'rgba(255, 148, 200, ',
    ];
    const bokehCount = Math.min(26, Math.floor(width / 55) + 8);
    const bokehs = Array.from({ length: bokehCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 12 + Math.random() * 44,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.14 - Math.random() * 0.28,
      alpha: 0.05 + Math.random() * 0.13,
      color: bokehColors[Math.floor(Math.random() * bokehColors.length)],
    }));

    const hearts = Array.from({ length: 15 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4 + Math.random() * 6,
      vy: -0.25 - Math.random() * 0.45,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.24,
      color: Math.random() > 0.45 ? '#ffb3d9' : '#ffd8eb',
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const b of bokehs) {
        b.x += b.vx;
        b.y += b.vy;
        if (b.y < -b.r * 2) {
          b.y = height + b.r * 2;
          b.x = Math.random() * width;
        }
        if (b.x < -b.r * 2) b.x = width + b.r;
        if (b.x > width + b.r * 2) b.x = -b.r;

        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        grad.addColorStop(0, `${b.color}${b.alpha * 1.4})`);
        grad.addColorStop(0.55, `${b.color}${b.alpha * 0.5})`);
        grad.addColorStop(1, `${b.color}0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const s of stars) {
        s.phase += s.speed;
        s.y += s.vy;
        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
        const a = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.fillStyle = `rgba(255, 246, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.r > 1.9 && a > 0.7) {
          ctx.strokeStyle = `rgba(255, 225, 248, ${a * 0.45})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(s.x - s.r * 2.5, s.y);
          ctx.lineTo(s.x + s.r * 2.5, s.y);
          ctx.moveTo(s.x, s.y - s.r * 2.5);
          ctx.lineTo(s.x, s.y + s.r * 2.5);
          ctx.stroke();
        }
      }

      for (const h of hearts) {
        h.y += h.vy;
        h.swayPhase += 0.02;
        const hx = h.x + Math.sin(h.swayPhase) * 12;
        if (h.y < -20) {
          h.y = height + 20;
          h.x = Math.random() * width;
        }
        drawMiniHeart(ctx, hx, h.y, h.size, h.color, h.alpha);
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        key={stage}
        initial={{ opacity: 0.75 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
        className="absolute inset-0"
        style={{ background: STAGE_GRADIENTS[stage] || STAGE_GRADIENTS[1] }}
      />
      <div
        className="absolute -top-28 -left-28 h-[360px] w-[360px] rounded-full opacity-35 blur-[110px] sm:h-[460px] sm:w-[460px]"
        style={{ background: 'radial-gradient(circle, #ff99cc 0%, transparent 70%)' }}
      />
      <div
        className="absolute -right-28 -bottom-28 h-[380px] w-[380px] rounded-full opacity-35 blur-[120px] sm:h-[520px] sm:w-[520px]"
        style={{ background: 'radial-gradient(circle, #c084fc 0%, transparent 70%)' }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
