// Self-contained romantic Web Audio API music & SFX engine
// Generates a warm felt-piano + dreamy harp + ambient pad instrumental progression,
// and seamlessly supports an optional user-uploaded MP3/audio track.

class RomanticMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.isPlaying = false;
    this.volume = 0.55;
    this.stepIndex = 0;
    this.schedulerId = null;
    this.customAudio = null;
    this.customUrl = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.72;
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.85;
      this.sfxGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.06);
    }
    if (this.customAudio) {
      this.customAudio.volume = this.volume;
    }
  }

  setCustomTrack(dataUrl) {
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio = null;
    }
    this.customUrl = dataUrl || null;
    if (this.customUrl) {
      this.customAudio = new Audio(this.customUrl);
      this.customAudio.loop = true;
      this.customAudio.volume = this.volume;
      if (this.isPlaying) {
        this.stopSynth();
        this.customAudio.play().catch(() => {});
      }
    } else if (this.isPlaying) {
      this.startSynth();
    }
  }

  start() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.ensureContext();

    if (this.customAudio) {
      this.customAudio.volume = this.volume;
      this.customAudio.play().catch(() => {});
      return;
    }
    this.startSynth();
  }

  stop() {
    this.isPlaying = false;
    this.stopSynth();
    if (this.customAudio) {
      this.customAudio.pause();
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }

  stopSynth() {
    if (this.schedulerId) {
      clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
  }

  // Soft warm felt-piano + gentle pad note
  playWarmNote(freq, duration, delay = 0, gainPeak = 0.14, type = 'triangle') {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime + delay;

    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    // Subtle warm shimmer overtone
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.15, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + duration);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.06);
    env.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(this.musicGain);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  startSynth() {
    this.stopSynth();
    // Romantic 8-bar ballad in F major / D minor (frequencies in Hz)
    // Each bar = 2.4s (waltz-like tender feel)
    const progression = [
      {
        bass: 174.61, // F3
        arp: [261.63, 329.63, 440.0, 523.25], // C4 E4 A4 C5
        melody: [659.25, 587.33, 523.25], // E5 D5 C5
      },
      {
        bass: 196.0, // G3
        arp: [293.66, 392.0, 493.88, 587.33], // D4 G4 B4 D5
        melody: [659.25, 783.99, 659.25], // E5 G5 E5
      },
      {
        bass: 164.81, // E3
        arp: [246.94, 329.63, 392.0, 493.88], // B3 E4 G4 B4
        melody: [587.33, 523.25, 493.88], // D5 C5 B4
      },
      {
        bass: 220.0, // A3
        arp: [261.63, 329.63, 440.0, 523.25], // C4 E4 A4 C5
        melody: [523.25, 659.25, 587.33], // C5 E5 D5
      },
      {
        bass: 146.83, // D3
        arp: [261.63, 329.63, 349.23, 440.0], // C4 E4 F4 A4
        melody: [587.33, 659.25, 698.46], // D5 E5 F5
      },
      {
        bass: 196.0, // G3
        arp: [246.94, 293.66, 392.0, 493.88], // B3 D4 G4 B4
        melody: [659.25, 587.33, 523.25], // E5 D5 C5
      },
      {
        bass: 130.81, // C3
        arp: [261.63, 329.63, 392.0, 493.88], // C4 E4 G4 B4
        melody: [523.25, 587.33, 659.25], // C5 D5 E5
      },
      {
        bass: 130.81, // C3
        arp: [261.63, 329.63, 392.0, 523.25], // C4 E4 G4 C5
        melody: [783.99, 659.25, 523.25], // G5 E5 C5
      },
    ];

    const triggerBar = () => {
      if (!this.isPlaying) return;
      const bar = progression[this.stepIndex % progression.length];
      this.stepIndex += 1;

      // Warm bass pad
      this.playWarmNote(bar.bass, 2.5, 0, 0.13, 'sine');
      this.playWarmNote(bar.bass * 1.5, 2.3, 0.04, 0.06, 'sine');

      // Gentle harp / felt-piano arpeggio
      bar.arp.forEach((note, idx) => {
        this.playWarmNote(note, 1.5, idx * 0.42, 0.085, 'triangle');
      });

      // Tender top melody
      bar.melody.forEach((note, idx) => {
        this.playWarmNote(note, 1.35, 0.25 + idx * 0.72, 0.065, 'sine');
      });
    };

    triggerBar();
    this.schedulerId = setInterval(triggerBar, 2400);
  }

  // Balloon pop + fairy sparkle chime
  playPopSound() {
    try {
      this.ensureContext();
      const now = this.ctx.currentTime;

      // Short bubble pop pitch drop
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.09);

      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.12);

      // Gentle sparkle notes
      [880, 1174.66, 1318.51].forEach((freq, i) => {
        const sOsc = this.ctx.createOscillator();
        const sGain = this.ctx.createGain();
        sOsc.type = 'triangle';
        sOsc.frequency.setValueAtTime(freq, now + 0.04 + i * 0.045);
        sGain.gain.setValueAtTime(0.001, now + 0.04 + i * 0.045);
        sGain.gain.linearRampToValueAtTime(0.09, now + 0.055 + i * 0.045);
        sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45 + i * 0.045);
        sOsc.connect(sGain);
        sGain.connect(this.sfxGain);
        sOsc.start(now + 0.04 + i * 0.045);
        sOsc.stop(now + 0.48 + i * 0.045);
      });
    } catch {
      // Ignore audio errors if blocked before interaction
    }
  }

  // Magical transition chime
  playSparkleChime() {
    try {
      this.ensureContext();
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        gain.gain.setValueAtTime(0.001, now + idx * 0.07);
        gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.07 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.65);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.7);
      });
    } catch {
      // Ignore audio errors
    }
  }
}

export const musicEngine = new RomanticMusicEngine();
