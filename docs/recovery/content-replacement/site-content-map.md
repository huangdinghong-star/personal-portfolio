# 内容替换映射

- 来源 PPT: `D:\黄定红\Documents\黄定红2403海报调研.pptx`
- 站点目标: 保留 FOLLOW.ART 复刻项目的滚动节奏、超大标题、橙/黑/白视觉系统、WebGL 曲面图片、翻转卡片、横向循环卡片和图像尾迹，只替换内容资产。
- 资产位置: `public/user-content/ppt-media/` 保存 PPT 原始图片；`public/user-content/ppt-slides/` 保存 PowerPoint 导出的 10 张整页截图。

## 模块映射

| 原网站模块 | 新内容 | 使用资产 |
| --- | --- | --- |
| Header / Fixed CTA | 黄定红作品集、海报调研导航 | 无 |
| Intro | 作品集主标题、黄定红海报调研副标题 | 火箭/喷射图标组保持 HeroRibbon 动效，贴图替换为 PPT 海报图 |
| How it works | 基本信息：姓名、教育经历、掌握软件；研究主题 | `ppt-slides/slide-02.png` |
| Testimonials | 目录：广告设计、字体设计、版式设计 | `ppt-slides/slide-04/05/06.png` 曲面展示 |
| Centralize | 四张翻转卡：基本信息、广告设计、字体设计、版式设计 | 无 |
| Card product | 海报样本主展示 | `ppt-media/image5.jpeg` 到 `image10.jpeg` |
| Audience support | 全部案例循环画廊 | `ppt-media/image5.jpeg` 到 `image13.jpeg` |
| Connectory | 字体/版式延展与作品集合 | `ppt-slides/slide-08.png` |
| Join us | THANKS 结尾与回到顶部 CTA | `ppt-slides/slide-10.png` 与 PPT 图片尾迹 |

## 动效保持原则

- 不重写 WebGL 渲染结构，只替换 CurvedImage、HeroRibbon、ImageTrail 的纹理源。
- 保留 `.mega-title`、`.text-block`、flip-card、member-loop、image-trail 等关键 CSS 类名和动画。
- 仅新增少量图片比例与中文排版适配 CSS，避免改变原滚动叙事结构。
