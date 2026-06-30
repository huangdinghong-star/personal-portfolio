# 首屏圆柱环绕动效记录

## 需求

将网站第一页图片改为圆柱式环绕动态。

## 实现

- 修改 `source/src/components/webgl/HeroRibbon.vue`。
- 将原先斜向卡片队列改成沿 Y 轴圆周分布的 3D 环绕/旋转木马。
- 卡片数量从 5 张扩展为 8 张，复用 PPT 海报调研素材。
- 每张卡片仍使用 CanvasTexture 动态绘制黑底作品卡，内嵌海报图、标题和强调色块。
- 动效参数：
  - `angle = baseAngle + timeSpin + pointer + scroll` 控制圆柱环绕。
  - `x = sin(angle) * radius`、`z = cos(angle) * radius` 控制圆周位置。
  - 正面卡片放大且不透明，侧后方卡片缩小并半透明，强化圆柱纵深。
  - 鼠标横向移动轻微影响旋转相位，鼠标纵向影响圆柱俯仰。

## 验证

- 构建命令 `tools\build-source.cmd`: 通过。
- 首屏连续帧: `docs/recovery/video-reference/hero-audit/`，资源失败数 0。
- 桌面全站回归: `docs/recovery/source-audit/`，资源失败数 0。
- 移动端回归: `docs/recovery/source-audit-mobile/`，资源失败数 0。
