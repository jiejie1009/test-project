// 禅语库 —— 简短、克制、留白
const quotes = [
  '心若止水，万事皆安。',
  '一花一世界，一叶一菩提。',
  '行到水穷处，坐看云起时。',
  '人生如逆旅，我亦是行人。',
  '慢慢走，欣赏啊。',
  '万物静观皆自得。',
  '不以物喜，不以己悲。',
  '春有百花秋有月，夏有凉风冬有雪。',
  '闲看庭前花开花落，漫随天外云卷云舒。',
  '此心安处是吾乡。',
  '竹密不妨流水过，山高岂碍白云飞。',
  '心中若有桃花源，何处不是水云间。',
  '修行在于心，不在于形。',
  '静能生慧，定能生智。',
  '世事一场大梦，人生几度秋凉。',
  '明月松间照，清泉石上流。',
  '但愿人长久，千里共婵娟。',
  '心静，则万物皆静。',
  '当下即是，一念放下，万般自在。',
  '呼吸之间，便是修行。'
];

/**
 * 随机返回一句禅语
 */
function randomQuote() {
  const idx = Math.floor(Math.random() * quotes.length);
  return quotes[idx];
}

/**
 * 根据日期返回当日禅语（同一天内保持一致）
 */
function dailyQuote() {
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  return quotes[seed % quotes.length];
}

module.exports = {
  quotes,
  randomQuote,
  dailyQuote
};
