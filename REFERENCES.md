# 参考来源与项目对应关系

本文件区分实际收录作品的上游来源，以及仅用于设计和技术研究的参考网站。参考链接不代表获得复制、再发布或商业使用授权。

## 当前保留项目

| 本地项目 | 参考来源 | 使用关系 |
| --- | --- | --- |
| [poco-landing](./projects/poco-landing/) | [templatecookie/poco-html @ `4394cbe`](https://github.com/templatecookie/poco-html/commit/4394cbe038f49ff5f544e00dd0539db8565f48ce) | 收录该提交的整站，对应 [线上演示](https://poco-html.netlify.app/)。保留 LICENSE 与 THIRD_PARTY_NOTICES.txt。构建只复制静态文件。 |
| [timer-hugo](./projects/timer-hugo/) | [themefisher/timer-hugo @ `b34f1ca`](https://github.com/themefisher/timer-hugo/commit/b34f1cae931ce058b5c76322d655cae03c37b4be) | 收录该提交的主题代码与 exampleSite。代码 MIT。上游演示图按仓库声明不可再分发，已替换为 Unsplash License 照片和原创 SVG 字标。 |
| [background-paths-hero](./projects/background-paths-hero/) | [pulkitxm/claude-directory — background-paths-hero](https://github.com/pulkitxm/claude-directory/tree/main/components-ui/background-paths-hero) | 基于上游 [kokonutUI/background-paths.tsx](https://github.com/kokonut-labs/kokonutui/blob/9f3ef17b3e0967a7d4da9d041b86032e3fae284c/components/kokonutui/background-paths.tsx)（MIT）进行独立包装与二次开发；保留 THIRD_PARTY_NOTICES.txt 与可见署名。 |
| [shadermate-demo](./projects/shadermate-demo/) | [Tezumie/ShaderMate](https://github.com/Tezumie/ShaderMate/blob/e1764736e10fb1521b70788bbf222e53bfe19a3c/package.json) | 以 npm 依赖方式使用上游 shader 运行库（MIT，固定上游提交）；GLSL 场景与页面实现为本仓库原创，保留 THIRD_PARTY_NOTICES.txt。 |
| [threeui-demo](./projects/threeui-demo/) | [MengTo/threeui — ThreeUI Community](https://github.com/MengTo/threeui/blob/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/community.css) | 精选 dot-matrix、ribbon-field、condensation 三个组件源码（MIT，固定上游提交）放入 `src/threeui/`，组件逻辑未修改；页面外壳与样式为原创。 |
| [hello-hero](./projects/hello-hero/) | — | 完全原创示例作品，无第三方素材。 |

## 不收录的上游来源

| 来源 | 原因 |
| --- | --- |
| [rishabdesigns/vive](https://github.com/rishabdesigns/vive) | 自定义限制性许可证：允许查看、学习和运行，但明确禁止复制、再发布或修改后发布代码。不收录其代码；仅可作为设计与技术研究参考。 |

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

### 推荐研究顺序

1. 先研究 Unseen Studio 的作品组织和浏览体验。
2. 再研究 RESN、Active Theory、Immersive Garden 的创意交互与数字叙事。
3. 再拆解 Background Paths 和 Synesthesia，分别代表可复用 UI 组件和完整创意实验。
4. 使用 DappaSol 文章和 Communication Arts 页面作为补充研究入口；从二手文章选出的案例应再访问原始官网核实。

详细分析见 [参考网站分析](./docs/REFERENCE-ANALYSIS.md)。

## 参考与授权核查规则

- 记录上游仓库、具体路径、许可证及本地使用范围。
- 第三方代码应保留原许可证文本和版权声明。
- 图片、字体、模型、音频等素材应分别记录来源与许可。
- 无法确认授权的资源应先替换或取得许可，不纳入公开发布版本。
- 仅借鉴交互思路或视觉方向时，也应避免复制受保护的品牌资产和具体表达。
- 参考网站可公开访问，不代表其源码、图片、视频、字体或品牌资产可自由再分发。

## 后续维护

新增作品时同步更新本文件，并在对应作品 README 中保留来源说明。授权核查以可验证的上游许可证或权利人授权为依据。
