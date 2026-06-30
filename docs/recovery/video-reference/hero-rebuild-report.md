# 视频参考首屏复刻记录

## 输入

- 本地站点: `http://127.0.0.1:5173/`
- 参考视频: `C:\Users\黄定红\OneDrive\Documents\AI Recorder\FileStorage\2026-06-30 12-04-24\2026-06-30 12-04-24.mp4`

## 抽帧

- 视频关键帧目录: `docs/recovery/video-reference/frames/`
- 参考帧总览: `docs/recovery/video-reference/contact-sheet.jpg`

## 观察结果

视频第一页是 follow.art 原始 Hero 风格：

- 橙色背景。
- 巨大的白色窄体 `FOLLOWART` 字标横贯首屏。
- 中央/右侧有一组黑色卡片形成斜向 3D 旋转带。
- 黑卡内有白色标题、图片缩略图、红/暖色强调块。
- 卡片带持续缓慢漂移，并对指针位置有轻微视差。

## 实现

- `LandingIntro.vue` 首页标题改为 `FOLLOWART`。
- `HeroRibbon.vue` 改为使用 CanvasTexture 动态绘制黑色作品卡片，并把 PPT 海报图片嵌入卡片。
- 调整首屏 CSS：大字横贯首屏，卡片带覆盖在字标前方，保留橙底和底部信息。
- 保留当前作品集的 PPT 内容语义，仅改变第一页样式和动效。

## 验证

- `tools\build-source.cmd`: 通过。
- 首屏连续帧截图: `docs/recovery/video-reference/hero-audit/`，资源失败数 0。
- 桌面全站滚动截图: `docs/recovery/source-audit/`，资源失败数 0。
- 移动端滚动截图: `docs/recovery/source-audit-mobile/`，资源失败数 0。
