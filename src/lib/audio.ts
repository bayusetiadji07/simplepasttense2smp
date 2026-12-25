let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

export function playFeedbackSound(kind: 'correct' | 'wrong' | 'unlock' | 'click', enabled: boolean): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const playTone = (freq: number, start: number, duration: number, type: OscillatorType, gainPeak: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  };

  if (kind === 'correct') {
    playTone(523.25, now, 0.14, 'triangle', 0.08);
    playTone(659.25, now + 0.09, 0.2, 'triangle', 0.08);
  } else if (kind === 'wrong') {
    playTone(260, now, 0.14, 'sine', 0.06);
    playTone(215, now + 0.1, 0.18, 'sine', 0.06);
  } else if (kind === 'unlock') {
    playTone(523.25, now, 0.12, 'triangle', 0.08);
    playTone(659.25, now + 0.09, 0.12, 'triangle', 0.08);
    playTone(783.99, now + 0.18, 0.28, 'triangle', 0.09);
  } else {
    playTone(440, now, 0.05, 'sine', 0.03);
  }
}

export function speakEnglish(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Graceful fallback if speech synthesis is unavailable
  }
}
