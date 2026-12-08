// 100% procedural Web Audio API sound engine (zero external audio files / zero 404s)
class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private ambientOscs: OscillatorNode[] = [];
  private isEnabled = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.7;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getEnabled(): boolean {
    return this.isEnabled;
  }

  public toggle(): boolean {
    if (this.isEnabled) {
      this.disable();
    } else {
      this.enable();
    }
    return this.isEnabled;
  }

  public enable(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.isEnabled = true;
    this.startAmbient();
    this.playChime(528, 0.08, 0.35);
  }

  public disable(): void {
    this.isEnabled = false;
    this.stopAmbient();
  }

  private startAmbient(): void {
    if (!this.ctx || !this.masterGain || this.ambientOscs.length > 0) return;

    const now = this.ctx.currentTime;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(280, now);

    const ambGain = this.ctx.createGain();
    ambGain.gain.setValueAtTime(0.0001, now);
    ambGain.gain.exponentialRampToValueAtTime(0.06, now + 1.8);

    filter.connect(ambGain);
    ambGain.connect(this.masterGain);
    this.ambientGain = ambGain;

    // Warm architectural C2 + G2 + D3 harmonic pad
    const freqs = [65.41, 98.0, 146.83];
    freqs.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx - 1) * 4, now);

      const partialGain = this.ctx.createGain();
      partialGain.gain.value = idx === 0 ? 0.5 : 0.22;

      osc.connect(partialGain);
      partialGain.connect(filter);
      osc.start(now);
      this.ambientOscs.push(osc);
    });
  }

  private stopAmbient(): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.ambientGain) {
      try {
        this.ambientGain.gain.cancelScheduledValues(now);
        this.ambientGain.gain.setValueAtTime(Math.max(this.ambientGain.gain.value, 0.0001), now);
        this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      } catch {
        // Ignore envelope errors
      }
    }
    const oscs = [...this.ambientOscs];
    this.ambientOscs = [];
    window.setTimeout(() => {
      oscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore already stopped
        }
      });
    }, 400);
  }

  public playHover(): void {
    if (!this.isEnabled) return;
    this.playChime(660, 0.035, 0.14);
  }

  public playClick(): void {
    if (!this.isEnabled) return;
    this.playChime(440, 0.055, 0.18);
  }

  public playDoorOpen(): void {
    if (!this.isEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    // 1. Deep resonant monolithic door movement (lowpass sweep)
    const subOsc = ctx.createOscillator();
    const subFilter = ctx.createBiquadFilter();
    const subGain = ctx.createGain();

    subOsc.type = 'sawtooth';
    subOsc.frequency.setValueAtTime(72, now);
    subOsc.frequency.exponentialRampToValueAtTime(48, now + 1.1);

    subFilter.type = 'lowpass';
    subFilter.frequency.setValueAtTime(140, now);
    subFilter.frequency.exponentialRampToValueAtTime(420, now + 0.4);
    subFilter.frequency.exponentialRampToValueAtTime(90, now + 1.25);

    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.exponentialRampToValueAtTime(0.16, now + 0.18);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

    subOsc.connect(subFilter);
    subFilter.connect(subGain);
    subGain.connect(this.masterGain);

    subOsc.start(now);
    subOsc.stop(now + 1.4);

    // 2. Warm golden threshold chord reveal
    const chord = [261.63, 329.63, 392.0, 523.25];
    chord.forEach((freq, i) => {
      window.setTimeout(() => {
        if (this.isEnabled) {
          this.playChime(freq, 0.045, 0.9);
        }
      }, 120 + i * 75);
    });
  }

  private playChime(freq: number, volume: number, duration: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public dispose(): void {
    this.stopAmbient();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const soundEngine = new SoundEngine();
