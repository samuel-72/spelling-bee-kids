// Web Audio sound effects (inspired by chess4kids/utils/soundEffects.ts)
// + Web Speech API pronunciation helpers with clear, unhurried letter enunciation

let sharedCtx: AudioContext | null = null;
// Keep a strong reference so Chromium doesn't GC an utterance before `onend` fires
let currentUtterance: SpeechSynthesisUtterance | null = null;
let fallbackEndTimer: number | null = null;

function clearSpeechFallback() {
  if (fallbackEndTimer !== null) {
    window.clearTimeout(fallbackEndTimer);
    fallbackEndTimer = null;
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.14,
  delaySec = 0,
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const start = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export const SoundFX = {
  pop(enabled: boolean) {
    if (!enabled) return;
    playTone(540, 0.08, 'triangle', 0.12);
    playTone(720, 0.05, 'sine', 0.08, 0.03);
  },
  letter(enabled: boolean, index = 0) {
    if (!enabled) return;
    // Soft gentle chime kept quieter so the spoken letter is always easy to hear
    const scale = [392, 440, 493.88, 523.25, 587.33, 659.25, 783.99, 880];
    const freq = scale[index % scale.length];
    playTone(freq, 0.12, 'sine', 0.06);
  },
  correct(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 0.12, 'sine', 0.15, 0);
    playTone(659.25, 0.16, 'sine', 0.15, 0.08);
  },
  wrong(enabled: boolean) {
    if (!enabled) return;
    playTone(230, 0.14, 'triangle', 0.12, 0);
    playTone(190, 0.18, 'triangle', 0.1, 0.1);
  },
  celebrate(enabled: boolean) {
    if (!enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const delays = [0, 0.09, 0.18, 0.27, 0.42, 0.52];
    const durs = [0.16, 0.16, 0.16, 0.28, 0.12, 0.4];
    notes.forEach((n, i) => playTone(n, durs[i], 'sine', 0.16, delays[i]));
  },
};

function pickPreferredVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const preferredNames = ['Samantha', 'Google US English', 'Ava', 'Karen', 'Moira', 'Daniel', 'Alex'];
  for (const name of preferredNames) {
    const found = voices.find((v) => v.name.includes(name) && v.lang.startsWith('en'));
    if (found) return found;
  }
  return voices.find((v) => v.lang === 'en-US') || voices.find((v) => v.lang.startsWith('en')) || null;
}

// Spoken phonetic names so TTS enunciates every letter clearly and NEVER says "capital"
const LETTER_PRONUNCIATIONS: Record<string, string> = {
  a: 'ay',
  b: 'bee',
  c: 'see',
  d: 'dee',
  e: 'ee',
  f: 'eff',
  g: 'jee',
  h: 'aitch',
  i: 'eye',
  j: 'jay',
  k: 'kay',
  l: 'ell',
  m: 'em',
  n: 'en',
  o: 'oh',
  p: 'pee',
  q: 'cue',
  r: 'are',
  s: 'ess',
  t: 'tee',
  u: 'you',
  v: 'vee',
  w: 'double you',
  x: 'ex',
  y: 'why',
  z: 'zee',
};

export function stopSpeaking() {
  clearSpeechFallback();
  currentUtterance = null;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  options: { rate?: number; pitch?: number; onEnd?: () => void; cancel?: boolean; maxWaitMs?: number } = {},
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options.onEnd?.();
    return;
  }
  const { rate = 0.85, pitch = 1.02, onEnd, cancel = true, maxWaitMs = 4500 } = options;
  if (cancel) {
    stopSpeaking();
  }
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    clearSpeechFallback();
    if (currentUtterance === utter) {
      currentUtterance = null;
    }
    onEnd?.();
  };

  const utter = new SpeechSynthesisUtterance(text);
  currentUtterance = utter;
  const voice = pickPreferredVoice();
  if (voice) utter.voice = voice;
  utter.lang = 'en-US';
  utter.rate = rate;
  utter.pitch = pitch;
  utter.onend = finish;
  utter.onerror = finish;

  if (onEnd) {
    fallbackEndTimer = window.setTimeout(finish, maxWaitMs);
  }
  window.speechSynthesis.speak(utter);
}

/** Speak a single letter clearly with zero "capital" prefix. */
export function speakLetter(letter: string, rate = 0.72, onEnd?: () => void) {
  const key = letter.toLowerCase();
  const spoken = LETTER_PRONUNCIATIONS[key] ?? key;
  // Trailing period encourages voices to give each letter a crisp, finished stop
  speakText(`${spoken}.`, {
    rate,
    pitch: 1.04,
    onEnd,
    cancel: true,
    maxWaitMs: 2600,
  });
}
