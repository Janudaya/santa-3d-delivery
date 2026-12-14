(function (global) {
  "use strict";

  const Santa3D = (global.Santa3D = global.Santa3D || {});

  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.musicGain = null;
      this.sfxGain = null;
      this.muted = false;
      this.musicTimer = null;
      this.step = 0;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
        return;
      }
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.72;
      this.master.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.22;
      this.musicGain.connect(this.master);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.7;
      this.sfxGain.connect(this.master);

      this.startLoop();
    }

    setMuted(m) {
      this.muted = m;
      if (!this.ctx || !this.master) return;
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(this.master.gain.value, now);
      this.master.gain.linearRampToValueAtTime(m ? 0 : 0.72, now + 0.1);
    }

    startLoop() {
      if (this.musicTimer) return;
      const chords = [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
        [174.61, 220.0, 261.63, 349.23],
        [196.0, 246.94, 293.66, 392.0],
      ];
      const tick = () => {
        if (!this.ctx || this.ctx.state !== "running") return;
        const ch = chords[this.step % chords.length];
        const now = this.ctx.currentTime;
        ch.forEach((f, idx) => {
          const osc = this.ctx.createOscillator();
          const filter = this.ctx.createBiquadFilter();
          const g = this.ctx.createGain();
          osc.type = idx % 2 === 0 ? "sine" : "triangle";
          osc.frequency.setValueAtTime(f, now);
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(680, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.045 / ch.length, now + 0.55);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
          osc.connect(filter);
          filter.connect(g);
          g.connect(this.musicGain);
          osc.start(now);
          osc.stop(now + 2.25);
        });
        this.step++;
      };
      tick();
      this.musicTimer = global.setInterval(tick, 1750);
    }

    tone(type, f1, f2, dur, vol = 0.2, delay = 0) {
      this.init();
      if (!this.ctx || !this.sfxGain) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f1, now);
      if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), now + dur);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    jump() { this.tone("sine", 260, 520, 0.14, 0.22); }
    doubleJump() { this.tone("triangle", 400, 740, 0.16, 0.2); }
    dash() { this.tone("sine", 540, 260, 0.16, 0.18); }
    bounce() { this.tone("sine", 240, 700, 0.2, 0.24); }
    cookie() { this.tone("sine", 784, 1175, 0.15, 0.18); }
    star() {
      this.tone("triangle", 587.33, 587.33, 0.12, 0.2, 0);
      this.tone("triangle", 880, 1174.66, 0.22, 0.2, 0.08);
    }
    deliver() {
      this.tone("triangle", 523.25, 523.25, 0.1, 0.22, 0);
      this.tone("triangle", 659.25, 659.25, 0.1, 0.22, 0.07);
      this.tone("sine", 783.99, 1046.5, 0.28, 0.24, 0.14);
    }
    pulse() {
      this.tone("sine", 523.25, 1046.5, 0.3, 0.2);
    }
    stomp() { this.tone("square", 200, 90, 0.12, 0.14); }
    hurt() { this.tone("sawtooth", 180, 75, 0.24, 0.2); }
    victory() {
      [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => this.tone("triangle", n, n, 0.25, 0.2, i * 0.1));
    }
    gameOver() {
      [329.63, 293.66, 246.94, 196].forEach((n, i) => this.tone("sine", n, n * 0.96, 0.26, 0.2, i * 0.12));
    }
  }

  Santa3D.SoundEngine = SoundEngine;
})(window);
