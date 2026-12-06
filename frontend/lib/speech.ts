// Kana or CJK ideographs are read with a Japanese voice, anything else with an English one
const JAPANESE_PATTERN = /[぀-ヿ㐀-鿿ｦ-ﾟ]/;

// iOS drops an utterance queued right after cancel(), so the next one waits this long
const RESTART_DELAY_MS = 100;

const UNLOCK_EVENTS = ['pointerdown', 'touchend', 'keydown'] as const;

export const isSpeechSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

let isUnlocked = false;
let isUnlockListening = false;
let pendingTimer: ReturnType<typeof setTimeout> | undefined;
let lastCancelAt = 0;
// Safari can garbage collect an utterance while it is still being read, cutting it off
let currentUtterance: SpeechSynthesisUtterance | undefined;

const unlock = () => {
  if (isUnlocked) return;

  isUnlocked = true;
  isUnlockListening = false;
  UNLOCK_EVENTS.forEach((type) => document.removeEventListener(type, unlock, true));

  // iOS only lets speech play once speak() has been called inside a user gesture
  const utterance = new SpeechSynthesisUtterance('');
  utterance.volume = 0;
  window.speechSynthesis.speak(utterance);
};

/**
 * Unlocks speech on the next tap or key press, as iOS blocks speech that no gesture started
 */
export const prepareSpeech = () => {
  if (!isSpeechSupported() || isUnlocked || isUnlockListening) return;

  isUnlockListening = true;
  UNLOCK_EVENTS.forEach((type) => document.addEventListener(type, unlock, true));
};

const cancel = () => {
  clearTimeout(pendingTimer);
  pendingTimer = undefined;

  const synthesis = window.speechSynthesis;
  if (synthesis.speaking || synthesis.pending) lastCancelAt = Date.now();
  synthesis.cancel();
};

export const speak = (text: string) => {
  if (!isSpeechSupported()) return;

  cancel();

  const trimmed = text.trim();
  if (!trimmed) return;

  const utterance = new SpeechSynthesisUtterance(trimmed);
  utterance.lang = JAPANESE_PATTERN.test(trimmed) ? 'ja-JP' : 'en-US';
  utterance.onend = () => {
    if (currentUtterance === utterance) currentUtterance = undefined;
  };

  const start = () => {
    pendingTimer = undefined;
    currentUtterance = utterance;
    // iOS can leave the synthesis paused after the page was in the background
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(utterance);
  };

  const wait = lastCancelAt + RESTART_DELAY_MS - Date.now();

  if (wait > 0) {
    pendingTimer = setTimeout(start, wait);
  } else {
    start();
  }
};

export const stopSpeaking = () => {
  if (!isSpeechSupported()) return;

  cancel();
  currentUtterance = undefined;
};
