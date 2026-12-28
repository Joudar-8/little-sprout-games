import { LANGUAGES, getLangMeta, normalizeLang } from './i18n.js';
import audioManifest from './audioManifest.json';

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('lsg_muted') === 'true';
    this.currentAudio = null;
    this.voices = [];
    this._speakTimer = null;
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
    const langObj = getLangMeta(langCode);
    const targetBcp = langObj.speech.toLowerCase();
    const prefix = targetBcp.split('-')[0];
    const normalize = (tag) => (tag || '').toLowerCase().replace(/_/g, '-');
    const isFemale = (v) => /female|woman|zira|hazel|samantha|victoria|amelie|amélie|anna|katja|zuzana|iveta|laura|sara|salma|laila|hoda|mariska|szilvia/i.test(v.name || '');

    const exactMatches = this.voices.filter((v) => normalize(v.lang) === targetBcp);
    if (exactMatches.length) {
      return exactMatches.find(isFemale) || exactMatches[0];
    }

    // For en-GB vs en-US, do NOT cross-match another English variant
    if (langObj.code === 'en-GB' || langObj.code === 'en-US') {
      return null;
    }

    const prefixMatches = this.voices.filter((v) => {
      const vl = normalize(v.lang);
      return vl.startsWith(prefix + '-') || vl === prefix;
    });
    if (prefixMatches.length) {
      return prefixMatches.find(isFemale) || prefixMatches[0];
    }
    return null;
  }

  hasManifestAudio(langCode) {
    const meta = getLangMeta(langCode);
    if (!meta.legacyAudio) return false;
    const prefix = `${meta.legacyAudio}::`;
    return Object.keys(audioManifest || {}).some((k) => k.startsWith(prefix));
  }

  getVoiceDiagnostics() {
    return LANGUAGES.map((l) => {
      const voice = this.findVoiceForLang(l.code);
      const hasMp3 = this.hasManifestAudio(l.code);
      return {
        code: l.code,
        native: l.native,
        flag: l.flag,
        bcp47: l.speech,
        hasNativeVoice: Boolean(voice || hasMp3),
        voiceName: hasMp3 ? 'Bundled Neural Audio' : voice ? voice.name : 'Device TTS / Bell Cue'
      };
    });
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
    if (this._speakTimer) {
      clearTimeout(this._speakTimer);
      this._speakTimer = null;
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.onended = null;
        this.currentAudio.onerror = null;
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this.currentAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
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

  speakWithTTS(text, langCode) {
    if (this.muted || !text) return false;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.playMontessoriBell();
      return false;
    }

    const speakNow = () => {
      try {
        const utter = new SpeechSynthesisUtterance(text);
        const langObj = getLangMeta(langCode);
        const matchedVoice = this.findVoiceForLang(langObj.code);
        utter.lang = matchedVoice ? matchedVoice.lang : langObj.speech;
        if (matchedVoice) utter.voice = matchedVoice;
        utter.rate = 0.88;
        utter.pitch = 1.05;
        utter.onerror = () => this.playMontessoriBell();
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        window.speechSynthesis.speak(utter);
      } catch {
        this.playMontessoriBell();
      }
    };

    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
      this._speakTimer = setTimeout(speakNow, 35);
    } else {
      speakNow();
    }
    return true;
  }

  speak(text, langCode) {
    if (this.muted || !text) return { spoken: false, reason: 'muted' };
    this.stopSpeech();

    const meta = getLangMeta(normalizeLang(langCode));
    const cleanText = String(text).trim();
    const manifestPrefix = meta.legacyAudio;
    const rawUrl = manifestPrefix
      ? (audioManifest?.[`${meta.code}::${text}`] ||
         audioManifest?.[`${meta.code}::${cleanText}`] ||
         audioManifest?.[`${manifestPrefix}::${text}`] ||
         audioManifest?.[`${manifestPrefix}::${cleanText}`])
      : null;
    const base = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/';
    const audioUrl = rawUrl ? `${base}${rawUrl.replace(/^\//, '')}` : null;

    if (audioUrl && typeof Audio !== 'undefined') {
      try {
        const audio = new Audio(audioUrl);
        audio.volume = 0.95;
        this.currentAudio = audio;

        let fellBack = false;
        const fallbackToTTS = () => {
          if (fellBack || this.muted) return;
          fellBack = true;
          this.currentAudio = null;
          this.speakWithTTS(cleanText, meta.code);
        };

        audio.onerror = fallbackToTTS;
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(fallbackToTTS);
        }
        return { spoken: true, source: 'mp3', url: audioUrl };
      } catch {
        // Fall through to speechSynthesis
      }
    }

    const ok = this.speakWithTTS(cleanText, meta.code);
    return { spoken: ok, source: ok ? 'tts' : 'fallback' };
  }
}

export const sound = new SoundEngine();
