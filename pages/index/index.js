// pages/index/index.js
const { dailyQuote, randomQuote } = require('../../utils/quotes.js');

Page({
  data: {
    quote: '',
    today: ''
  },

  onLoad() {
    this.refreshQuote(true);
    this.setData({ today: this.formatDate() });
  },

  /**
   * 首次加载时展示"当日禅语"，用户下拉刷新时随机
   */
  refreshQuote(isDaily) {
    this.setData({
      quote: isDaily ? dailyQuote() : randomQuote()
    });
  },

  onPullDownRefresh() {
    this.refreshQuote(false);
    wx.stopPullDownRefresh();
  },

  goBreathing() {
    wx.navigateTo({ url: '/pages/breathing/breathing' });
  },

  goSounds() {
    wx.navigateTo({ url: '/pages/sounds/sounds' });
  },

  goMeditation() {
    wx.navigateTo({ url: '/pages/meditation/meditation' });
  },

  formatDate() {
    const d = new Date();
    const m = d.getMonth() + 1;
    const day = d.getDate();
    const weeks = ['日', '一', '二', '三', '四', '五', '六'];
    return `${m}月${day}日 · 星期${weeks[d.getDay()]}`;
  }
});
