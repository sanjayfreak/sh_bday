import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useBirthday } from '../../context/BirthdayContext';
import { musicEngine } from '../../utils/musicEngine';

function drawHeart(ctx, x, y, size, rotation, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.28);
  ctx.bezierCurveTo(-size * 0.52, -size * 0.35, -size * 1.15, size * 0.18, 0, size);
  ctx.bezierCurveTo(size * 1.15, size * 0.18, size * 0.52, -size * 0.35, 0, size * 0.28);
  ctx.fill();
  ctx.restore();
}

function strokePartialCurve(ctx, pts, progress, widthStart, widthEnd, color) {
  if (progress <= 0) return;
  const steps = 28;
  const maxStep = Math.max(1, Math.floor(steps * Math.min(1, progress)));
  const getPt = (t) => {
    const [p0, p1, p2] = pts;
    const u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
    };
  };

  let prev = getPt(0);
  for (let i = 1; i <= maxStep; i++) {
    const t = i / steps;
    const curr = getPt(t);
    ctx.strokeStyle = color;
    ctx.lineWidth = widthStart + (widthEnd - widthStart) * t;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(curr.x, curr.y);
    ctx.stroke();
    prev = curr;
  }
}

export default function Stage1HeartTree({ onBegin }) {
  const { displayName, startMusicOnInteraction } = useBirthday();
  const canvasRef = useRef(null);
  const [treeReady, setTreeReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setTreeReady(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 500;
    const H = 430;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const heartPalette = [
      '#ff4d8d',
      '#ff6fa5',
      '#e11d74',
      '#ff8ec4',
      '#f43f5e',
      '#fb7185',
      '#ffa6d6',
      '#be185d',
      '#ffccd5',
    ];

    const canopyCenterX = W / 2;
    const canopyCenterY = 166;
    const scaleX = 9.2;
    const scaleY = 8.4;

    const canopyHearts = Array.from({ length: 340 }, (_, i) => {
      const t = Math.random() * Math.PI * 2;
      const radial = 0.25 + 0.78 * Math.pow(Math.random(), 0.58);
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
      const x = canopyCenterX + hx * scaleX * radial + (Math.random() - 0.5) * 10;
      const y = canopyCenterY + hy * scaleY * radial + (Math.random() - 0.5) * 10;

      const distFromTrunkTop = Math.hypot(x - canopyCenterX, y - 235);
      const appearAt = 0.75 + (distFromTrunkTop / 240) * 1.9 + (i % 7) * 0.08;

      return {
        x,
        y,
        size: 5.5 + Math.random() * 8.5,
        rotation: (Math.random() - 0.5) * 0.65,
        color: heartPalette[Math.floor(Math.random() * heartPalette.length)],
        appearAt,
        swayOffset: Math.random() * Math.PI * 2,
      };
    });

    const fallingPetals = Array.from({ length: 28 }, () => ({
      x: canopyCenterX + (Math.random() - 0.5) * 260,
      y: 90 + Math.random() * 140,
      vy: 0.45 + Math.random() * 0.75,
      vx: (Math.random() - 0.5) * 0.45,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      size: 4.5 + Math.random() * 4.5,
      color: heartPalette[Math.floor(Math.random() * heartPalette.length)],
      delay: 1.6 + Math.random() * 3.0,
      swayPhase: Math.random() * Math.PI * 2,
    }));

    const sparkles = Array.from({ length: 26 }, () => ({
      x: 70 + Math.random() * 360,
      y: 60 + Math.random() * 330,
      r: 1.2 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
      vy: -0.15 - Math.random() * 0.25,
    }));

    const startTime = performance.now();
    let animId = null;

    const render = (now) => {
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, W, H);

      const moundAlpha = Math.min(1, elapsed / 0.9);
      ctx.save();
      ctx.globalAlpha = moundAlpha;
      const baseGlow = ctx.createRadialGradient(W / 2, 392, 10, W / 2, 392, 165);
      baseGlow.addColorStop(0, 'rgba(255, 192, 224, 0.55)');
      baseGlow.addColorStop(0.5, 'rgba(205, 105, 165, 0.25)');
      baseGlow.addColorStop(1, 'rgba(205, 105, 165, 0)');
      ctx.fillStyle = baseGlow;
      ctx.beginPath();
      ctx.ellipse(W / 2, 392, 165, 36, 0, 0, Math.PI * 2);
      ctx.fill();

      const moundGrad = ctx.createLinearGradient(0, 368, 0, 412);
      moundGrad.addColorStop(0, '#784664');
      moundGrad.addColorStop(1, '#3a1a3d');
      ctx.fillStyle = moundGrad;
      ctx.beginPath();
      ctx.moveTo(155, 404);
      ctx.quadraticCurveTo(250, 362, 345, 404);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      const canopyGlowProg = Math.max(0, Math.min(1, (elapsed - 0.8) / 2.6));
      if (canopyGlowProg > 0) {
        const cGlow = ctx.createRadialGradient(
          canopyCenterX,
          canopyCenterY,
          20,
          canopyCenterX,
          canopyCenterY,
          185
        );
        cGlow.addColorStop(0, `rgba(255, 105, 175, ${0.28 * canopyGlowProg})`);
        cGlow.addColorStop(0.65, `rgba(220, 48, 128, ${0.12 * canopyGlowProg})`);
        cGlow.addColorStop(1, 'rgba(220, 48, 128, 0)');
        ctx.fillStyle = cGlow;
        ctx.beginPath();
        ctx.arc(canopyCenterX, canopyCenterY, 185, 0, Math.PI * 2);
        ctx.fill();
      }

      const trunkProg = Math.min(1, elapsed / 1.15);
      const branchProg = Math.max(0, Math.min(1, (elapsed - 0.45) / 1.1));

      strokePartialCurve(
        ctx,
        [
          { x: 256, y: 392 },
          { x: 228, y: 318 },
          { x: 250, y: 235 },
        ],
        trunkProg,
        28,
        13,
        '#4a251d'
      );
      strokePartialCurve(
        ctx,
        [
          { x: 252, y: 392 },
          { x: 225, y: 318 },
          { x: 249, y: 236 },
        ],
        trunkProg,
        12,
        5,
        '#7d473a'
      );

      strokePartialCurve(
        ctx,
        [
          { x: 252, y: 386 },
          { x: 222, y: 395 },
          { x: 198, y: 403 },
        ],
        trunkProg,
        10,
        3,
        '#4a251d'
      );
      strokePartialCurve(
        ctx,
        [
          { x: 258, y: 386 },
          { x: 282, y: 396 },
          { x: 306, y: 404 },
        ],
        trunkProg,
        9,
        2.5,
        '#4a251d'
      );

      const branches = [
        [{ x: 248, y: 244 }, { x: 205, y: 198 }, { x: 168, y: 158 }],
        [{ x: 250, y: 244 }, { x: 294, y: 198 }, { x: 334, y: 155 }],
        [{ x: 246, y: 258 }, { x: 185, y: 232 }, { x: 145, y: 205 }],
        [{ x: 252, y: 256 }, { x: 312, y: 230 }, { x: 356, y: 202 }],
        [{ x: 249, y: 236 }, { x: 242, y: 182 }, { x: 232, y: 145 }],
        [{ x: 250, y: 236 }, { x: 262, y: 185 }, { x: 274, y: 148 }],
        [{ x: 205, y: 198 }, { x: 195, y: 155 }, { x: 196, y: 118 }],
        [{ x: 294, y: 198 }, { x: 306, y: 154 }, { x: 304, y: 118 }],
      ];

      branches.forEach((pts, idx) => {
        const localProg = Math.max(0, Math.min(1, branchProg * 1.25 - idx * 0.06));
        strokePartialCurve(ctx, pts, localProg, 8.5, 2.2, '#532a22');
      });

      for (const h of canopyHearts) {
        if (elapsed < h.appearAt) continue;
        const age = elapsed - h.appearAt;
        const t = Math.min(1, age / 0.45);
        const popScale =
          t < 1
            ? 0.2 + 0.8 * Math.sin((t * Math.PI) / 2) * (1 + 0.14 * Math.sin(t * Math.PI))
            : 1;
        const gentleBreath = Math.sin(elapsed * 1.6 + h.swayOffset) * 0.04;
        const dx = Math.sin(elapsed * 1.1 + h.swayOffset) * 1.1;
        drawHeart(
          ctx,
          h.x + dx,
          h.y,
          h.size * popScale * (1 + gentleBreath),
          h.rotation,
          h.color,
          Math.min(0.95, t * 1.1)
        );
      }

      for (const p of fallingPetals) {
        if (elapsed < p.delay) continue;
        p.y += p.vy;
        p.swayPhase += 0.035;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.55;
        p.rot += p.vRot;

        if (p.y > 406) {
          p.y = 115 + Math.random() * 95;
          p.x = canopyCenterX + (Math.random() - 0.5) * 260;
        }
        const fade = p.y > 365 ? Math.max(0, (406 - p.y) / 41) : 0.9;
        drawHeart(ctx, p.x, p.y, p.size, p.rot, p.color, fade);
      }

      for (const s of sparkles) {
        s.phase += 0.04;
        s.y += s.vy;
        if (s.y < 30) {
          s.y = 395;
          s.x = 70 + Math.random() * 360;
        }
        const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3.5);
        grad.addColorStop(0, `rgba(255, 240, 210, ${alpha})`);
        grad.addColorStop(0.5, `rgba(255, 165, 220, ${alpha * 0.5})`);
        grad.addColorStop(1, 'rgba(255, 165, 220, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleBegin = () => {
    startMusicOnInteraction();
    musicEngine.playSparkleChime();
    onBegin();
  };

  return (
    <div className="flex w-full max-w-4xl flex-col items-center justify-center gap-2 text-center sm:gap-3">
      <motion.div
        className="relative flex h-[41dvh] w-[86vw] max-h-[410px] max-w-[470px] items-center justify-center sm:h-[48dvh]"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <canvas ref={canvasRef} className="h-full w-full object-contain" />
      </motion.div>

      <motion.h1
        className="font-display text-glow-pink px-2 text-3xl leading-tight font-semibold text-pink-50 sm:text-5xl"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.85, ease: 'easeOut' }}
      >
        Happy Birthday, Shruthi
      </motion.h1>

      <motion.p
        className="font-serif mb-1 px-4 text-base italic text-pink-100/90 sm:text-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
      >
        Every heart on this tree carries a wish just for you ✨
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.92 }}
        animate={{ opacity: treeReady ? 1 : 0.85, y: 0, scale: 1 }}
        transition={{ delay: 1.15, duration: 0.65 }}
      >
        <motion.button
          type="button"
          onClick={handleBegin}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-pink-100/55 bg-gradient-to-r from-pink-500 via-fuchsia-600 to-purple-600 px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_10px_30px_rgba(219,39,119,0.45),0_0_28px_rgba(244,114,182,0.5),inset_0_1px_0_rgba(255,255,255,0.35)] transition hover:brightness-110 sm:px-7 sm:py-3.5 sm:text-base"
        >
          <span>Begin Your Surprise</span>
          <Heart className="h-4 w-4 fill-white text-white sm:h-4.5 sm:w-4.5" />
        </motion.button>
      </motion.div>
    </div>
  );
}
