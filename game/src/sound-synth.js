// Tiny WebAudio synth: every sound is made here, no audio files.

export class SoundSynth {
  constructor() {
    this.context = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.context) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      this.context = new AudioCtor();
    }
    if (this.context.state === "suspended") this.context.resume();
    return this.context;
  }

  tone(frequency, startOffset, duration, type = "sine", volume = 0.16) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const start = ctx.currentTime + startOffset;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.05);
  }

  found(combo = 1) {
    const base = 660 + Math.min(combo, 8) * 45;
    this.tone(base, 0, 0.16, "triangle", 0.2);
    this.tone(base * 1.5, 0.07, 0.22, "triangle", 0.18);
    this.tone(base * 2, 0.14, 0.28, "sine", 0.12);
  }

  wrong() {
    this.tone(196, 0, 0.2, "square", 0.07);
    this.tone(147, 0.09, 0.26, "square", 0.07);
  }

  hint() {
    this.tone(880, 0, 0.14, "sine", 0.14);
    this.tone(1174, 0.1, 0.2, "sine", 0.12);
  }

  click() {
    this.tone(520, 0, 0.07, "triangle", 0.1);
  }

  clear() {
    [523, 659, 784, 1046, 1318].forEach((note, i) => this.tone(note, i * 0.11, 0.34, "triangle", 0.18));
  }

  timeUp() {
    [392, 330, 262].forEach((note, i) => this.tone(note, i * 0.16, 0.32, "triangle", 0.16));
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }
}
