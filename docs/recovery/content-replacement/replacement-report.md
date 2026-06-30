# PPT 内容替换执行报告

## 输入

- PPT: `D:\黄定红\Documents\黄定红2403海报调研.pptx`
- 页面目标: 保留已恢复 FOLLOW.ART 站点的动效、排版、WebGL 图层和滚动节奏，替换为 PPT 中的个人作品集内容。

## 已生成资产

- PPT 文本/关系提取: `docs/recovery/content-replacement/ppt-content.json`
- PPT 内容摘要: `docs/recovery/content-replacement/ppt-notes.md`
- 内容映射: `docs/recovery/content-replacement/site-content-map.md`
- PPT 原始媒体: `public/user-content/ppt-media/`
- PPT 整页渲染: `public/user-content/ppt-slides/`

## 页面替换范围

- 顶部导航、固定 CTA、提示条已改为黄定红作品集语义。
- Intro、基本信息、目录、研究结构、海报样本、案例墙、版式参考、THANKS 结尾均已替换为 PPT 内容。
- HeroRibbon、GetSeen、Testimonials、Nexus、Connectory、ImageTrail 组件仅替换图片纹理，保留 Three.js 曲面、摆动和图层结构。
- CSS 仅新增中文内容与移动端适配，未重写原站视觉系统。

## 验证

- `tools\build-source.cmd`: 通过。
- 桌面截图审查: `docs/recovery/source-audit/`，9 个滚动阶段，资源失败数 0。
- 移动端截图审查: `docs/recovery/source-audit-mobile/`，6 个滚动阶段，资源失败数 0。
- 截图总览: `docs/recovery/source-audit/contact-sheet.jpg` 与 `docs/recovery/source-audit-mobile/contact-sheet.jpg`。

## 注意

- PowerPoint 的第 4-9 页主要是图片，无额外可提取文本，因此页面中对这些图片做了主题化命名和结构化说明。
- 浏览器内中文显示正常；PowerShell 控制台读取 JSON 时会因终端编码出现乱码，不影响网页和文件本身的 UTF-8 内容。
