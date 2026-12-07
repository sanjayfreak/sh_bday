import React from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StageControls({
  stage,
  totalStages = 6,
  onPrev,
  onNext,
  onGoTo,
  nextLabel = 'Next',
  showNext = true,
  isFinale = false,
  onReplay,
}) {
  if (stage === 1) {
    return (
      <div className="pointer-events-none fixed right-3 bottom-3 left-3 z-30 flex justify-center sm:bottom-4">
        <div className="glass-pill pointer-events-auto inline-flex items-center gap-2 rounded-full px-3.5 py-2">
          {Array.from({ length: totalStages }, (_, idx) => {
            const num = idx + 1;
            const active = num === stage;
            return (
              <button
                key={num}
                type="button"
                onClick={() => onGoTo(num)}
                aria-label={`Go to stage ${num}`}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  active
                    ? 'w-6 bg-pink-300 shadow-[0_0_10px_rgba(249,168,212,0.9)]'
                    : 'w-2 bg-pink-100/35 hover:bg-pink-100/70'
                }`}
              />
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed right-3 bottom-3 left-3 z-30 mx-auto flex max-w-2xl items-center justify-between gap-2 sm:right-4 sm:bottom-4 sm:left-4">
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onPrev}
        className="glass-pill pointer-events-auto inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-xs font-medium text-pink-100 sm:gap-1.5 sm:px-4 sm:text-sm"
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Back</span>
      </motion.button>

      {/* Progress dots */}
      <div className="glass-pill pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 sm:gap-2 sm:px-3.5">
        {Array.from({ length: totalStages }, (_, idx) => {
          const num = idx + 1;
          const active = num === stage;
          return (
            <button
              key={num}
              type="button"
              onClick={() => onGoTo(num)}
              aria-label={`Go to stage ${num}`}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 sm:h-2 ${
                active
                  ? 'w-4 bg-pink-300 shadow-[0_0_10px_rgba(249,168,212,0.9)] sm:w-6'
                  : 'w-1.5 bg-pink-100/35 hover:bg-pink-100/70 sm:w-2'
              }`}
            />
          );
        })}
      </div>

      {isFinale ? (
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onReplay}
          className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-300/45 bg-gradient-to-r from-amber-500/35 to-pink-500/40 px-3.5 py-2 text-xs font-semibold text-amber-100 shadow-[0_0_22px_rgba(251,191,36,0.3)] backdrop-blur-md transition hover:from-amber-500/50 hover:to-pink-500/55 sm:px-4 sm:text-sm"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Replay</span>
        </motion.button>
      ) : showNext ? (
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="pointer-events-auto inline-flex cursor-pointer items-center gap-1 rounded-full border border-pink-200/40 bg-gradient-to-r from-pink-500/85 to-fuchsia-600/85 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_0_22px_rgba(236,72,153,0.48)] backdrop-blur-md transition hover:from-pink-500 hover:to-fuchsia-600 sm:gap-1.5 sm:px-5 sm:text-sm"
        >
          <span>{nextLabel}</span>
          <ChevronRight className="h-4 w-4" />
        </motion.button>
      ) : (
        <div className="w-20" />
      )}
    </div>
  );
}
