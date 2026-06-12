class AudioManager {
  constructor() {
    this.audioContext = null;
    this.initAudioContext();
  }

  initAudioContext() {
    if (!window.AudioContext && !window.webkitAudioContext) {
      console.warn('Web Audio API not supported');
      return;
    }
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }

  playSound(frequency, duration, type = 'sine') {
    if (!this.audioContext) return;

    try {
      const now = this.audioContext.currentTime;
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      osc.connect(gain);
      gain.connect(this.audioContext.destination);

      osc.frequency.value = frequency;
      osc.type = type;

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + duration);

      osc.start(now);
      osc.stop(now + duration);
    } catch (error) {
      console.warn('Audio playback error:', error);
    }
  }

  playJump() {
    this.playSound(200, 0.1);
    setTimeout(() => this.playSound(300, 0.1), 50);
    setTimeout(() => this.playSound(400, 0.1), 100);
  }

  playBlockBreak() {
    this.playSound(500, 0.05);
    setTimeout(() => this.playSound(400, 0.05), 50);
    setTimeout(() => this.playSound(300, 0.05), 100);
  }

  playBlockPlace() {
    this.playSound(400, 0.08);
    setTimeout(() => this.playSound(500, 0.08), 50);
  }
}