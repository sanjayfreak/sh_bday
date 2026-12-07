import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Pencil, Check, Sparkles } from 'lucide-react';
import { useBirthday } from '../../context/BirthdayContext';
import { musicEngine } from '../../utils/musicEngine';

export default function Stage5Letter({ onProceedFinale }) {
  const { isEditMode, displayName, letterBody, updateLetterBody } = useBirthday();
  const [opened, setOpened] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(letterBody);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpened(true);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  const handleSave = () => {
    updateLetterBody(draft);
    setIsEditing(false);
  };

  const handleHeartNext = () => {
    musicEngine.playSparkleChime();
    onProceedFinale();
  };

  return (
    <div className="flex w-full max-w-2xl flex-col items-center justify-center px-1">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.button
            key="envelope"
            type="button"
            onClick={() => {
              musicEngine.playSparkleChime();
              setOpened(true);
            }}
            initial={{ opacity: 0, scale: 0.84, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.08, y: -18 }}
            transition={{ duration: 0.5 }}
            className="relative flex h-48 w-[84vw] max-w-[340px] cursor-pointer flex-col items-center justify-center gap-2.5 overflow-hidden rounded-2xl border border-pink-200/65 bg-gradient-to-br from-[#fffaf4] to-[#fce8ef] shadow-[0_24px_60px_rgba(15,4,28,0.6),0_0_42px_rgba(244,114,182,0.35)] sm:h-56"
            aria-label="Open birthday letter"
          >
            <svg viewBox="0 0 340 120" className="pointer-events-none absolute top-0 left-0 w-full">
              <path
                d="M0 0 L170 105 L340 0 Z"
                fill="rgba(244, 198, 216, 0.48)"
                stroke="rgba(219, 130, 168, 0.35)"
              />
            </svg>

            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="z-10 flex h-13 w-13 items-center justify-center rounded-full shadow-[0_6px_20px_rgba(190,18,60,0.45)]"
              style={{ background: 'radial-gradient(circle at 35% 30%, #fb7185, #be123c)' }}
            >
              <Heart className="h-6 w-6 fill-rose-100 text-rose-100" />
            </motion.div>

            <span className="font-script z-10 text-xl text-pink-900 sm:text-2xl">
              A letter for Panda ...
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="letter-card"
            className="cream-paper custom-scroll relative max-h-[73dvh] w-full overflow-y-auto rounded-2xl border border-rose-200/80 p-4 text-left text-[#482339] shadow-[0_24px_65px_rgba(15,4,28,0.58),0_0_48px_rgba(249,168,212,0.34)] sm:max-h-[68dvh] sm:p-9"
            initial={{ opacity: 0, y: 42, scaleY: 0.78, scaleX: 0.94 }}
            animate={{ opacity: 1, y: 0, scaleY: 1, scaleX: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-2 flex items-center justify-between sm:mb-4">
              <div className="flex items-center gap-1.5 text-pink-700">
                <motion.div
                  animate={{ scale: [1, 1.18, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Heart className="h-5 w-5 fill-pink-500 text-pink-600" />
                </motion.div>
                <Sparkles className="h-4 w-4 text-amber-600" />
              </div>

              {isEditMode &&
                (!isEditing ? (
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(letterBody);
                      setIsEditing(true);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-pink-700/20 bg-pink-100/75 px-3 py-1 text-xs font-medium text-pink-900 transition hover:bg-pink-200/75"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Edit Letter</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-pink-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-pink-700"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Save</span>
                  </button>
                ))}
            </div>

            <motion.h3
              className="font-script mb-1.5 text-2xl font-bold text-[#9d2463] sm:mb-3 sm:text-4xl"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.65 }}
            >
              Dear Panda,
            </motion.h3>

            <AnimatePresence mode="wait">
              {isEditMode && isEditing ? (
                <motion.textarea
                  key="editor"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="font-script min-h-[180px] w-full resize-y rounded-xl border border-pink-500/35 bg-white/85 p-3 text-lg leading-snug text-[#4f253c] outline-none sm:text-2xl sm:leading-relaxed"
                />
              ) : (
                <motion.div
                  key="reader"
                  className="font-script text-[17.5px] leading-[1.42] whitespace-pre-wrap text-[#4f253c] sm:text-2xl sm:leading-relaxed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.8 }}
                >
                 Dear Panda, 🐼❤️✨

On your special day, 🎂🎉 I just want to tell you how much you mean to me. 🥹💗

You have been with me during some of the hardest times in my life. 🤗 When I felt low, you listened to me, supported me and made me smile. 🫂💕 You may not know how much that means to me, but I will always be thankful for it. ❤️

Thank you for listening to my silly talks 😂, sharing laughs with me 🥰 and being there whenever I needed someone. Even on my bad days, talking to you could make things feel better. 🌸💫

I don't know how to explain it, but I'm really lucky to have a friend like you. 🥺💖 I hope we always stay this close and make many more beautiful memories together. 📸✨

I wish you lots of happiness, success and love. 🌈💝 May all your dreams come true. Keep smiling, stay happy and never change the beautiful person you are. 🦋🌷

And remember, just like you stood by me during my hard times, I'll always be there for you whenever you need me. 🫂❤️

**Happy Birthday, Panda!** 🥹🎂🎀❤️

Thank you for being you. You are truly special to me. 🫶💗

With lots of love,  
Your friend ❤️✨
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              className="mt-3.5 flex flex-col items-center sm:mt-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.65 }}
            >
              <motion.button
                type="button"
                onClick={handleHeartNext}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-pink-600/30 bg-gradient-to-r from-pink-50 to-pink-100 px-5 py-2.5 text-sm font-semibold text-pink-700 shadow-[0_6px_20px_rgba(219,39,119,0.22)] transition hover:shadow-[0_10px_26px_rgba(219,39,119,0.36)] sm:px-6"
                aria-label="Open Grand Finale"
              >
                <motion.span
                  animate={{ scale: [1, 1.24, 1] }}
                  transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex"
                >
                  <Heart className="h-4.5 w-4.5 fill-pink-600 text-pink-600" />
                </motion.span>
                <span>Open Your Final Surprise</span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
