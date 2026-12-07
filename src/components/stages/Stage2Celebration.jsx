import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useBirthday } from '../../context/BirthdayContext';
import { musicEngine } from '../../utils/musicEngine';

const CANDLES = [
  { x: 108, y: 42, height: 50, delay: 0 },
  { x: 136, y: 46, height: 46, delay: 0.25 },
  { x: 164, y: 38, height: 54, delay: 0.12 },
  { x: 192, y: 45, height: 47, delay: 0.35 },
];

export default function Stage2Celebration() {
  const { displayName } = useBirthday();
  const [revealName, setRevealName] = useState(false);
  const [wishSpark, setWishSpark] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRevealName(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleMakeWish = () => {
    musicEngine.playSparkleChime();
    setWishSpark(true);
    setTimeout(() => setWishSpark(false), 1600);
  };

  return (
    <div className="flex w-full max-w-3xl flex-col items-center justify-center gap-3 text-center sm:gap-5">
      <motion.h2
        className="font-display text-glow-pink text-2xl font-semibold text-pink-50 sm:text-4xl md:text-5xl"
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
      >
        First things first 🎂
      </motion.h2>

      <motion.div
        className="relative flex w-[62vw] max-w-[295px] cursor-pointer flex-col items-center justify-center"
        initial={{ opacity: 0, scale: 0.85, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.8, type: 'spring', bounce: 0.32 }}
        onClick={handleMakeWish}
        title="Tap the cake to make a birthday wish!"
      >
        <div
          className="pointer-events-none absolute inset-[10%_8%] rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 196, 130, 0.36) 0%, rgba(236, 72, 153, 0.24) 50%, transparent 75%)',
          }}
        />

        <AnimatePresence>
          {wishSpark && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: 10 }}
              animate={{ opacity: 1, scale: 1.1, y: -24 }}
              exit={{ opacity: 0, y: -48 }}
              transition={{ duration: 0.9 }}
              className="absolute -top-3 z-20 flex items-center gap-1.5 rounded-full border border-yellow-300/50 bg-amber-200/20 px-3.5 py-1 text-xs font-semibold text-yellow-200"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Make a wish ✨</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative w-full">
          {CANDLES.map((c, idx) => {
            const leftPct = (c.x / 300) * 100;
            const topPct = (c.y / 290) * 100;
            return (
              <div
                key={idx}
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              >
                <div
                  className="candle-halo absolute top-[45%] left-1/2 h-10 w-10 rounded-full sm:h-11 sm:w-11"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255, 226, 130, 0.65) 0%, rgba(255, 145, 75, 0.22) 55%, transparent 75%)',
                    animationDelay: `${c.delay}s`,
                  }}
                />
                <div
                  className="candle-flame relative left-1/2 h-6 w-3.5"
                  style={{ animationDelay: `${c.delay}s` }}
                >
                  <svg viewBox="0 0 24 42" className="h-full w-full">
                    <defs>
                      <radialGradient id={`flameGrad-${idx}`} cx="50%" cy="62%" r="55%">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="38%" stopColor="#fef08a" />
                        <stop offset="72%" stopColor="#fb923c" />
                        <stop offset="100%" stopColor="#ea580c" stopOpacity="0.1" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M12 2 C17 12 22 22 20 30 C18.5 36.5 15.5 40 12 40 C8.5 40 5.5 36.5 4 30 C2 22 7 12 12 2 Z"
                      fill={`url(#flameGrad-${idx})`}
                    />
                    <ellipse cx="12" cy="29" rx="3.4" ry="7" fill="#ffffff" opacity="0.92" />
                  </svg>
                </div>
              </div>
            );
          })}

          <svg viewBox="0 0 300 290" className="block w-full overflow-visible">
            <defs>
              <linearGradient id="cakeBody" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f3a6c8" />
                <stop offset="32%" stopColor="#fbc7df" />
                <stop offset="72%" stopColor="#e58ab8" />
                <stop offset="100%" stopColor="#be649a" />
              </linearGradient>
              <linearGradient id="cakeTop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffdbf0" />
                <stop offset="100%" stopColor="#f4a8cc" />
              </linearGradient>
              <linearGradient id="plateGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#dcd0e8" />
                <stop offset="45%" stopColor="#fff9fd" />
                <stop offset="100%" stopColor="#c7b2d8" />
              </linearGradient>
              <linearGradient id="candlePink" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f472b6" />
                <stop offset="50%" stopColor="#fbcfe8" />
                <stop offset="100%" stopColor="#db2777" />
              </linearGradient>
            </defs>

            {CANDLES.map((c, idx) => (
              <g key={idx}>
                <line
                  x1={c.x}
                  y1={c.y}
                  x2={c.x}
                  y2={c.y + 8}
                  stroke="#3f1d38"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <rect
                  x={c.x - 5.5}
                  y={c.y + 7}
                  width="11"
                  height={c.height}
                  rx="4"
                  fill="url(#candlePink)"
                />
                <path
                  d={`M${c.x - 5} ${c.y + 18} L${c.x + 5} ${c.y + 12} M${c.x - 5} ${c.y + 30} L${c.x + 5} ${c.y + 24} M${c.x - 5} ${c.y + 42} L${c.x + 5} ${c.y + 36}`}
                  stroke="#fff7fb"
                  strokeWidth="2.2"
                  opacity="0.82"
                />
              </g>
            ))}

            <ellipse cx="150" cy="252" rx="116" ry="18" fill="rgba(22, 4, 38, 0.45)" />
            <rect x="132" y="226" width="36" height="24" rx="8" fill="#d9c6e8" />
            <ellipse cx="150" cy="249" rx="52" ry="10" fill="url(#plateGrad)" />
            <ellipse cx="150" cy="228" rx="116" ry="17" fill="url(#plateGrad)" />
            <ellipse cx="150" cy="224" rx="108" ry="13" fill="#fff5fc" opacity="0.7" />

            <path
              d="M66 106 L66 214 C66 226 234 226 234 214 L234 106 Z"
              fill="url(#cakeBody)"
            />
            <ellipse cx="150" cy="106" rx="84" ry="15" fill="url(#cakeTop)" />

            <path
              d="M68 124 Q109 156 150 124 Q191 156 232 124"
              fill="none"
              stroke="#ffe6f4"
              strokeWidth="2.5"
              strokeDasharray="1 7"
              strokeLinecap="round"
            />
            <path
              d="M68 152 Q109 184 150 152 Q191 184 232 152"
              fill="none"
              stroke="#f9d2ea"
              strokeWidth="2.2"
              strokeDasharray="1 7"
              strokeLinecap="round"
            />

            {[82, 104, 127, 150, 173, 196, 218].map((rx, i) => (
              <g key={i} transform={`translate(${rx}, ${i % 2 === 0 ? 104 : 107})`}>
                <circle cx="0" cy="0" r="11" fill={i % 2 === 0 ? '#f7b2d9' : '#c084fc'} />
                <path
                  d="M-5 0 C-5 -5 5 -5 5 0 C5 4 -3 5 -3 1"
                  fill="none"
                  stroke="#fff4fc"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  opacity="0.75"
                />
              </g>
            ))}

            {[94, 128, 165, 202].map((rx, i) => (
              <g key={i} transform={`translate(${rx}, ${i % 2 === 0 ? 186 : 191})`}>
                <circle cx="0" cy="0" r="13.5" fill="#7e3af2" opacity="0.85" />
                <circle cx="0" cy="0" r="9.5" fill="#a855f7" />
                <path
                  d="M-5 -1 C-5 -6 5 -6 5 -1 C5 4 -4 5 -4 0 C-4 -3 2 -3 2 0"
                  fill="none"
                  stroke="#f3e8ff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </g>
            ))}

            <path
              d="M66 215 Q80 222 94 217 Q108 225 122 219 Q136 226 150 220 Q164 226 178 219 Q192 225 206 217 Q220 222 234 215"
              fill="none"
              stroke="#f9c2df"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <span className="mt-0.5 text-xs tracking-wider text-pink-200/75">
          Tap the cake to make a wish ✨
        </span>
      </motion.div>

      <div className="flex min-h-[56px] items-center justify-center sm:min-h-[68px]">
        <AnimatePresence>
          {revealName && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="font-display glow-pulse-text bg-gradient-to-r from-pink-50 via-pink-200 to-amber-200 bg-clip-text text-3xl font-bold text-transparent sm:text-5xl"
            >
              Happy Birthday, Shruthi
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
