# Acrelate UI Lab

**Curated Open-source Web UI Showcase**

Acrelate UI Lab 是一个精选高质量开源 Web UI 作品的展示平台，专注于收录具有优秀视觉设计、交互体验和可研究源码的网页项目。

这里的每个作品都应该值得浏览、体验和研究。你可以探索不同类型的网站、界面组件与创意交互，在桌面、平板和手机视口中预览实际效果，并进一步查看源码、上游项目及适配说明。

我们关注的不只是网页的视觉呈现，也包括其实现方式、代码质量、技术选型和授权信息。

**Browse · Experience · Explore the Source**

[浏览作品集](https://acrelate.github.io/Acrelate-UI-Lab/) · [按标签探索](https://acrelate.github.io/Acrelate-UI-Lab/#/explore) · [贡献指南](./CONTRIBUTING.md)

## 作品目录

下表列出当前发布的 21 个作品。点击作品名称查看源码与运行说明，或从右侧直接打开预览。上游版本及第三方素材说明见[来源记录](./REFERENCES.md)。

| 作品与源码 | 体验内容 | 在线预览 |
| --- | --- | --- |
| [Background Paths Hero](./projects/background-paths-hero/) | SVG 路径动画与动态标题 | [查看首屏](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/background-paths-hero) |
| [ShaderMate](./projects/shadermate/) | WebGL 着色器示例、文档和 GLSL Playground | [试用编辑器](https://acrelate.github.io/Acrelate-UI-Lab/demos/shadermate/examples/livecode/) |
| [ThreeUI Community](./projects/threeui-demo/) | Three.js 组件、实时参数调节与源码 | [浏览组件](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-demo) |
| [Liquid Form](./projects/threeui-liquid-form/) | 液态金属与指针形变 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-liquid-form) |
| [Typography Vortex](./projects/threeui-typography-vortex/) | 环形文字与吸入动画 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-typography-vortex) |
| [Semantic Bloom](./projects/threeui-semantic-bloom/) | 可编辑文字粒子与主题切换 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-semantic-bloom) |
| [Temple Night](./projects/threeui-temple-night/) | 月夜山寺与视差粒子 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-temple-night) |
| [Animated Top Dock](./projects/threeui-animated-top-dock/) | 四种交互导航样式 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-animated-top-dock) |
| [Skeuomorphic Toggle](./projects/threeui-skeuomorphic-toggle/) | 三种拟物开关 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-skeuomorphic-toggle) |
| [Liquid Metal Button](./projects/threeui-liquid-metal-button/) | 三种液态金属按钮 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-liquid-metal-button) |
| [Text Path Studies](./projects/threeui-globe-study/) | 六种文字运动实验 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-globe-study) |
| [Sketchbook](./projects/threeui-sketchbook/) | 新加坡手绘风格旅行册 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-sketchbook) |
| [Bookshelf](./projects/threeui-bookshelf/) | 三维书架与翻书交互 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-bookshelf) |
| [Generative Tree](./projects/threeui-generative-tree/) | 随风生长的生成树 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-generative-tree) |
| [Sylva Living World](./projects/threeui-sylva-living-world/) | 苔藓与微观植物景观 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-sylva-living-world) |
| [Country Towers](./projects/threeui-country-towers/) | 六种建筑的三维建造与天气交互 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-country-towers) |
| [Kage](./projects/threeui-kage/) | 京都山寺五章滚动叙事 | [体验作品](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/threeui-kage) |
| [Poco Landing](./projects/poco-landing/) | 设计机构官网，含服务、作品、博客和联系页 | [浏览网站](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/poco-landing) |
| [Timer Hugo](./projects/timer-hugo/) | 企业网站主题，含服务介绍、作品展示与博客 | [浏览网站](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/timer-hugo) |
| [Pehtheme Hugo](./projects/pehtheme-hugo/) | 天文博客，含文章、分类、标签和分页 | [阅读博客](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/pehtheme-hugo) |
| [Hugo Saasify](./projects/hugo-saasify/) | SaaS 产品官网，含功能介绍、定价和多语言页面 | [浏览网站](https://acrelate.github.io/Acrelate-UI-Lab/#/preview/hugo-saasify) |

## 本地运行

使用 Node.js 22、npm 和 pnpm 10.12.1。在仓库根目录执行以下命令，首次构建需要联网下载作品依赖和 Hugo。

```bash
pnpm install --frozen-lockfile
pnpm catalog:generate
pnpm build:demos
pnpm dev:showcase
```

主站位于 [apps/showcase](./apps/showcase/)，使用 React、TypeScript 和 Vite。各作品在 [projects](./projects/) 下独立管理依赖。只改元数据时运行 `pnpm catalog:generate`，只改源码、封面内容或说明时运行 `pnpm build:demos`。新增、移除作品或更改发布状态、预览地址、封面路径时，两条命令都要执行。

## 测试与发布

```bash
pnpm test
pnpm build:showcase
```

`pnpm test` 校验作品元数据、生成目录并运行流水线和主站测试。`pnpm build:showcase` 构建已发布作品和主站，检查资源引用，最终输出到 `apps/showcase/dist/`。生成的目录、预览文件和构建产物无需提交。

提交到 `main` 后，[部署工作流](./.github/workflows/deploy.yml) 会使用 `BASE_URL=/Acrelate-UI-Lab/` 构建并发布到 GitHub Pages。新增作品时，请在该子路径下检查资源加载、站内导航、深层链接刷新和移动端布局。

## 收录原则

- **保留原版体验。** 固定上游版本，沿用原始源码、依赖和构建工具。保留页面、动画、交互、示例和文档，记录必要的适配及已知限制。
- **核实授权。** 分别确认源码、字体、图片、音视频和模型的使用及再分发权限，保留许可证、署名和第三方声明。公开仓库中的草稿同样需要遵守这些要求。
- **独立管理作品。** 每个作品在 `projects/<id>/` 中提供源码、运行说明和符合 [Schema](./schemas/project.schema.json) 的 `project.json`。仅 `published` 作品进入展示目录。
- **按运行需求部署。** 静态作品优先使用 GitHub Pages。需要服务端能力的作品可独立部署，并通过 `preview.href` 提供 HTTPS 入口。
- **保持预览隔离。** 默认使用 `isolated` 沙箱。仅在审查后按需开放权限。目标站点禁止嵌入时，设置 `preview.embed` 为 `link`，在新标签页打开。

## 开发文档

[贡献指南](./CONTRIBUTING.md) · [主站开发](./apps/showcase/README.md) · [架构说明](./docs/ARCHITECTURE.md) · [作品目录规范](./docs/PROJECT-STANDARDS.md) · [版权与授权指南](./docs/LICENSE-GUIDE.md) · [来源记录](./REFERENCES.md)

各作品及第三方素材分别适用其自身的许可证，具体条款见作品目录中的许可文件和来源说明。
