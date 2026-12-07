import React from 'react';
import { Volume2, VolumeX, Sparkles, Music } from 'lucide-react';
import { motion } from 'framer-motion';
import { useBirthday } from '../context/BirthdayContext';

export default function TopControls({ onOpenCustomize }) {
  const { isEditMode, isMusicPlaying, volume, toggleMusic, setVolume } = useBirthday();

  return (
    <div
      className={`pointer-events-none fixed top-3 right-3 left-3 z-40 flex items-center gap-2 sm:top-4 sm:right-4 sm:left-4 ${
        isEditMode ? 'justify-between' : 'justify-end'
      }`}
    >
      {isEditMode && (
        <motion.button
          type="button"
          onClick={onOpenCustomize}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="glass-pill pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-pink-100 transition sm:px-3.5 sm:py-2 sm:text-sm"
          title="Customize name, photos, letter & music"
        >
          <Sparkles className="h-3.5 w-3.5 text-pink-300" />
          <span>Customize</span>
        </motion.button>
      )}

      <div className="glass-pill pointer-events-auto inline-flex items-center gap-2 rounded-full px-3 py-1.5 sm:gap-2.5 sm:px-3.5 sm:py-2">
        <button
          type="button"
          onClick={toggleMusic}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-pink-100 transition hover:text-white sm:text-sm"
          aria-label={isMusicPlaying ? 'Turn music off' : 'Turn music on'}
          title={isMusicPlaying ? 'Pause romantic music' : 'Play romantic music'}
        >
          {isMusicPlaying ? (
            <>
              <Music className="h-3.5 w-3.5 animate-pulse text-pink-300" />
              <span className="hidden sm:inline">Music On</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 text-pink-200/75" />
              <span className="hidden text-pink-200/80 sm:inline">Music Off</span>
            </>
          )}
        </button>

        <div className="h-3.5 w-px bg-pink-200/25" />

        <div className="flex items-center gap-1.5">
          <Volume2 className="h-3.5 w-3.5 shrink-0 text-pink-200/85" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="volume-slider w-13 sm:w-20"
            aria-label="Music volume"
          />
        </div>
      </div>
    </div>
  );
}
