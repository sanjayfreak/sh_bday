import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';
import { musicEngine } from '../utils/musicEngine';

const STORAGE_KEY = 'shru_birthday_edit_draft_v1';

export const DEFAULT_BALLOON_MESSAGES = BIRTHDAY_CONFIG.balloonMessages;
export const DEFAULT_LETTER_BODY = BIRTHDAY_CONFIG.letterBody;

const BirthdayContext = createContext(null);

export function BirthdayProvider({ children }) {
  const [isEditMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('edit') === 'true' || params.get('customize') === '1';
  });

  const [config, setConfig] = useState(() => {
    if (isEditMode) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          return {
            ...BIRTHDAY_CONFIG,
            ...parsed,
            balloonMessages:
              Array.isArray(parsed.balloonMessages) && parsed.balloonMessages.length > 0
                ? parsed.balloonMessages
                : BIRTHDAY_CONFIG.balloonMessages,
            memories:
              Array.isArray(parsed.memories) && parsed.memories.length > 0
                ? parsed.memories
                : BIRTHDAY_CONFIG.memories,
          };
        }
      } catch {
        // Ignore storage errors
      }
    }
    return BIRTHDAY_CONFIG;
  });

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.55);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (!isEditMode) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore quota errors
    }
  }, [config, isEditMode]);

  useEffect(() => {
    musicEngine.setCustomTrack(config.customAudioDataUrl || config.customAudioUrl || null);
  }, [config.customAudioDataUrl, config.customAudioUrl]);

  const startMusicOnInteraction = useCallback(() => {
    if (!hasInteracted) {
      setHasInteracted(true);
      musicEngine.start();
      setIsMusicPlaying(true);
    }
  }, [hasInteracted]);

  const toggleMusic = useCallback(() => {
    setHasInteracted(true);
    const playing = musicEngine.toggle();
    setIsMusicPlaying(playing);
  }, []);

  const setVolume = useCallback((val) => {
    setVolumeState(val);
    musicEngine.setVolume(val);
  }, []);

  const updateHerName = useCallback((herName) => {
    setConfig((prev) => ({ ...prev, herName }));
  }, []);

  const updateLetterBody = useCallback((letterBody) => {
    setConfig((prev) => ({ ...prev, letterBody }));
  }, []);

  const updateBalloonMessages = useCallback((balloonMessages) => {
    setConfig((prev) => ({ ...prev, balloonMessages }));
  }, []);

  const addMemories = useCallback((newMemories) => {
    setConfig((prev) => ({
      ...prev,
      memories: [...prev.memories, ...newMemories],
    }));
  }, []);

  const updateMemoryCaption = useCallback((id, caption) => {
    setConfig((prev) => ({
      ...prev,
      memories: prev.memories.map((m) => (m.id === id ? { ...m, caption } : m)),
    }));
  }, []);

  const removeMemory = useCallback((id) => {
    setConfig((prev) => ({
      ...prev,
      memories: prev.memories.filter((m) => m.id !== id),
    }));
  }, []);

  const setCustomAudio = useCallback((dataUrl, name) => {
    setConfig((prev) => ({
      ...prev,
      customAudioDataUrl: dataUrl,
      customAudioName: name || '',
    }));
  }, []);

  const resetAll = useCallback(() => {
    setConfig(BIRTHDAY_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return (
    <BirthdayContext.Provider
      value={{
        ...config,
        isEditMode,
        displayName: config.herName.trim() || 'Shru',
        isMusicPlaying,
        volume,
        hasInteracted,
        startMusicOnInteraction,
        toggleMusic,
        setVolume,
        updateHerName,
        updateLetterBody,
        updateBalloonMessages,
        addMemories,
        updateMemoryCaption,
        removeMemory,
        setCustomAudio,
        resetAll,
      }}
    >
      {children}
    </BirthdayContext.Provider>
  );
}

export function useBirthday() {
  const ctx = useContext(BirthdayContext);
  if (!ctx) throw new Error('useBirthday must be used inside BirthdayProvider');
  return ctx;
}
