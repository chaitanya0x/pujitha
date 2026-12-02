// Soft synthesized Web Audio music box lullaby (zero external audio dependencies)

interface NoteStep {
  freq: number;
  durationSec: number;
}

// Gentle romantic music box melody in F major (warm & dreamy birthday waltz)
const MELODY_SEQUENCE: NoteStep[] = [
  { freq: 523.25, durationSec: 0.45 }, // C5
  { freq: 523.25, durationSec: 0.35 }, // C5
  { freq: 587.33, durationSec: 0.65 }, // D5
  { freq: 523.25, durationSec: 0.65 }, // C5
  { freq: 698.46, durationSec: 0.65 }, // F5
  { freq: 659.25, durationSec: 1.1 }, // E5

  { freq: 523.25, durationSec: 0.45 }, // C5
  { freq: 523.25, durationSec: 0.35 }, // C5
  { freq: 587.33, durationSec: 0.65 }, // D5
  { freq: 523.25, durationSec: 0.65 }, // C5
  { freq: 783.99, durationSec: 0.65 }, // G5
  { freq: 698.46, durationSec: 1.1 }, // F5

  { freq: 523.25, durationSec: 0.45 }, // C5
  { freq: 523.25, durationSec: 0.35 }, // C5
  { freq: 1046.5, durationSec: 0.65 }, // C6
  { freq: 880.0, durationSec: 0.65 }, // A5
  { freq: 698.46, durationSec: 0.55 }, // F5
  { freq: 659.25, durationSec: 0.55 }, // E5
  { freq: 587.33, durationSec: 0.95 }, // D5

  { freq: 932.33, durationSec: 0.45 }, // Bb5
  { freq: 932.33, durationSec: 0.35 }, // Bb5
  { freq: 880.0, durationSec: 0.65 }, // A5
  { freq: 698.46, durationSec: 0.65 }, // F5
  { freq: 783.99, durationSec: 0.65 }, // G5
  { freq: 698.46, durationSec: 1.35 }, // F5
];

class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private stepIndex = 0;
  private timerId: number | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playChime(freq: number, durationSec: number) {
    const ctx = this.ctx;
    if (!ctx || !this.isPlaying) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.065, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(durationSec + 0.45, 0.75));

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.015, now + 0.015);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec + 0.5);
    overtone.stop(now + 0.4);
  }

  private scheduleNext = () => {
    if (!this.isPlaying) return;
    const step = MELODY_SEQUENCE[this.stepIndex];
    this.playChime(step.freq, step.durationSec);
    this.stepIndex = (this.stepIndex + 1) % MELODY_SEQUENCE.length;
    this.timerId = window.setTimeout(this.scheduleNext, step.durationSec * 1000);
  };

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.scheduleNext();
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public playSparkle(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [698.46, 880.0, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.04, now + idx * 0.06 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.38);
    });
  }
}

export const musicBox = new MusicBoxPlayer();
