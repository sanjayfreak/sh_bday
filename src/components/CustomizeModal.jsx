import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Upload, Trash2, Plus, RotateCcw, Music } from 'lucide-react';
import {
  useBirthday,
  DEFAULT_BALLOON_MESSAGES,
  DEFAULT_LETTER_BODY,
} from '../context/BirthdayContext';

export default function CustomizeModal({ isOpen, onClose }) {
  const {
    herName,
    letterBody,
    balloonMessages,
    memories,
    customAudioName,
    customAudioDataUrl,
    updateHerName,
    updateLetterBody,
    updateBalloonMessages,
    addMemories,
    updateMemoryCaption,
    removeMemory,
    setCustomAudio,
    resetAll,
  } = useBirthday();

  const [tab, setTab] = useState('general');
  const [newMessage, setNewMessage] = useState('');

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    Promise.all(
      files.map(
        (file, idx) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => {
              const rotations = [-3.2, 2.7, -2.1, 3.4, -1.8];
              resolve({
                id: `custom-${Date.now()}-${idx}`,
                image: reader.result,
                caption: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ') || 'cherished memory',
                date: 'Special moment',
                rotation: rotations[idx % rotations.length],
              });
            };
            reader.readAsDataURL(file);
          })
      )
    ).then((loaded) => {
      addMemories(loaded);
    });
    e.target.value = '';
  };

  const handleAudioUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCustomAudio(reader.result, file.name);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleBalloonEdit = (index, val) => {
    const updated = [...balloonMessages];
    updated[index] = val;
    updateBalloonMessages(updated);
  };

  const handleAddBalloon = () => {
    if (!newMessage.trim()) return;
    updateBalloonMessages([...balloonMessages, newMessage.trim()]);
    setNewMessage('');
  };

  const handleRemoveBalloon = (index) => {
    if (balloonMessages.length <= 1) return;
    updateBalloonMessages(balloonMessages.filter((_, idx) => idx !== index));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-purple-950/75 p-3 backdrop-blur-md sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Personalize Surprise"
            className="flex max-h-[88dvh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-pink-200/30 bg-gradient-to-br from-[#2d0f48] to-[#1b0930] text-pink-50 shadow-[0_24px_70px_rgba(8,2,18,0.8),0_0_40px_rgba(236,72,153,0.22)]"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-pink-200/15 px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex items-center gap-2 font-display text-lg font-semibold sm:text-xl">
                <Sparkles className="h-4.5 w-4.5 text-pink-300" />
                <span>Personalize Surprise</span>
              </div>
              <button
                type="button"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-pink-100 transition hover:bg-white/20"
                onClick={onClose}
                aria-label="Close customize modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 gap-1.5 border-b border-pink-200/10 px-4 py-2.5 sm:flex sm:flex-wrap sm:px-6">
              {[
                { id: 'general', label: 'Name & Letter' },
                { id: 'balloons', label: 'Balloon Wishes' },
                { id: 'photos', label: 'Memory Photos' },
                { id: 'music', label: 'Music' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`cursor-pointer rounded-full border px-3 py-1.5 text-center text-xs font-medium whitespace-nowrap transition sm:px-3.5 sm:text-sm ${
                    tab === t.id
                      ? 'border-pink-200/45 bg-gradient-to-r from-pink-500/50 to-purple-500/50 text-white'
                      : 'border-transparent bg-white/5 text-pink-100/75 hover:bg-white/10'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="custom-scroll flex flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-6">
              {tab === 'general' && (
                <>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-pink-200/90 sm:text-sm" htmlFor="her-name-input">
                      Birthday Person&apos;s Name
                    </label>
                    <input
                      id="her-name-input"
                      type="text"
                      className="w-full rounded-xl border border-pink-200/25 bg-[#120622]/70 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                      value={herName}
                      onChange={(e) => updateHerName(e.target.value)}
                      placeholder="Enter her name..."
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-xs font-medium text-pink-200/90 sm:text-sm" htmlFor="letter-body-input">
                        Personal Birthday Letter (Stage 5)
                      </label>
                      <button
                        type="button"
                        className="cursor-pointer rounded-full border border-pink-200/25 bg-white/10 px-2.5 py-1 text-xs text-pink-100 transition hover:bg-white/15"
                        onClick={() => updateLetterBody(DEFAULT_LETTER_BODY)}
                      >
                        Restore Default
                      </button>
                    </div>
                    <textarea
                      id="letter-body-input"
                      className="custom-scroll min-h-[150px] w-full resize-y rounded-xl border border-pink-200/25 bg-[#120622]/70 px-3.5 py-2.5 text-sm leading-relaxed text-white outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                      value={letterBody}
                      onChange={(e) => updateLetterBody(e.target.value)}
                    />
                  </div>
                </>
              )}

              {tab === 'balloons' && (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-pink-200/90 sm:text-sm">
                      Messages revealed when balloons pop
                    </span>
                    <button
                      type="button"
                      className="cursor-pointer rounded-full border border-pink-200/25 bg-white/10 px-2.5 py-1 text-xs text-pink-100 transition hover:bg-white/15"
                      onClick={() => updateBalloonMessages(DEFAULT_BALLOON_MESSAGES)}
                    >
                      Restore Defaults
                    </button>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {balloonMessages.map((msg, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          className="w-full rounded-xl border border-pink-200/25 bg-[#120622]/70 px-3 py-2 text-sm text-white outline-none transition focus:border-pink-400"
                          value={msg}
                          onChange={(e) => handleBalloonEdit(idx, e.target.value)}
                        />
                        <button
                          type="button"
                          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-rose-300/30 bg-rose-500/15 text-rose-300 transition hover:bg-rose-500/30 disabled:opacity-40"
                          onClick={() => handleRemoveBalloon(idx)}
                          disabled={balloonMessages.length <= 1}
                          title="Remove message"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="mt-1 flex items-center gap-2">
                    <input
                      type="text"
                      className="w-full rounded-xl border border-pink-200/25 bg-[#120622]/70 px-3 py-2 text-sm text-white outline-none transition focus:border-pink-400"
                      placeholder="Add another sweet message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddBalloon()}
                    />
                    <button
                      type="button"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-pink-200/40 bg-gradient-to-r from-pink-500 to-fuchsia-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md sm:text-sm"
                      onClick={handleAddBalloon}
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add</span>
                    </button>
                  </div>
                </>
              )}

              {tab === 'photos' && (
                <>
                  <label className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed border-pink-300/50 bg-white/5 p-4 text-center transition hover:border-pink-300 hover:bg-white/10">
                    <Upload className="h-5 w-5 text-pink-300" />
                    <span className="text-sm font-medium text-pink-50">Click to upload your own photos</span>
                    <span className="text-xs text-pink-200/75">Select one or multiple images (JPG, PNG, WEBP)</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {memories.map((mem) => (
                      <div
                        key={mem.id}
                        className="flex flex-col gap-2 rounded-2xl border border-pink-200/20 bg-white/5 p-2.5"
                      >
                        <img
                          src={mem.image}
                          alt={mem.caption}
                          className="h-28 w-full rounded-xl object-cover"
                        />
                        <input
                          type="text"
                          className="w-full rounded-lg border border-pink-200/25 bg-[#120622]/70 px-2.5 py-1.5 text-xs text-white outline-none focus:border-pink-400"
                          value={mem.caption}
                          onChange={(e) => updateMemoryCaption(mem.id, e.target.value)}
                          placeholder="Photo caption..."
                        />
                        <button
                          type="button"
                          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-rose-300/25 bg-rose-500/10 py-1 text-xs text-rose-300 transition hover:bg-rose-500/25 disabled:opacity-40"
                          onClick={() => removeMemory(mem.id)}
                          disabled={memories.length <= 1}
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {tab === 'music' && (
                <>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium text-pink-200/90 sm:text-sm">
                      Background Romantic Music
                    </span>
                    <p className="text-xs leading-relaxed text-pink-100/80 sm:text-sm">
                      By default, a gentle romantic piano &amp; harp instrumental plays smoothly after you
                      click &ldquo;Begin Your Surprise ❤️&rdquo;. You can also upload your own MP3 or audio file below.
                    </p>
                  </div>

                  <label className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed border-pink-300/50 bg-white/5 p-5 text-center transition hover:border-pink-300 hover:bg-white/10">
                    <Music className="h-5 w-5 text-pink-300" />
                    <span className="text-sm font-medium text-pink-50">
                      {customAudioDataUrl
                        ? `Selected: ${customAudioName || 'Custom Track'}`
                        : 'Upload custom MP3 / audio track (optional)'}
                    </span>
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleAudioUpload}
                      className="hidden"
                    />
                  </label>

                  {customAudioDataUrl && (
                    <button
                      type="button"
                      className="cursor-pointer self-start rounded-full border border-pink-200/25 bg-white/10 px-4 py-1.5 text-xs text-pink-100 transition hover:bg-white/20"
                      onClick={() => setCustomAudio(null, '')}
                    >
                      Switch back to Built-in Romantic Piano
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-pink-200/15 px-4 py-3.5 sm:px-6">
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-pink-200/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-pink-100 transition hover:bg-white/20 sm:text-sm"
                onClick={resetAll}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset All</span>
              </button>
              <button
                type="button"
                className="cursor-pointer rounded-full border border-pink-200/40 bg-gradient-to-r from-pink-500 to-fuchsia-600 px-5 py-1.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(236,72,153,0.45)] transition hover:brightness-110 sm:text-sm"
                onClick={onClose}
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
