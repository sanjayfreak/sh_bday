import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { useBirthday } from '../../context/BirthdayContext';
import { musicEngine } from '../../utils/musicEngine';

const BALLOON_PALETTE = [
  { main: '#9ae6e6', highlight: '#e0ffff', shadow: '#48b5c4' },
  { main: '#c4a7f5', highlight: '#efe7ff', shadow: '#805ad5' },
  { main: '#f9a8d4', highlight: '#ffe4f3', shadow: '#db2777' },
  { main: '#93c5fd', highlight: '#dbeafe', shadow: '#3b82f6' },
  { main: '#fbcfe8', highlight: '#fff1f8', shadow: '#ec4899' },
  { main: '#ddd6fe', highlight: '#f5f3ff', shadow: '#7c3aed' },
];

const AMBIENT_BALLOONS = [
  { left: '6%', size: 32, delay: 0, dur: 11, color: '#9ae6e6' },
  { left: '18%', size: 24, delay: 2.5, dur: 13, color: '#c4a7f5' },
  { left: '34%', size: 20, delay: 5, dur: 14, color: '#93c5fd' },
  { left: '68%', size: 26, delay: 1.4, dur: 12, color: '#fbcfe8' },
  { left: '84%', size: 34, delay: 3.8, dur: 10.5, color: '#ddd6fe' },
  { left: '92%', size: 22, delay: 6.2, dur: 13.5, color: '#9ae6e6' },
];

