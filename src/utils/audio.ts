let audioCtx: AudioContext | null = null;

let isMuted = true;
if (typeof window !== "undefined") {
  const stored = localStorage.getItem("krish_portfolio_muted");
  if (stored !== null) {
    isMuted = stored === "true";
  }
}

export const initAudio = () => {
  if (!audioCtx && typeof window !== "undefined") {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
};

export const setMuted = (muted: boolean) => {
  isMuted = muted;
  if (typeof window !== "undefined") {
    localStorage.setItem("krish_portfolio_muted", muted ? "true" : "false");
  }
  if (!muted) {
    initAudio();
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }
};

export const getMuted = () => isMuted;

const playTone = (
  type: OscillatorType,
  freqStart: number,
  freqEnd: number,
  duration: number,
  vol: number = 0.05
) => {
  if (isMuted || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freqEnd, audioCtx.currentTime + duration);
    
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    // Ignore audio errors (e.g. context state issues)
  }
};

export const playHoverSound = () => {
  playTone("sine", 600, 1200, 0.1, 0.02);
};

export const playClickSound = () => {
  playTone("square", 150, 50, 0.1, 0.04);
};

export const playSuccessSound = () => {
  if (isMuted || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = "triangle";
    osc.frequency.setValueAtTime(400, audioCtx.currentTime);
    osc.frequency.setValueAtTime(600, audioCtx.currentTime + 0.1);
    osc.frequency.setValueAtTime(800, audioCtx.currentTime + 0.2);
    
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.4);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.4);
  } catch (e) {}
};

export const playErrorSound = () => {
  playTone("sawtooth", 100, 20, 0.2, 0.05);
};

export const playShootSound = () => {
  playTone("sawtooth", 800, 100, 0.15, 0.05);
};
