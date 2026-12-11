# 参考网站分析与 UI Lab 应用方案

本文将收集到的 8 个网站转化为 Acrelate UI Lab 的设计原则、作品方向和实施建议。它们是研究参考，不是可以直接复制的素材包。

## 1. 项目定位

Acrelate UI Lab 是一个以独立作品为核心的网页 UI 与创意交互实验室，涵盖 UI 组件、SaaS 界面、Hero、Landing Page、完整 Web 应用和 Creative Web。

统一 Gallery 负责发现作品；每个作品保留独立源码、依赖、运行方式和直接访问入口。

## 2. 逐站分析

### Background Paths Hero

- 参考：[在线组件演示与代码](https://pulkit.page/claude-directory/experiments/components-ui--background-paths-hero/?view=code)
- 上游实现：[kokonutui/background-paths.tsx](https://github.com/kokonut-labs/kokonutui/blob/9f3ef17b3e0967a7d4da9d041b86032e3fae284c/components/kokonutui/background-paths.tsx)
- 分类：Hero Sections / UI Components。
- 值得研究：SVG 路径动画、标题逐字入场、CTA、深浅色适配和组件参数化。
- 建议收录：作为独立 Hero 组件示例，提供 live preview、关键参数和源码查看。
- 技术方向：React、TypeScript、SVG、Framer Motion。
- 授权边界：参考页面的项目说明标注了上游组件来源和 MIT 声明。若采用或改编，须保留适用的上游版权和许可证文本，并核对实际复制文件与依赖许可。不要假设页面中的其他资源也受同一许可证覆盖。

### Claude Fable 5.1 — Synesthesia

- 参考：[在线作品](https://miaai-lab.github.io/Claude-Fable-5.1-Beautiful-HTML/)
- 源码：[MiaAI-Lab/Claude-Fable-5.1-Beautiful-HTML](https://github.com/MiaAI-Lab/Claude-Fable-5.1-Beautiful-HTML)
- 分类：Creative Web。
- 值得研究：WebGL 2 流体模拟、GPU 渲染、色彩预设、指针交互、Web Audio API 和单 HTML 文件交付。
- 建议收录：作为完整独立实验，而不是拆成多个普通 UI 组件。
- 技术方向：原生 HTML/CSS/JavaScript、WebGL 2、GLSL、Web Audio API。
- 授权边界：参考仓库提供 MIT LICENSE。若复制、修改或再分发代码，应保留许可证及版权声明；字体等外部资源仍需独立检查。

### RESN

- 参考：[RESN 官网](https://resn.co.nz/)
- 分类：Creative Web 视觉与交互参考。
- 值得研究：创意概念如何贯穿首页、作品叙事、视觉系统和交互反馈；动态效果如何服务品牌主题。
- 建议应用：作为整体视觉与交互质量参考，不复制其品牌、项目画面或完整页面。
- 技术边界：具体实现技术应以单个作品的公开说明或源码为准，不根据视觉效果猜测其内部技术栈。

### DappaSol — Immersive Website Examples

- 参考：[Immersive Website Examples](https://dappasol.com/guides/immersive-website-examples/)
- 类型：研究资料，不作为 UI Lab 独立作品收录。
- 值得研究：沉浸式网站案例、交互模式、3D/WebGL/滚动叙事等方向。
- 建议应用：用于 Creative Web 选题与技术调研；文章提及的具体网站应再访问原始官网核实。

### Communication Arts — Active Theory

- 参考：[Active Theory Webpick](https://www.commarts.com/webpicks/active-theory-2)
- 类型：交互设计与作品集研究资料。
- 值得研究：创意项目呈现、交互叙事和作品集表达。
- 建议应用：借鉴案例组织和交互思路；不要把媒体文章中的项目截图当作可自由使用的素材。

### Active Theory

- 参考：[Active Theory 官网](https://activetheory.net/)
- 分类：Creative Web。
- 值得研究：实时图形、3D/WebGL、沉浸式体验、实验项目和技术表现。
- 建议应用：作为高阶技术与交互参考。先拆解单个小实验，再考虑完整场景，不把整站复杂度直接作为第一阶段目标。
- 技术边界：具体技术应按各个实验的公开资料核实，不推断网站全部采用同一技术栈。

### Immersive Garden

- 参考：[Immersive Garden 官网](https://immersive-g.com/)
- 分类：Landing Pages / Creative Web。
- 值得研究：品牌叙事、3D 产品或场景呈现、镜头运动、滚动节奏和项目故事。
- 建议应用：制作主题明确的品牌体验和场景式 Landing Page 实验。
- 授权边界：品牌案例、客户商标、产品图像和项目媒体属于各自权利人；仅用于视觉研究，不复制进仓库。

### Unseen Studio — Projects

- 参考：[Unseen Studio Projects](https://unseen.co/projects/)
- 分类：Showcase Gallery 核心参考。
- 值得研究：作品封面与标题层级、项目浏览节奏、项目之间的视觉关系、分类与整体编排。
- 建议应用：用于确定 Gallery 的作品卡片、分类导航、项目详情入口和浏览体验。
- 设计原则：作品本身是主角，界面负责组织和发现；避免装饰性动效遮挡项目内容。

## 3. 对 UI Lab 的归纳

### A. UI Components Lab

收录可复用或可配置的界面组件和交互动效，例如 Hero、SVG 动画、按钮、卡片和导航。组件类作品应提供可观察的参数、状态或源码入口。

主要参考：Background Paths。

### B. Creative Web Lab

收录完整创意网页实验，例如 Three.js 场景、WebGL/GLSL Shader、粒子、流体、滚动叙事和沉浸式品牌体验。

主要参考：Claude Fable、RESN、Active Theory、Immersive Garden。

### C. Showcase Gallery

统一发现和浏览所有作品，负责分类、搜索、精选、项目详情和 Preview 外壳。

主要参考：Unseen Studio；Communication Arts 的 Active Theory 页面作为补充案例研究。

## 4. 推荐作品收录顺序

| 顺序 | 作品方向 | 建议研究项目 | 原因 |
| --- | --- | --- | --- |
| 1 | Hero UI 组件 | Background Paths Hero Study | 规模较小，可验证组件作品的元数据、预览与源码查看 |
| 2 | Shader 创意实验 | Synesthesia Fluid Study | 可验证原生 HTML/WebGL 项目的部署与 iframe 预览 |
| 3 | 3D 场景实验 | 原创 Three.js 小场景 | 验证 3D 作品的加载、性能和响应式策略 |
| 4 | 品牌叙事页面 | 原创沉浸式 Landing Page | 验证滚动叙事和完整页面作品的收录方式 |

以上名称是建议的研究/作品方向，不表示已复制或已经加入仓库。正式收录前必须完成来源、授权、运行效果和代码质量核查。

## 5. Gallery 与 Preview 设计原则

- Gallery 保持清晰、轻量；不要让每张卡片都运行真实 3D 场景。
- 卡片使用静态封面或压缩预览图；进入详情后再加载 Demo。
- 统一 Preview 包含标题、简介、分类、技术栈、来源、许可证和源码入口。
- 提供桌面/平板/手机预览容器尺寸切换、全屏和新标签页打开。
- 对重型 WebGL 作品采用点击后加载或用户主动启动。
- 尊重 prefers-reduced-motion，为不支持 WebGL 或性能不足的设备提供提示或静态降级。
- 对外部或社区贡献 Demo 使用严格 iframe sandbox；不要默认授予摄像头、麦克风、剪贴板或顶层导航权限。
- 每个作品保留独立 URL，不应只能通过 Gallery 内部状态访问。

## 6. 不应做的事情

- 不抓取或镜像参考网站的页面、图片、视频和品牌素材。
- 不把猜测的技术栈写成已核实事实。
- 不把每个网站都包装成仓库项目；研究文章留在参考文档，实际作品才进入 projects。
- 不为追求炫酷牺牲加载速度、键盘可访问性、移动端可用性和用户控制权。
- Showcase MVP 不提前引入 AI 搜索、用户账号、评论系统或后台管理。

## 7. 维护方式

新增参考网站时记录原始 URL、具体参考方面、来源类型、是否实际使用代码或素材，以及复制代码时对应的上游 commit、许可证和版权声明。
