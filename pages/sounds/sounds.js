// pages/sounds/sounds.js
// 白噪音播放 —— 音频文件需手动放入 /assets/sounds/ 目录
// 开发阶段可先把 src 指向任意可访问的音频 URL 进行测试

const SOUND_LIST = [
  { id: 'rain', name: '雨 声', emoji: '🌧', src: '/assets/sounds/rain.mp3' },
  { id: 'ocean', name: '海 浪', emoji: '🌊', src: '/assets/sounds/ocean.mp3' },
  { id: 'forest', name: '森 林', emoji: '🌲', src: '/assets/sounds/forest.mp3' },
  { id: 'bell', name: '钟 声', emoji: '🔔', src: '/assets/sounds/bell.mp3' }
];

Page({
  data: {
    sounds: SOUND_LIST,
    playingId: ''
  },

  _audio: null,

  onLoad() {
    this._audio = wx.createInnerAudioContext();
    this._audio.loop = true;
    this._audio.onError((err) => {
      console.error('音频播放失败', err);
      wx.showToast({ title: '音频文件缺失', icon: 'none' });
      this.setData({ playingId: '' });
    });
  },

  onUnload() {
    if (this._audio) {
      this._audio.stop();
      this._audio.destroy();
      this._audio = null;
    }
  },

  onHide() {
    // 离开页面时暂停
    if (this._audio && this.data.playingId) {
      this._audio.pause();
    }
  },

  onSelect(e) {
    const id = e.currentTarget.dataset.id;
    const sound = SOUND_LIST.find(s => s.id === id);
    if (!sound) return;

    // 再次点击当前项 → 停止
    if (this.data.playingId === id) {
      this._audio.stop();
      this.setData({ playingId: '' });
      return;
    }

    this._audio.stop();
    this._audio.src = sound.src;
    this._audio.play();
    this.setData({ playingId: id });
  }
});
