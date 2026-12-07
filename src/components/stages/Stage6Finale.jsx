import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { useBirthday } from '../../context/BirthdayContext';

function drawTinyHeart(ctx, x, y, size, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.28);
  ctx.bezierCurveTo(-size * 0.5, -size * 0.35, -size * 1.1, size * 0.2, 0, size);
  ctx.bezierCurveTo(size * 1.1, size * 0.2, size * 0.5, -size * 0.35, 0, size * 0.28);
  ctx.fill();
  ctx.restore();
}

export default function Stage6Finale() {
  const { displayName } = useBirthday();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = null;

    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const fireworkPalette = [
      '#ffd76a',
      '#ff7eb6',
      '#f472b6',
      '#c084fc',
      '#fde68a',
      '#fda4af',
      '#ffffff',
    ];

    const rockets = [];
    const embers = [];

    const launchRocket = () => {
      rockets.push({
        x: W * (0.14 + Math.random() * 0.72),
        y: H + 10,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(8.5 + Math.random() * 4.2),
        targetY: H * (0.14 + Math.random() * 0.32),
        color: fireworkPalette[Math.floor(Math.random() * fireworkPalette.length)],
        trail: [],
      });
    };

    const explodeRocket = (r) => {
      const count = 48 + Math.floor(Math.random() * 24);
      const secondColor = fireworkPalette[Math.floor(Math.random() * fireworkPalette.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.6 + Math.random() * 4.6;
        embers.push({
          x: r.x,
          y: r.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          radius: 1.5 + Math.random() * 2.2,
          color: i % 3 === 0 ? secondColor : r.color,
        });
      }
    };

    const confettiColors = ['#fbbf24', '#f472b6', '#c084fc', '#fef08a', '#fda4af', '#e9d5ff'];
    const confetti = Array.from({ length: 72 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H - H,
      w: 5 + Math.random() * 6,
      h: 9 + Math.random() * 8,
      vy: 1.3 + Math.random() * 2.0,
      vx: (Math.random() - 0.5) * 1.1,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.1,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      wobble: Math.random() * Math.PI * 2,
    }));

    const floatingHearts = Array.from({ length: 20 }, () => ({
      x: Math.random() * W,
      y: H + Math.random() * 200,
      size: 6 + Math.random() * 8,
      vy: -(0.7 + Math.random() * 1.1),
      sway: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.45,
      color: Math.random() > 0.5 ? '#ff8ec4' : '#fde68a',
    }));

    launchRocket();
    setTimeout(launchRocket, 280);
    setTimeout(launchRocket, 620);

    let frame = 0;
    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, W, H);

      if (frame % 48 === 0) {
        launchRocket();
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.11;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          ctx.fillStyle = r.color;
          ctx.globalAlpha = (t / r.trail.length) * 0.7;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (r.y <= r.targetY || r.vy >= -0.5) {
          explodeRocket(r);
          rockets.splice(i, 1);
        }
      }

      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.x += e.vx;
        e.y += e.vy;
        e.vy += 0.055;
        e.vx *= 0.985;
        e.alpha -= e.decay;

        if (e.alpha <= 0) {
          embers.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = e.alpha;
        ctx.fillStyle = e.color;
        ctx.shadowColor = e.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (const c of confetti) {
        c.y += c.vy;
        c.wobble += 0.05;
        c.x += c.vx + Math.sin(c.wobble) * 0.65;
        c.rot += c.vRot;

        if (c.y > H + 20) {
          c.y = -20;
          c.x = Math.random() * W;
        }

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.globalAlpha = 0.85;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h * Math.abs(Math.cos(c.wobble)));
        ctx.restore();
      }

      for (const h of floatingHearts) {
        h.y += h.vy;
        h.sway += 0.03;
        const hx = h.x + Math.sin(h.sway) * 14;
        if (h.y < -25) {
          h.y = H + 25;
          h.x = Math.random() * W;
        }
        drawTinyHeart(ctx, hx, h.y, h.size, h.color, h.alpha);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative z-20 flex h-full w-full flex-col items-center justify-center text-center">
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-10 h-full w-full" />

      <motion.div
        className="relative z-20 max-w-3xl px-4 py-6"
        initial={{ opacity: 0, scale: 0.72 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="font-serif mb-3 flex items-center justify-center gap-2 text-sm tracking-[0.14em] text-amber-200 uppercase italic drop-shadow-[0_0_16px_rgba(251,191,36,0.5)] sm:text-xl"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>Celebrating You Today &amp; Always</span>
          <Sparkles className="h-4 w-4 shrink-0" />
        </motion.div>

        <motion.h1
          className="font-display text-glow-gold text-4xl leading-[1.06] font-bold tracking-wider sm:text-6xl md:text-7xl"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1.0, ease: 'easeOut' }}
        >
          HAPPY BIRTHDAY
        </motion.h1>

        <motion.div
          className="font-display text-glow-gold mt-1 text-4xl leading-[1.12] font-bold sm:text-7xl md:text-8xl"
          initial={{ opacity: 0, y: 18, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.85, duration: 1.0, ease: 'easeOut' }}
        >
          SHRUTHI!!
        </motion.div>

        <motion.p
          className="font-serif mx-auto mt-4 max-w-lg text-base italic text-pink-100/90 sm:text-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.35, duration: 0.9 }}
        >
          May your year ahead overflow with laughter, magical moments, and every joy your heart
          could ever wish for.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: [1, 1.15, 1] }}
          transition={{
            opacity: { delay: 1.6, duration: 0.6 },
            scale: { delay: 1.6, duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="mt-5 inline-flex"
        >
          <Heart className="h-8 w-8 fill-pink-400 text-amber-200 drop-shadow-[0_0_16px_rgba(255,126,182,0.8)] sm:h-9 sm:w-9" />
        </motion.div>
      </motion.div>
    </div>
  );
}
