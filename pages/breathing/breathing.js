// pages/breathing/breathing.js
// 4-7-8 呼吸法：吸气 4 秒 → 屏息 7 秒 → 呼气 8 秒

const PHASES = [
  { name: '吸气', duration: 4, scale: 1 },
  { name: '屏息', duration: 7, scale: 1 },
  { name: '呼气', duration: 8, scale: 0.5 }
];

Page({
  data: {
    running: false,
    phaseName: '准备',
    countdown: 0,
    scale: 0.5,
    round: 0
  },

  _phaseIndex: 0,
  _timer: null,

  onUnload() {
    this.stop();
  },

  toggle() {
    if (this.data.running) {
      this.stop();
    } else {
      this.start();
    }
  },

  start() {
    this._phaseIndex = 0;
    this.setData({ running: true, round: 1 });
    this.runPhase();
  },

  stop() {
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
    this.setData({
      running: false,
      phaseName: '准备',
      countdown: 0,
      scale: 0.5
    });
  },

  runPhase() {
    const phase = PHASES[this._phaseIndex];
    let remaining = phase.duration;

    this.setData({
      phaseName: phase.name,
      countdown: remaining,
      scale: phase.scale
    });

    this._timer = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(this._timer);
        this._timer = null;
        this._phaseIndex = (this._phaseIndex + 1) % PHASES.length;
        if (this._phaseIndex === 0) {
          this.setData({ round: this.data.round + 1 });
        }
        if (this.data.running) this.runPhase();
      } else {
        this.setData({ countdown: remaining });
      }
    }, 1000);
  }
});
