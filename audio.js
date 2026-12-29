// Procedural Web Audio API sound engine for Blackwater Mercs v2
(function () {
  class SoundFX {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.noiseBuf = null;
    }

    unlock() {
      if (this.muted) return;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        this.noiseBuf = this._createNoiseBuffer();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    setMuted(m) {
      this.muted = !!m;
    }

    _createNoiseBuffer() {
      const len = this.ctx.sampleRate * 1.5;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      return buf;
    }

    _ready() {
      if (this.muted) return false;
      if (!this.ctx) this.unlock();
      return !!(this.ctx && this.ctx.state === "running");
    }

    _noise(duration, filterType, freq, q, vol, startOffset = 0) {
      if (!this._ready()) return;
      const t = this.ctx.currentTime + startOffset;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const flt = this.ctx.createBiquadFilter();
      flt.type = filterType;
      flt.frequency.setValueAtTime(freq, t);
      if (q) flt.Q.setValueAtTime(q, t);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      src.connect(flt);
      flt.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(t);
      src.stop(t + duration + 0.02);
    }

    _tone(type, fStart, fEnd, duration, vol, startOffset = 0) {
      if (!this._ready()) return;
      const t = this.ctx.currentTime + startOffset;
      const osc = this.ctx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(fStart, t);
      if (fEnd && fEnd !== fStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, fEnd), t + duration);
      }
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + duration + 0.02);
    }

    m4a1() {
      this._noise(0.11, "bandpass", 1500, 1.1, 0.24);
      this._tone("sawtooth", 210, 55, 0.08, 0.16);
    }

    mp5() {
      this._noise(0.055, "highpass", 2100, 1.5, 0.11);
      this._tone("triangle", 340, 110, 0.05, 0.09);
    }

    shotgun() {
      this._noise(0.24, "lowpass", 1100, 0.7, 0.36);
      this._tone("sine", 145, 32, 0.18, 0.3);
    }

    scar() {
      this._noise(0.15, "bandpass", 1100, 0.9, 0.3);
      this._tone("sawtooth", 165, 42, 0.11, 0.22);
    }

    dmr() {
      this._noise(0.17, "highpass", 1250, 0.8, 0.28);
      this._tone("triangle", 260, 48, 0.13, 0.22);
    }

    pistol() {
      this._noise(0.08, "bandpass", 1800, 1.3, 0.18);
      this._tone("triangle", 280, 90, 0.06, 0.12);
    }

    enemyShot() {
      this._noise(0.13, "bandpass", 1050, 1.0, 0.2);
      this._tone("sawtooth", 170, 48, 0.09, 0.14);
    }

    c4() {
      this._noise(0.75, "lowpass", 620, 0.6, 0.55);
      this._noise(0.32, "bandpass", 1900, 1.2, 0.32, 0.02);
      this._tone("sine", 110, 22, 0.55, 0.48);
    }

    frag() {
      this._noise(0.55, "lowpass", 820, 0.7, 0.48);
      this._noise(0.22, "highpass", 2400, 1.0, 0.25, 0.03);
      this._tone("sine", 130, 28, 0.42, 0.42);
    }

    barrelBoom() {
      this._noise(0.9, "lowpass", 480, 0.5, 0.58);
      this._noise(0.4, "bandpass", 1400, 0.9, 0.3, 0.04);
      this._tone("sine", 95, 18, 0.68, 0.52);
    }

    flashbang() {
      this._noise(0.28, "bandpass", 2800, 0.9, 0.42);
      this._tone("sine", 3600, 3200, 0.48, 0.12, 0.02);
      this._tone("sine", 160, 40, 0.16, 0.25);
    }

    smoke() {
      this._noise(0.85, "bandpass", 1400, 0.5, 0.16);
    }

    shieldPing() {
      this._tone("sine", 2450, 1780, 0.14, 0.16);
      this._tone("triangle", 3800, 2900, 0.09, 0.1, 0.01);
    }

    medkitHeal() {
      this._tone("sine", 520, 740, 0.12, 0.13, 0);
      this._tone("sine", 740, 1040, 0.16, 0.13, 0.1);
    }

    bombBeep() {
      this._tone("square", 1560, 1560, 0.055, 0.07);
    }

    bombDefused() {
      this._tone("sine", 660, 880, 0.1, 0.15, 0);
      this._tone("sine", 880, 1175, 0.12, 0.15, 0.1);
      this._tone("sine", 1175, 1560, 0.2, 0.16, 0.21);
    }

    intelSecured() {
      this._tone("triangle", 720, 1080, 0.11, 0.14, 0);
      this._tone("triangle", 1080, 1440, 0.15, 0.14, 0.1);
    }

    doorKick() {
      this._noise(0.14, "lowpass", 420, 1.0, 0.26);
      this._tone("triangle", 130, 42, 0.12, 0.24);
    }

    hit() {
      this._noise(0.06, "bandpass", 900, 1.2, 0.14);
    }

    down() {
      this._tone("sine", 180, 65, 0.16, 0.14);
    }

    hostageSecured() {
      this._tone("sine", 580, 880, 0.12, 0.14, 0);
      this._tone("sine", 880, 1180, 0.16, 0.14, 0.11);
    }

    uiClick() {
      this._tone("triangle", 640, 420, 0.035, 0.07);
    }

    radioChirp() {
      this._tone("sine", 1320, 1480, 0.05, 0.08, 0);
      this._tone("sine", 1480, 1180, 0.06, 0.07, 0.055);
    }

    victory() {
      this._tone("triangle", 440, 440, 0.14, 0.14, 0);
      this._tone("triangle", 554, 554, 0.14, 0.14, 0.13);
      this._tone("triangle", 659, 659, 0.26, 0.16, 0.26);
    }

    defeat() {
      this._tone("sawtooth", 240, 180, 0.22, 0.12, 0);
      this._tone("sawtooth", 180, 110, 0.34, 0.14, 0.2);
    }
  }

  window.SoundFX = new SoundFX();
})();
