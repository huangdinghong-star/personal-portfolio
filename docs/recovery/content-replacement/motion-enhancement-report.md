# Follow.art 动效增强记录

## 本轮目标

用户要求继续结合 `https://follow.art/` 的动效完善当前作品集网站。由于当前环境未提供 Chrome DevTools MCP，无法重新执行运行时 `shaderSource` 拦截；本轮基于已恢复的 follow.art 静态 bundle 分析、WebGL 模块记录和现有 Vue 复刻项目做可维护增强。

## 对照来源

- `docs/recovery/03-webgl-shader-analysis.md`
- `docs/recovery/04-webgl-module-notes.md`
- 当前 Vue WebGL 组件：`source/src/components/webgl/`

## 增强点

1. 全局动效编排
   - 新增 `MotionOrchestrator.vue`，统一维护页面滚动进度、章节可视状态、鼠标位置和缓动光标坐标。
   - 页面增加固定进度线、柔和光斑和噪点装饰层，呼应 follow.art 中 DOM 装饰层 + WebGL 层混合的结构。

2. 章节入场
   - 所有 `.section` 使用 IntersectionObserver 添加 `.is-inview`。
   - 大标题和正文从裁切、位移、轻微 skew 进入，避免简单 opacity 淡入。
   - 翻转卡片、案例循环和 CTA 使用延迟进场，保持滚动叙事节奏。

3. WebGL 曲面图片
   - `useThreeCanvas` 支持全局指针归一化和缓动。
   - `CurvedImage` 增加基于视口进度的 reveal、透明度、Y 位移和指针驱动的局部 bubble 形变。
   - 摄像机加入轻量 pointer parallax，让曲面图片有 follow.art 原站那种“被光标牵引”的层次。

4. Hero Ribbon
   - 首页卡片组加入滚动进度驱动的纵向漂移、指针视差和卡片旋转微扰。
   - 保留原先的 Three.js 卡片队列结构，仅增强动效参数。

5. 移动端适配
   - 在移动端隐藏光标环与光斑噪点，仅保留进度线，避免遮挡内容。
   - 保持中文信息与底部 CTA 在小屏可读。

## 验证

- `tools\build-source.cmd`: 通过。
- 桌面自动截图: `docs/recovery/source-audit/`，9 个滚动阶段，资源失败数 0。
- 移动端自动截图: `docs/recovery/source-audit-mobile/`，6 个滚动阶段，资源失败数 0。
- 总览图:
  - `docs/recovery/source-audit/contact-sheet.jpg`
  - `docs/recovery/source-audit-mobile/contact-sheet.jpg`

## 后续如需更接近 1:1

需要安装 Chrome DevTools MCP 后，按 `web-shader-extractor` 流程重新对 follow.art 执行 pre-boot WebGL 拦截，确认真实运行时 shader、uniform、FBO 顺序和 pointer/scroll 参数。
