
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Pause, Heart, Sparkles } from "lucide-react";

import { DEFAULT_MEMORIES } from "../../config/defaultMemories";

const Stage4MemoryLane = () => {
  const memories = DEFAULT_MEMORIES;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentMemory = memories[currentIndex];

  // Automatic slideshow
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % memories.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [isPlaying, memories.length]);

  // Next photo
  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev + 1) % memories.length);
  };

  // Previous photo
  const previousPhoto = () => {
    setCurrentIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  return (
    <section className="relative w-full min-h-screen min-h-[100svh] overflow-x-hidden overflow-y-auto bg-gradient-to-br from-[#25053e] via-[#54106e] to-[#9b347f] text-white">

      {/* Star background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 35 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: i % 3 === 0 ? 4 : 2,
              height: i % 3 === 0 ? 4 : 2,
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
            }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{
              duration: 2 + (i % 4),
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}

        <div className="absolute w-64 h-64 bg-pink-500/20 blur-[100px] rounded-full top-1/4 left-0" />
        <div className="absolute w-64 h-64 bg-purple-400/20 blur-[100px] rounded-full bottom-1/4 right-0" />
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen min-h-[100svh] flex flex-col items-center px-4 pt-24 pb-12 sm:pt-16">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 w-full"
        >
          <div className="flex justify-center items-center gap-2 mb-3">
            <Sparkles className="text-yellow-300 w-4 h-4" />
            <p className="text-pink-200 text-xs tracking-[0.3em] uppercase">
              Our beautiful memories
            </p>
            <Sparkles className="text-yellow-300 w-4 h-4" />
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight">
            A walk down memory lane
            <span className="text-pink-400 ml-2">♥</span>
          </h1>

          <p className="text-purple-200 text-sm mt-3">
            Every picture holds a beautiful memory
          </p>
        </motion.div>

        {/* Photo gallery */}
        <div className="flex items-center justify-center gap-2 sm:gap-6 w-full max-w-2xl mx-auto">

          {/* Previous */}
          <button
            onClick={previousPhoto}
            aria-label="Previous photo"
            className="shrink-0 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white/15 border border-white/20 hover:bg-white/30 flex items-center justify-center transition"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Polaroid */}
          <div className="w-full max-w-[260px] sm:max-w-[300px] md:max-w-[320px]">

            <AnimatePresence mode="wait">
              <motion.div
                key={currentMemory.id}
                initial={{ opacity: 0, scale: 0.94, rotate: 3 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                exit={{ opacity: 0, scale: 0.94, rotate: -3 }}
                transition={{ duration: 0.35 }}
                className="bg-white p-3 pb-6 shadow-2xl"
              >
                <div className="w-full aspect-[4/5] overflow-hidden bg-gray-100">
                  <img
                    src={currentMemory.image}
                    alt={currentMemory.caption}
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="text-gray-800 text-center font-serif text-base sm:text-lg mt-5 px-2">
                  {currentMemory.caption}
                </p>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Next */}
          <button
            onClick={nextPhoto}
            aria-label="Next photo"
            className="shrink-0 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white/15 border border-white/20 hover:bg-white/30 flex items-center justify-center transition"
          >
            <ChevronRight size={24} />
          </button>

        </div>

        {/* Photo counter - only one */}
        <p className="mt-6 text-purple-100 text-sm tracking-widest">
          {currentIndex + 1} / {memories.length}
        </p>

        {/* Slideshow */}
        <button
          onClick={() => setIsPlaying((prev) => !prev)}
          className="mt-5 flex items-center gap-2 px-7 py-3 rounded-full bg-pink-500 hover:bg-pink-400 shadow-lg transition"
        >
          {isPlaying ? <Pause size={17} /> : <Play size={17} />}
          {isPlaying ? "Pause Slideshow" : "Play Slideshow"}
        </button>

        {/* Footer */}
        <div className="mt-6 flex items-center gap-2 text-pink-200 text-xs">
          Made with love
          <Heart size={13} fill="currentColor" />
        </div>

      </div>
    </section>
  );
};

export default Stage4MemoryLane;
