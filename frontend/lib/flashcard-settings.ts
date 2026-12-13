'use client';

import { useCallback, useEffect, useSyncExternalStore } from 'react';

import { isSpeechSupported, prepareSpeech } from '@/lib/speech';

export type CardSide = 'front' | 'back';

export type FlashcardSettings = {
  isFrontSoundEnabled: boolean;
  isBackSoundEnabled: boolean;
  firstSide: CardSide;
};

const STORAGE_KEY = 'vocarow:flashcard-settings';
const CHANGE_EVENT = 'vocarow:flashcard-settings-change';

const DEFAULT_SETTINGS: FlashcardSettings = {
  isFrontSoundEnabled: true,
  isBackSoundEnabled: true,
  firstSide: 'front',
};

const readBoolean = (value: unknown, fallback: boolean) =>
  typeof value === 'boolean' ? value : fallback;

const subscribe = (onChange: () => void) => {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);

  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
};

const parse = (raw: string | null): FlashcardSettings => {
  try {
    const value = raw ? JSON.parse(raw) : {};

    // Settings saved before sound was split by side had one switch for both sides
    const legacySound = readBoolean(value.isSoundEnabled, true);

    return {
      isFrontSoundEnabled: readBoolean(value.isFrontSoundEnabled, legacySound),
      isBackSoundEnabled: readBoolean(value.isBackSoundEnabled, legacySound),
      firstSide: value.firstSide === 'back' ? 'back' : 'front',
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
};

// useSyncExternalStore needs the same object back while the stored value is unchanged
let cachedRaw: string | null | undefined;
let cachedSettings = DEFAULT_SETTINGS;

const getSnapshot = () => {
  const raw = localStorage.getItem(STORAGE_KEY);

  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedSettings = parse(raw);
  }

  return cachedSettings;
};

const getServerSnapshot = () => DEFAULT_SETTINGS;

const getIsSpeechSupported = () => isSpeechSupported();
const getServerIsSpeechSupported = () => false;

/**
 * Flashcard settings, remembered on this device
 */
export const useFlashcardSettings = () => {
  const settings = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isSpeechSupported = useSyncExternalStore(
    subscribe,
    getIsSpeechSupported,
    getServerIsSpeechSupported,
  );

  const isAnySoundEnabled = settings.isFrontSoundEnabled || settings.isBackSoundEnabled;

  // Start listening for the first tap early, so the flashcards can read aloud on iOS
  useEffect(() => {
    if (isAnySoundEnabled) prepareSpeech();
  }, [isAnySoundEnabled]);

  const updateSettings = useCallback((patch: Partial<FlashcardSettings>) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...getSnapshot(), ...patch }));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return {
    ...settings,
    // Sound cannot play where the browser has no speech synthesis
    isFrontSoundEnabled: settings.isFrontSoundEnabled && isSpeechSupported,
    isBackSoundEnabled: settings.isBackSoundEnabled && isSpeechSupported,
    isSpeechSupported,
    updateSettings,
  };
};
