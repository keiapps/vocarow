// Kana or CJK ideographs are read with a Japanese voice, anything else with an English one
const JAPANESE_PATTERN = /[\u3040-\u30ff\u3400-\u9fff\uff66-\uff9f]/;

export const isSpeechSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

export const speak = (text: string) => {
  if (!isSpeechSupported()) return;

  window.speechSynthesis.cancel();

  const trimmed = text.trim();
  if (!trimmed) return;

  const utterance = new SpeechSynthesisUtterance(trimmed);
  utterance.lang = JAPANESE_PATTERN.test(trimmed) ? 'ja-JP' : 'en-US';
  window.speechSynthesis.speak(utterance);
};

export const stopSpeaking = () => {
  if (isSpeechSupported()) window.speechSynthesis.cancel();
};
