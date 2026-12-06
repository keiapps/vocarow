'use client';

import { useCallback, useEffect, useSyncExternalStore } from 'react';

import { isSpeechSupported, prepareSpeech } from '@/lib/speech';

export type CardSide = 'front' | 'back';

export type FlashcardSettings = {
  isSoundEnabled: boolean;
  firstSide: CardSide;
};

const STORAGE_KEY = 'vocarow:flashcard-settings';
const CHANGE_EVENT = 'vocarow:flashcard-settings-change';

const DEFAULT_SETTINGS: FlashcardSettings = { isSoundEnabled: true, firstSide: 'front' };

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

    return {
      isSoundEnabled:
        typeof value.isSoundEnabled === 'boolean'
          ? value.isSoundEnabled
          : DEFAULT_SETTINGS.isSoundEnabled,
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

  // Start listening for the first tap early, so the flashcards can read aloud on iOS
  useEffect(() => {
    if (settings.isSoundEnabled) prepareSpeech();
  }, [settings.isSoundEnabled]);

  const updateSettings = useCallback((patch: Partial<FlashcardSettings>) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...getSnapshot(), ...patch }));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return {
    ...settings,
    // Sound cannot play where the browser has no speech synthesis
    isSoundEnabled: settings.isSoundEnabled && isSpeechSupported,
    isSpeechSupported,
    updateSettings,
  };
};
