/**
 * Tiny Web Audio synth: no audio files to download, works offline.
 * The AudioContext is created lazily on the first tap (iOS requires a user gesture).
 */
const MELODY: [number, number][] = [
  [523.25, 0.3], [659.25, 0.3], [783.99, 0.3], [659.25, 0.3],
  [880.0, 0.45], [0, 0.15], [783.99, 0.3], [659.25, 0.3], [523.25, 0.6], [0, 0.3],
  [659.25, 0.3], [783.99, 0.3], [880.0, 0.3], [783.99, 0.3],
  [659.25, 0.45], [0, 0.15], [523.25, 0.3], [659.25, 0.3], [783.99, 0.6], [0, 0.3],
  [880.0, 0.3], [783.99, 0.3], [659.25, 0.3], [523.25, 0.3],
  [659.25, 0.45], [0, 0.15], [523.25, 0.9], [0, 0.3],
];

type Wave = OscillatorType;

class AudioEngine {
  private ctx: AudioContext | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private nextTime = 0;
  private noteIdx = 0;
  private wantMusic = false;
  sfx = true;

  private getCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.pauseLoop();
        else if (this.wantMusic) this.startLoop();
      });
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  private tone(freq: number, start: number, dur: number, type: Wave, gain: number) {
    const ac = this.ctx;
    if (!ac) return;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + dur * 0.9);
    osc.connect(g).connect(ac.destination);
    osc.start(start);
    osc.stop(start + dur);
  }

  private schedule = () => {
    const ac = this.ctx;
    if (!ac) return;
    while (this.nextTime < ac.currentTime + 0.5) {
      const [freq, dur] = MELODY[this.noteIdx % MELODY.length]!;
      if (freq > 0) this.tone(freq, this.nextTime, dur, 'sine', 0.05);
      this.nextTime += dur;
      this.noteIdx++;
    }
    this.timer = setTimeout(this.schedule, 200);
  };

  private startLoop() {
    if (this.timer) return;
    const ac = this.getCtx();
    if (!ac) return;
    this.nextTime = ac.currentTime + 0.05;
    this.schedule();
  }

  private pauseLoop() {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
  }

  /** Call from a tap handler. */
  setMusic(on: boolean) {
    this.wantMusic = on;
    if (on) this.startLoop();
    else this.pauseLoop();
  }

  private sequence(notes: [number, number][], dur: number, type: Wave, gain: number) {
    if (!this.sfx) return;
    const ac = this.getCtx();
    if (!ac) return;
    for (const [freq, delay] of notes) this.tone(freq, ac.currentTime + delay, dur, type, gain);
  }

  tap() {
    this.sequence([[740, 0]], 0.07, 'triangle', 0.06);
  }
  correct() {
    this.sequence([[523.25, 0], [659.25, 0.08], [783.99, 0.16], [1046.5, 0.24]], 0.2, 'triangle', 0.12);
  }
  /** Soft and low, never a harsh buzzer. */
  wrong() {
    this.sequence([[392, 0], [329.63, 0.12]], 0.22, 'sine', 0.1);
  }
  complete() {
    this.sequence([[523.25, 0], [659.25, 0.1], [783.99, 0.2], [659.25, 0.3], [1046.5, 0.4]], 0.28, 'triangle', 0.14);
  }
}

export const audio = new AudioEngine();
