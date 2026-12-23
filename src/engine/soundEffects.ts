// Synthesized Web Audio API courtroom sound effects (100% offline, zero external files)

class CourtroomAudioEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;
  private masterVolume: number = 0.85;
  private musicEnabled: boolean = true;
  private characterSpeaking: boolean = false;
  private musicGain: GainNode | null = null;
  private musicTimer: number | null = null;
  private musicStep: number = 0;
  private musicNodes: Set<OscillatorNode> = new Set();

  private getContext(): AudioContext | null {
    if (this.muted || this.masterVolume <= 0.001 || typeof window === 'undefined') {
      return null;
    }
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    this.updateMusicDuck();
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMasterVolume(volume: number) {
    this.masterVolume = Math.max(0, Math.min(1, volume));
    this.updateMusicDuck();
  }

  public getMasterVolume(): number {
    return this.masterVolume;
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    this.updateMusicDuck();
  }

  public setCharacterSpeaking(speaking: boolean) {
    this.characterSpeaking = speaking;
    this.updateMusicDuck();
  }

  private updateMusicDuck() {
    if (!this.musicGain || !this.ctx) return;
    const target =
      !this.musicEnabled || this.muted
        ? 0.0001
        : this.characterSpeaking
        ? 0.016
        : 0.05;
    this.musicGain.gain.setTargetAtTime(
      target * this.masterVolume,
      this.ctx.currentTime,
      0.12
    );
  }

  public startMusic() {
    if (!this.musicEnabled || this.muted) return;
    if (this.musicTimer !== null && this.musicGain) {
      this.updateMusicDuck();
      return;
    }

    const ctx = this.getContext();
    if (!ctx) return;

    const startNodes = () => {
      if (
        this.muted ||
        !this.musicEnabled ||
        (this.musicTimer !== null && this.musicGain)
      ) {
        return;
      }

      const now = ctx.currentTime;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.connect(ctx.destination);
      this.musicGain = gain;

      const melody =
        [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66];
      const bass =
        [130.81, 130.81, 196.0, 196.0, 174.61, 196.0, 130.81, 196.0];

      const tick = () => {
        if (
          this.musicTimer === null ||
          this.muted ||
          !this.musicEnabled ||
          !this.ctx ||
          !this.musicGain
        ) {
          return;
        }

        const tickNow = this.ctx.currentTime;
        const idx = this.musicStep % melody.length;
        this.musicStep += 1;

        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(melody[idx], tickNow);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(900, tickNow);
        noteGain.gain.setValueAtTime(0.0001, tickNow);
        noteGain.gain.linearRampToValueAtTime(0.16, tickNow + 0.04);
        noteGain.gain.exponentialRampToValueAtTime(
          0.001,
          tickNow + 0.65
        );
        osc.connect(filter);
        filter.connect(noteGain);
        noteGain.connect(this.musicGain);
        osc.start(tickNow);
        osc.stop(tickNow + 0.7);
        this.musicNodes.add(osc);
        osc.onended = () => {
          osc.disconnect();
          filter.disconnect();
          noteGain.disconnect();
          this.musicNodes.delete(osc);
        };

        if (idx % 2 === 0) {
          const bassOsc = this.ctx.createOscillator();
          const bassGain = this.ctx.createGain();
          bassOsc.type = 'sine';
          bassOsc.frequency.setValueAtTime(bass[idx], tickNow);
          bassGain.gain.setValueAtTime(0.0001, tickNow);
          bassGain.gain.linearRampToValueAtTime(0.11, tickNow + 0.12);
          bassGain.gain.exponentialRampToValueAtTime(
            0.001,
            tickNow + 1.35
          );
          bassOsc.connect(bassGain);
          bassGain.connect(this.musicGain);
          bassOsc.start(tickNow);
          bassOsc.stop(tickNow + 1.4);
          this.musicNodes.add(bassOsc);
          bassOsc.onended = () => {
            bassOsc.disconnect();
            bassGain.disconnect();
            this.musicNodes.delete(bassOsc);
          };
        }
      };

      tick();
      this.musicTimer = window.setInterval(tick, 760);
      this.updateMusicDuck();
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(startNodes).catch(() => {});
    } else {
      startNodes();
    }
  }

  public stopMusic() {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (this.ctx) {
      this.musicGain?.gain.setTargetAtTime(
        0.0001,
        this.ctx.currentTime,
        0.08
      );
    }
    for (const node of Array.from(this.musicNodes)) {
      try {
        node.stop();
        node.disconnect();
      } catch {
        // Node may already be stopped
      }
    }
    this.musicNodes.clear();
    try {
      this.musicGain?.disconnect();
    } catch {
      // Gain may already be disconnected
    }
    this.musicGain = null;
  }

  public playClick() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.05);

    gain.gain.setValueAtTime(0.08 * this.masterVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  public playGavelSlam() {
    const ctx = this.getContext();
    if (!ctx) return;

    const strike = (offset: number, volume: number) => {
      const now = ctx.currentTime + offset;
      // Low wood body thump
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(175, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);

      gain.gain.setValueAtTime(volume * this.masterVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.19);

      // Crisp wood clack transient
      const clack = ctx.createOscillator();
      const clackGain = ctx.createGain();
      clack.type = 'square';
      clack.frequency.setValueAtTime(720, now);
      clack.frequency.exponentialRampToValueAtTime(190, now + 0.035);

      clackGain.gain.setValueAtTime(volume * 0.35 * this.masterVolume, now);
      clackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      clack.connect(clackGain);
      clackGain.connect(ctx.destination);
      clack.start(now);
      clack.stop(now + 0.045);
    };

    // Double gavel slam ("Order! Order!")
    strike(0, 0.34);
    strike(0.18, 0.42);
  }

  public playCourtBell() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const partials = [523.25, 1046.5, 1567.98, 2217.46];
    partials.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      const amp = (0.16 / (idx + 1)) * this.masterVolume;
      gain.gain.setValueAtTime(Math.max(0.001, amp), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.35 - idx * 0.15);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.4);
    });
  }

  public playDrumRoll() {
    const ctx = this.getContext();
    if (!ctx) return;

    const beats = 10;
    for (let i = 0; i < beats; i++) {
      const now = ctx.currentTime + i * 0.075;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(115 + (i % 2) * 28, now);
      osc.frequency.exponentialRampToValueAtTime(62, now + 0.055);

      const vol = Math.max(0.001, (0.1 + (i / beats) * 0.16) * this.masterVolume);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    }
  }

  public playShockChord() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Dramatic diminished sting
    const freqs = [220, 261.63, 311.13, 415.3];
    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200, now);
      filter.frequency.exponentialRampToValueAtTime(350, now + 0.5);

      gain.gain.setValueAtTime(Math.max(0.001, 0.055 * this.masterVolume), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.56);
    });
  }

  public playInkStamp() {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.16);

    gain.gain.setValueAtTime(Math.max(0.001, 0.45 * this.masterVolume), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  public playVictoryFanfare() {
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((freq, i) => {
      const now = ctx.currentTime + i * 0.11;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(Math.max(0.001, 0.14 * this.masterVolume), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
    });
  }
}

export const soundFX = new CourtroomAudioEngine();
