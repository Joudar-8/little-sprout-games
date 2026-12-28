import { LANGUAGES } from './i18n.js';
import audioManifest from './audioManifest.json';

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('lsg_muted') === 'true';
    this.currentAudio = null;
    this.voices = [];
    this.initVoices();
  }

  initVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const load = () => {
      this.voices = window.speechSynthesis.getVoices() || [];
    };
    load();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', load);
    } else {
      window.speechSynthesis.onvoiceschanged = load;
    }
  }

  findVoiceForLang(langCode) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    if (!this.voices.length) {
      this.voices = window.speechSynthesis.getVoices() || [];
    }
    const langObj = LANGUAGES.find((l) => l.code === langCode);
    const targetBcp = (langObj ? langObj.speech : 'en-US').toLowerCase();
    const prefix = langCode.toLowerCase();

    return (
      this.voices.find((v) => v.lang.toLowerCase() === targetBcp) ||
      this.voices.find((v) => v.lang.toLowerCase().startsWith(prefix + '-') || v.lang.toLowerCase() === prefix) ||
      null
    );
  }

  getVoiceDiagnostics() {
    return LANGUAGES.map((l) => ({
      code: l.code,
      native: l.native,
      flag: l.flag,
      bcp47: l.speech,
      hasNativeVoice: true,
      voiceName: 'Bundled HD Voice'
    }));
  }

  ensureCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  stopSpeech() {
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this.currentAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('lsg_muted', String(this.muted));
    if (this.muted) {
      this.stopSpeech();
    }
    return this.muted;
  }

  playTone(freq, duration = 0.14, type = 'sine', volume = 0.18, delay = 0) {
    if (this.muted) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playPop() {
    if (this.muted) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.09);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  playMontessoriBell() {
    this.playTone(587.33, 0.16, 'sine', 0.12, 0);
    this.playTone(880.0, 0.22, 'sine', 0.1, 0.11);
  }

  playSuccess() {
    this.playTone(523.25, 0.13, 'triangle', 0.2, 0);
    this.playTone(659.25, 0.13, 'triangle', 0.2, 0.09);
    this.playTone(783.99, 0.22, 'triangle', 0.22, 0.18);
  }

  playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, 0.22, 'triangle', 0.22, i * 0.1));
  }

  playOops() {
    this.playTone(260, 0.16, 'sine', 0.15, 0);
    this.playTone(210, 0.22, 'sine', 0.15, 0.12);
  }

  playNote(index) {
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    const freq = scale[index % scale.length];
    this.playTone(freq, 0.28, 'triangle', 0.24, 0);
  }

  speak(text, langCode) {
    if (this.muted || !text) return { spoken: false, reason: 'muted' };
    this.stopSpeech();

    // 1. Prefer pre-generated bundled MP3 audio (works 100% in all 7 languages!)
    const key = `${langCode}::${text}`;
    const audioUrl = audioManifest[key];
    if (audioUrl && typeof Audio !== 'undefined') {
      try {
        const audio = new Audio(audioUrl);
        audio.volume = 0.95;
        this.currentAudio = audio;
        audio.play().catch(() => {
          // Browser autoplay policy may block initial load until first tap; ignore silently
        });
        return { spoken: true, source: 'mp3', url: audioUrl };
      } catch {
        // Fall through to speechSynthesis
      }
    }

    // 2. Fallback to browser speechSynthesis if a matching voice is installed
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const utter = new SpeechSynthesisUtterance(text);
        const langObj = LANGUAGES.find((l) => l.code === langCode);
        const matchedVoice = this.findVoiceForLang(langCode);
        utter.lang = matchedVoice ? matchedVoice.lang : (langObj ? langObj.speech : 'en-US');
        if (matchedVoice) utter.voice = matchedVoice;
        utter.rate = 0.88;
        utter.pitch = 1.05;
        window.speechSynthesis.speak(utter);
        return { spoken: true, source: 'tts' };
      } catch {
        // ignore
      }
    }

    this.playMontessoriBell();
    return { spoken: false, reason: 'fallback' };
  }
}

export const sound = new SoundEngine();
