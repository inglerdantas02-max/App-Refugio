// Audio Engine - Generative Soundscapes
// Uses Web Audio API to create organic sounds without external assets

class AudioService {
  private context: AudioContext | null = null;
  private ambientGain: GainNode | null = null;
  private isMuted: boolean = true;
  private ambientOscillators: OscillatorNode[] = [];

  constructor() {
    this.isMuted = localStorage.getItem('refugio_sound') === 'off';
  }

  private initContext() {
    if (!this.context) {
      this.context = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.context.state === 'suspended') {
      this.context.resume();
    }
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    localStorage.setItem('refugio_sound', this.isMuted ? 'off' : 'on');
    
    if (this.isMuted) {
      this.stopAmbient();
    }
    return this.isMuted;
  }

  public getMuteState() {
    return this.isMuted;
  }

  public startAmbient() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.context) return;

    this.stopAmbient();

    const masterGain = this.context.createGain();
    masterGain.gain.value = 0.05;
    masterGain.connect(this.context.destination);
    this.ambientGain = masterGain;

    const osc1 = this.context.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.value = 55;
    osc1.connect(masterGain);
    osc1.start();
    this.ambientOscillators.push(osc1);

    const osc2 = this.context.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = 57;
    const osc2Gain = this.context.createGain();
    osc2Gain.gain.value = 0.5;
    osc2.connect(osc2Gain);
    osc2Gain.connect(masterGain);
    osc2.start();
    this.ambientOscillators.push(osc2);

    masterGain.gain.setValueAtTime(0, this.context.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.08, this.context.currentTime + 5);
  }

  public stopAmbient() {
    if (this.ambientGain && this.context) {
      this.ambientGain.gain.linearRampToValueAtTime(0, this.context.currentTime + 2);
      setTimeout(() => {
        this.ambientOscillators.forEach(osc => osc.stop());
        this.ambientOscillators = [];
        this.ambientGain = null;
      }, 2000);
    }
  }

  public playClick(type: 'soft' | 'success' | 'peace' = 'soft') {
    if (this.isMuted) return;
    this.initContext();
    if (!this.context) return;

    if (type === 'peace') {
      this.playPeacefulMoment();
      return;
    }

    if (type === 'success') {
      this.playSuccessFlourish();
      return;
    }

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    osc.connect(gain);
    gain.connect(this.context.destination);
    const now = this.context.currentTime;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  private playPeacefulMoment() {
    if (!this.context) return;
    const now = this.context.currentTime;

    // 1. Deep sub-bass pad
    const sub = this.context.createOscillator();
    const subGain = this.context.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(73.42, now); // D2
    subGain.gain.setValueAtTime(0, now);
    subGain.gain.linearRampToValueAtTime(0.15, now + 0.8);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 3.5);
    sub.connect(subGain);
    subGain.connect(this.context.destination);
    sub.start(now);
    sub.stop(now + 3.6);

    // 2. High filtered noise (Breath)
    const bufferSize = this.context.sampleRate * 2;
    const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    
    const noise = this.context.createBufferSource();
    noise.buffer = buffer;
    const filter = this.context.createBiquadFilter();
    const noiseGain = this.context.createGain();
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, now);
    filter.frequency.exponentialRampToValueAtTime(1200, now + 1.2);
    
    noiseGain.gain.setValueAtTime(0, now);
    noiseGain.gain.linearRampToValueAtTime(0.03, now + 0.5);
    noiseGain.gain.linearRampToValueAtTime(0, now + 2.5);
    
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.context.destination);
    noise.start(now);

    // 3. Distant soft bell (Sinusoid mix)
    [440, 554.37, 659.25].forEach((f, i) => {
      const bell = this.context!.createOscillator();
      const bGain = this.context!.createGain();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(f, now + 0.2 + (i * 0.1));
      bGain.gain.setValueAtTime(0, now + 0.2);
      bGain.gain.linearRampToValueAtTime(0.05, now + 0.4 + (i * 0.1));
      bGain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);
      bell.connect(bGain);
      bGain.connect(this.context!.destination);
      bell.start(now + 0.2);
      bell.stop(now + 2.6);
    });
  }

  private playSuccessFlourish() {
    if (!this.context) return;
    const now = this.context.currentTime;
    const freqs = [261.63, 329.63, 392.00, 493.88, 523.25];
    freqs.forEach((f, i) => {
      const osc = this.context!.createOscillator();
      const gain = this.context!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + (i * 0.08));
      gain.gain.setValueAtTime(0, now + (i * 0.08));
      gain.gain.linearRampToValueAtTime(0.1, now + (i * 0.08) + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (i * 0.08) + 2);
      osc.connect(gain);
      gain.connect(this.context!.destination);
      osc.start(now + (i * 0.08));
      osc.stop(now + (i * 0.08) + 2.1);
    });
  }

  public vibrate(type: 'light' | 'medium' | 'success' | 'soft-impact') {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      switch (type) {
        case 'light': navigator.vibrate(5); break;
        case 'medium': navigator.vibrate(10); break;
        case 'success': navigator.vibrate([15, 50, 20]); break;
        case 'soft-impact': navigator.vibrate(20); break;
      }
    }
  }
}

export const audioManager = new AudioService();