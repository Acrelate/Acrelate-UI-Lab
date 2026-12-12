# 参考来源与项目对应关系

本文件区分实际收录作品的上游来源，以及仅用于设计和技术研究的参考网站。参考链接不代表获得复制、再发布或商业使用授权。

## 当前保留项目

| 本地项目 | 参考来源 | 使用关系 |
| --- | --- | --- |
| [poco-landing](./projects/poco-landing/) | [templatecookie/poco-html @ `4394cbe`](https://github.com/templatecookie/poco-html/commit/4394cbe038f49ff5f544e00dd0539db8565f48ce) | 收录该提交的整站，对应 [线上演示](https://poco-html.netlify.app/)。保留 LICENSE 与 THIRD_PARTY_NOTICES.txt。构建只复制静态文件。 |
| [timer-hugo](./projects/timer-hugo/) | [themefisher/timer-hugo @ `b34f1ca`](https://github.com/themefisher/timer-hugo/commit/b34f1cae931ce058b5c76322d655cae03c37b4be) | 收录该提交的主题代码与 exampleSite。代码 MIT。上游演示图按仓库声明不可再分发，已替换为 Unsplash License 照片和原创 SVG 字标。 |
| [background-paths-hero](./projects/background-paths-hero/) | [pulkitxm/claude-directory — background-paths-hero](https://github.com/pulkitxm/claude-directory/tree/main/components-ui/background-paths-hero) | 基于上游 [kokonutUI/background-paths.tsx](https://github.com/kokonut-labs/kokonutui/blob/9f3ef17b3e0967a7d4da9d041b86032e3fae284c/components/kokonutui/background-paths.tsx)（MIT）进行独立包装与二次开发；保留 THIRD_PARTY_NOTICES.txt 与可见署名。 |
| [shadermate](./projects/shadermate/) | [Tezumie/ShaderMate @ `e176473`](https://github.com/Tezumie/ShaderMate/commit/e1764736e10fb1521b70788bbf222e53bfe19a3c) | 收录该提交的库、类型、测试和官方网站。构建执行上游 `build:site`，再将 `_site/` 作为发布目录。保留 LICENSE 与 THIRD_PARTY_NOTICES.txt。 |
| [threeui-demo](./projects/threeui-demo/) | [MengTo/threeui](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed) | Community 完整站点，MIT，字体 OFL。保留三个版本的 Three.js、上游源码和授权清单。目录媒体由上游提供，未打包。 |
| [hello-hero](./projects/hello-hero/) | — | 完全原创示例作品，无第三方素材。 |
| [pehtheme-hugo](./projects/pehtheme-hugo/) | [fauzanmy/pehtheme-hugo @ `28d1385`](https://github.com/fauzanmy/pehtheme-hugo/commit/28d138580ffc749353ccd753ffe63b2ca11a0d10) | README、theme.toml、示例包均声明 MIT。保留 LICENSE 原占位行，作者见 theme.toml。示例站八张 Unsplash 配图见第三方声明，头像和侧栏图片由原站提供。 |
| [hugo-saasify](./projects/hugo-saasify/) | [chaoming/hugo-saasify-theme @ `582b152`](https://github.com/chaoming/hugo-saasify-theme/commit/582b152e7b28d4cc30b1a2115cd7a7443fe5a2af) | 收录该提交的主题与 exampleSite。示例内容、图片和菜单保持原样。只修正子路径样式与图标地址，并关闭 Git 信息。Google Fonts、Formspree 占位和缺失的 signin / get-started / demo 页面仍按上游保留。 |

## 不收录的上游来源

| 来源 | 原因 |
| --- | --- |
| [rishabdesigns/vive](https://github.com/rishabdesigns/vive) | 自定义限制性许可证：允许查看、学习和运行，但明确禁止复制、再发布或修改后发布代码。不收录其代码；仅可作为设计与技术研究参考。 |
| [arhamkhnz/next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/commit/a9258e60c8905df81ed33b3541b7f4251fee3cd9) | 完整后台依赖 cookie、Server Actions 和远程素材。不能拆成静态页来冒充原体验，目前也没有独立部署地址。本地改编已撤下。 |
| [Naresh-Khatri/3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio/commit/0e9698831d68cbc5c1bab3d48a6de884fbe6a270) | 创意交互的原体验依赖未确认授权的模型、GIF 和音频，官方站点禁止被嵌入。程序化键盘改编已撤下。 |
| [Sofiane-Bahmed/portfolio-template](https://github.com/Sofiane-Bahmed/portfolio-template/commit/2672e7eea69f58ba00703d82735e1e458a66f0f8) | 代码是 MIT，但 HeroUI / Cloudinary 图片、示例简历和 Iconify 图标套件的再分发许可未解决。本地动效改编已撤下。 |
| [launch-ui/launch-ui](https://github.com/launch-ui/launch-ui/commit/9387bec9436335ef9a109a2efe7fbe7631976158) | 公开页面与精选改编都已撤出 Gallery。 |

## 设计与技术参考

| 来源 | 参考方向 | UI Lab 用途 |
| --- | --- | --- |
| [Background Paths Hero](https://pulkit.page/claude-directory/experiments/components-ui--background-paths-hero/?view=code) | SVG 路径动效、Hero 组件、源码查看 | UI Components / Hero Sections |
| [Claude Fable 5.1 — Synesthesia](https://miaai-lab.github.io/Claude-Fable-5.1-Beautiful-HTML/) | WebGL 流体、Shader、生成式声音 | Creative Web / Shader Experiments |
| [RESN](https://resn.co.nz/) | 创意数字体验、品牌叙事、交互视觉 | Creative Web 视觉与交互研究 |
| [DappaSol — Immersive Website Examples](https://dappasol.com/guides/immersive-website-examples/) | 沉浸式网页案例与技术方向 | 研究资料 / Creative Web |
| [Communication Arts — Active Theory](https://www.commarts.com/webpicks/active-theory-2) | 创意项目呈现与交互设计案例 | 交互设计 / Showcase 研究 |
| [Active Theory](https://activetheory.net/) | 实时图形、WebGL、WebXR、互动体验 | Creative Web / 3D 与实时图形 |
| [Immersive Garden](https://immersive-g.com/) | 品牌体验、3D 场景、数字叙事 | Landing Pages / Creative Web |
| [Unseen Studio — Projects](https://unseen.co/projects/) | 创意作品集、项目浏览与视觉编排 | Showcase Gallery |
| [NextJSTemplates/startup-nextjs](https://github.com/NextJSTemplates/startup-nextjs) | SaaS 营销页、明暗主题、Next 静态导出边界 | 研究参考；与现有落地页重复，不独立收录 |
| [TailAdmin/free-nextjs-admin-dashboard](https://github.com/TailAdmin/free-nextjs-admin-dashboard) | 轻量 Ecommerce 后台、表格与图表 | 研究参考；需要独立部署后才能按原后台体验收录。 |
| [mdbootstrap/TW-Elements](https://github.com/mdbootstrap/TW-Elements) | Modal、Collapse、Carousel 等原生交互组件 | 研究参考；当前核心为 MIT，历史 Design Blocks 的 AGPL/商业与 Pro 素材边界不得混用 |

### 推荐研究顺序

1. 先研究 Unseen Studio 的作品组织和浏览体验。
2. 再研究 RESN、Active Theory、Immersive Garden 的创意交互与数字叙事。
3. 再拆解 Background Paths 和 Synesthesia，分别代表可复用 UI 组件和完整创意实验。
4. 使用 DappaSol 文章和 Communication Arts 页面作为补充研究入口；从二手文章选出的案例应再访问原始官网核实。

详细分析见 [参考网站分析](./docs/REFERENCE-ANALYSIS.md) 与 [开源项目收录评估](./docs/curation/OPEN_SOURCE_PROJECT_REVIEW.md)。

## 参考与授权核查规则

- 记录上游仓库、具体路径、许可证及本地使用范围。
- 第三方代码应保留原许可证文本和版权声明。
- 图片、字体、模型、音频等素材应分别记录来源与许可。
- 无法确认授权的资源应先替换或取得许可，不纳入公开发布版本。
- 仅借鉴交互思路或视觉方向时，也应避免复制受保护的品牌资产和具体表达。
- 参考网站可公开访问，不代表其源码、图片、视频、字体或品牌资产可自由再分发。

## 后续维护

新增作品时同步更新本文件，并在对应作品 README 中保留来源说明。授权核查以可验证的上游许可证或权利人授权为依据。
