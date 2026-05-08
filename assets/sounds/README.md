# 音频资源说明

本目录用于存放小程序所需的音频文件。因音频文件较大且涉及版权，**不随代码提交**，请自行下载后放入本目录。

## 所需文件

| 文件名 | 用途 | 建议时长 | 格式 |
|---|---|---|---|
| `rain.mp3` | 白噪音 - 雨声 | ≥ 2 分钟（将循环播放） | MP3，≤ 2MB |
| `ocean.mp3` | 白噪音 - 海浪 | ≥ 2 分钟 | MP3，≤ 2MB |
| `forest.mp3` | 白噪音 - 森林 | ≥ 2 分钟 | MP3，≤ 2MB |
| `bell.mp3` | 钟声（冥想开始/结束） | 3~8 秒 | MP3，≤ 500KB |

## 推荐来源（免费可商用）

- [Pixabay Sounds](https://pixabay.com/sound-effects/) —— CC0 协议，搜索 "rain" / "ocean waves" / "forest ambience" / "meditation bell"
- [Freesound](https://freesound.org/) —— 注意过滤 CC0 / CC-BY 授权
- [Zapsplat](https://www.zapsplat.com/) —— 免费账号可商用

## 注意事项

1. 微信小程序单个包体积上限 **2MB**，主包超限时需改用分包或 CDN 远程加载。
2. 若打包体积接近上限，建议把音频托管到云存储（如微信云开发），`src` 改为 `https://...` 链接。
3. 本地测试时，可先在开发者工具里勾选 "不校验合法域名" 绕过域名限制。