const POP_BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function GlossyBalloon({ colorObj, index }) {
  const gradId = `balloonGrad-${index}`;
  return (
    <svg viewBox="0 0 110 175" className="block h-[112px] w-[72px] overflow-visible sm:h-[152px] sm:w-[96px]">
      <defs>
        <radialGradient id={gradId} cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor={colorObj.highlight} />
          <stop offset="45%" stopColor={colorObj.main} />
          <stop offset="100%" stopColor={colorObj.shadow} />
        </radialGradient>
      </defs>

      <ellipse cx="55" cy="64" rx="44" ry="52" fill={colorObj.main} opacity="0.24" />
      <path
        d="M55 8 C83 8 100 32 100 62 C100 94 76 116 55 119 C34 116 10 94 10 62 C10 32 27 8 55 8 Z"
        fill={`url(#${gradId})`}
      />
      <ellipse
        cx="35"
        cy="38"
        rx="11"
        ry="20"
        transform="rotate(-24 35 38)"
        fill="#ffffff"
        opacity="0.54"
      />
      <circle cx="29" cy="60" r="3.5" fill="#ffffff" opacity="0.45" />
      <path d="M51 118 L59 118 L62 124 L48 124 Z" fill={colorObj.shadow} />
      <path
        d="M55 124 Q63 138 51 150 Q42 162 56 174"
        fill="none"
        stroke="rgba(255, 248, 255, 0.85)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Stage3Balloons() {
  const { balloonMessages } = useBirthday();
  const [poppedIndices, setPoppedIndices] = useState([]);
  const [recentBurstIdx, setRecentBurstIdx] = useState(null);
  const [activeMessage, setActiveMessage] = useState(null);

  const handlePop = (idx, message) => {
    if (poppedIndices.includes(idx)) {
      setActiveMessage({ idx, text: message });
      return;
    }
    musicEngine.playPopSound();
    setPoppedIndices((prev) => [...prev, idx]);
    setRecentBurstIdx(idx);
    setActiveMessage({ idx, text: message });
    setTimeout(() => {
      setRecentBurstIdx((curr) => (curr === idx ? null : curr));
    }, 650);
  };

  const allPopped = poppedIndices.length >= balloonMessages.length;

  return (
    <div className="relative flex h-full w-full max-w-4xl flex-col items-center justify-between pt-1 text-center">
      {/* Ambient floating pastel sky balloons */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {AMBIENT_BALLOONS.map((b, i) => (
          <motion.div
            key={i}
            initial={{ y: '108dvh', opacity: 0 }}
            animate={{ y: '-22dvh', opacity: [0, 0.35, 0.35, 0] }}
            transition={{
              duration: b.dur,
              delay: b.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute blur-[0.5px]"
            style={{
              left: b.left,
              width: `${b.size}px`,
              height: `${b.size * 1.2}px`,
              borderRadius: '50% 50% 50% 50% / 45% 45% 55% 55%',
              background: `radial-gradient(circle at 32% 30%, #ffffff, ${b.color})`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        <motion.h2
          className="font-display text-glow-pink text-2xl font-semibold text-pink-50 sm:text-4xl md:text-5xl"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Pop the Balloons 🎈
        </motion.h2>
        <p className="mt-1 text-xs text-pink-100/85 sm:text-sm">
          {allPopped
            ? 'All birthday wishes unlocked! ✨'
            : `Tap each balloon to reveal a sweet wish (${poppedIndices.length} of ${balloonMessages.length})`}
        </p>
      </div>

      {/* Mobile 3-column grid / Desktop wrap arena */}
      <div className="relative z-10 grid w-full flex-1 grid-cols-3 place-items-center gap-x-2 gap-y-1 px-2 py-2 sm:flex sm:max-h-[430px] sm:flex-wrap sm:items-center sm:justify-center sm:gap-7">
        {balloonMessages.map((msg, idx) => {
          const isPopped = poppedIndices.includes(idx);
          const colorObj = BALLOON_PALETTE[idx % BALLOON_PALETTE.length];
          const floatDuration = 3.2 + (idx % 3) * 0.55;
          const floatDelay = idx * 0.25;

          return (
            <div
              key={idx}
              className="relative flex min-h-[116px] min-w-[76px] flex-col items-center justify-center sm:min-h-[155px] sm:min-w-[105px]"
            >
              {recentBurstIdx === idx && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.2, opacity: 0.9 }}
                    animate={{ scale: 2.1, opacity: 0 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="absolute h-16 w-16 rounded-full border-2"
                    style={{ borderColor: colorObj.highlight }}
                  />
                  {POP_BURST_ANGLES.map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return (
                      <motion.span
                        key={deg}
                        initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                        animate={{
                          x: Math.cos(rad) * 48,
                          y: Math.sin(rad) * 48,
                          scale: 0.1,
                          opacity: 0,
                        }}
                        transition={{ duration: 0.55, ease: 'easeOut' }}
                        className="absolute h-2 w-2 rounded-full"
                        style={{
                          background: deg % 90 === 0 ? '#fde68a' : colorObj.main,
                          boxShadow: `0 0 8px ${colorObj.highlight}`,
                        }}
                      />
                    );
                  })}
                </div>
              )}

              <AnimatePresence mode="wait">
                {!isPopped ? (
                  <motion.button
                    key="unpopped"
                    type="button"
                    className="flex cursor-pointer flex-col items-center bg-transparent p-0 outline-none"
                    onClick={() => handlePop(idx, msg)}
                    initial={{ opacity: 0, y: 36, scale: 0.75 }}
                    animate={{
                      opacity: 1,
                      y: [0, -10, 0],
                      rotate: [-2.2, 2.2, -2.2],
                      scale: 1,
                    }}
                    exit={{
                      scale: [1, 1.32, 0.15],
                      opacity: [1, 0.9, 0],
                      transition: { duration: 0.22 },
                    }}
                    transition={{
                      opacity: { duration: 0.5, delay: idx * 0.08 },
                      scale: { duration: 0.5, delay: idx * 0.08 },
                      y: {
                        duration: floatDuration,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: floatDelay,
                      },
                      rotate: {
                        duration: floatDuration * 1.25,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: floatDelay,
                      },
                    }}
                    whileHover={{ scale: 1.09, y: -8 }}
                    whileTap={{ scale: 0.92 }}
                    aria-label={`Pop balloon ${idx + 1}`}
                  >
                    <GlossyBalloon colorObj={colorObj} index={idx} />
                  </motion.button>
                ) : (
                  <motion.button
                    key="popped"
                    type="button"
                    onClick={() => setActiveMessage({ idx, text: msg })}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 16 }}
                    className="flex cursor-pointer flex-col items-center gap-1 rounded-full border border-pink-200/45 bg-white/15 px-3 py-2 text-pink-50 shadow-[0_0_24px_rgba(244,114,182,0.38)] sm:px-3.5 sm:py-2.5"
                    title="Tap to re-read this wish"
                  >
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4 fill-pink-400 text-pink-100" />
                      <Sparkles className="h-3.5 w-3.5 text-amber-200" />
                    </div>
                    <span className="text-[11px] font-medium">Wish #{idx + 1}</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Revealed message spotlight */}
      <div className="relative z-10 flex min-h-[76px] w-full justify-center sm:min-h-[88px]">
        <AnimatePresence mode="wait">
          {activeMessage && (
            <motion.div
              key={activeMessage.idx}
              className="mb-1 w-[94%] max-w-xl rounded-2xl border border-pink-200/35 bg-[#220c38]/60 px-4 py-2.5 shadow-[0_14px_40px_rgba(20,4,38,0.42),0_0_28px_rgba(244,114,182,0.28)] backdrop-blur-md sm:px-6 sm:py-3.5"
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <div className="mb-1 flex items-center justify-center gap-1.5 text-[11px] tracking-widest text-pink-200 uppercase sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 text-amber-200" />
                <span>Birthday Wish #{activeMessage.idx + 1}</span>
                <Sparkles className="h-3.5 w-3.5 text-amber-200" />
              </div>
              <p className="font-serif text-lg leading-snug italic text-white sm:text-2xl">
                &ldquo;{activeMessage.text}&rdquo;
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
