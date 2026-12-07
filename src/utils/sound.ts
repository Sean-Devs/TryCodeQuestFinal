// Synthesized Web Audio API feedback for tactile 2D RPG learning rewards

class SoundController {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(freq: number, startTime: number, duration: number, type: OscillatorType = 'sine', volume = 0.08) {
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  playRun(enabled: boolean) {
    if (!enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      this.playTone(523.25, now, 0.09, 'triangle', 0.06);
      this.playTone(659.25, now + 0.05, 0.11, 'triangle', 0.05);
    } catch {
      // Ignore audio errors when browser blocks autoplay
    }
  }

  playQuestComplete(enabled: boolean) {
    if (!enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        this.playTone(freq, now + idx * 0.075, 0.22, 'triangle', 0.08);
      });
    } catch {
      // Ignore
    }
  }

  playArmorUpgrade(enabled: boolean) {
    if (!enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [392.0, 493.88, 587.33, 783.99, 987.77];
      notes.forEach((freq, idx) => {
        this.playTone(freq, now + idx * 0.08, 0.3, 'sine', 0.09);
      });
    } catch {
      // Ignore
    }
  }

  playCelebrate(enabled: boolean) {
    if (!enabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      this.playTone(587.33, now, 0.12, 'triangle', 0.06);
      this.playTone(880.0, now + 0.09, 0.2, 'triangle', 0.07);
    } catch {
      // Ignore
    }
  }
}

export const soundFx = new SoundController();
