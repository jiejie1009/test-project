// pages/meditation/meditation.js
// 冥想计时器 —— 支持 5 / 10 / 15 / 20 分钟
// 结束时播放钟声（音频文件需手动放入 /assets/sounds/bell.mp3）

const DURATIONS = [5, 10, 15, 20]; // 单位：分钟
const BELL_SRC = '/assets/sounds/bell.mp3';

Page({
  data: {
    durations: DURATIONS,
    selected: 10,
    running: false,
    finished: false,
    remaining: 600, // 秒
    displayTime: '10:00'
  },

  _timer: null,
  _audio: null,

  onLoad() {
    this._audio = wx.createInnerAudioContext();
    this._audio.src = BELL_SRC;
    this._audio.onError(() => {
      // 静默处理，不打扰冥想体验
      console.warn('钟声音频未加载');
    });
  },

  onUnload() {
    this.stop();
    if (this._audio) {
      this._audio.destroy();
      this._audio = null;
    }
  },

  selectDuration(e) {
    if (this.data.running) return;
    const min = Number(e.currentTarget.dataset.min);
    this.setData({
      selected: min,
      remaining: min * 60,
      displayTime: this.format(min * 60),
      finished: false
    });
  },

  toggle() {
    if (this.data.running) {
      this.stop();
    } else {
      this.start();
    }
  },

  start() {
    // 如果之前已结束，重置为选定时长
    const remaining = this.data.finished ? this.data.selected * 60 : this.data.remaining;
    this.setData({
      running: true,
      finished: false,
      remaining,
      displayTime: this.format(remaining)
    });

    // 播放开始钟声
    this.playBell();

    this._timer = setInterval(() => {
      let r = this.data.remaining - 1;
      if (r <= 0) {
        this.stop();
        this.setData({ finished: true, displayTime: '00:00' });
        this.playBell();
        wx.vibrateLong();
        return;
      }
      this.setData({
        remaining: r,
        displayTime: this.format(r)
      });
    }, 1000);
  },

  stop() {
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
    this.setData({ running: false });
  },

  playBell() {
    if (!this._audio) return;
    try {
      this._audio.stop();
      this._audio.play();
    } catch (e) {
      // ignore
    }
  },

  format(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    const pad = (n) => (n < 10 ? '0' + n : '' + n);
    return `${pad(m)}:${pad(s)}`;
  }
});
