# Acrelate UI Lab

> 精选网页 UI 设计、SaaS 界面与创意交互体验作品集。

Acrelate UI Lab 是 Acrelate 的网页界面与创意 Web 实验室。作品保持独立源码、依赖和运行方式，统一 Showcase 负责发现、说明和预览，不直接导入作品源码。

线上地址：https://acrelate.github.io/Acrelate-UI-Lab/

## 当前状态

| 作品 | 状态 | 授权与用途 |
| --- | --- | --- |
| [Background Paths Hero](./projects/background-paths-hero/) | `published` / Featured | MIT；基于固定 kokonutUI 上游提交的改编研究 |
| [Hello Hero](./projects/hello-hero/) | `published` | MIT-0；原创响应式 Hero 示例 |
| [Shader Mate](./projects/shadermate-demo/) | `published` | MIT；基于 ShaderMate（MIT，固定上游提交）的原创 shader 场景演示 |
| [ThreeUI Selected](./projects/threeui-demo/) | `published` | MIT；ThreeUI Community（MIT，固定上游提交）组件精选改编 |
| [Poco Landing](./projects/poco-landing/) | `published` | MIT；Poco HTML 提交 `4394cbe` 的完整站点，与线上演示同一套页面、样式和脚本 |
| [Timer Hugo](./projects/timer-hugo/) | `published` | MIT；Timer Hugo 提交 `b34f1ca` 的主题与 exampleSite，演示图已换成 Unsplash 许可图片 |

当前 Gallery 有两个 Hero 作品、一个 Creative/3D shader 演示、一个组件精选演示和两份落地页。SaaS、Dashboard、Web 应用和 Interactions 仍空。`rishabdesigns/vive` 经评估因其自定义限制性许可证（禁止复制与再发布代码）不收录，仅作为设计研究参考。

已实现：

- React + TypeScript + Vite 的 Gallery 与独立 Preview。
- 暖白编辑式 Home / Featured 视觉切片，使用 Geist、Inter、JetBrains Mono 品牌字体；OFL 许可随站点发布。
- `project.json` + JSON Schema（Ajv）+ 文件系统校验。
- 自动 Catalog、按发布状态筛选的 Demo 构建、最终 `dist` 完整性校验。
- Preview 的桌面/平板/移动容器、全屏、新标签页、源码与上游来源链接。
- Preview 的加载状态重置、超时错误、重试、显式 iframe sandbox 和移动布局。
- CI 回归测试与 GitHub Pages 部署。
- 完整信息架构：首页（精选 + 分类索引行）、`/explore`、`/projects/:id`、`/about`、`/preview/:id`；新页面按路由分包。
- 统一动线「索引 → 详情 → 预览」：首页与探索页的卡片主体、精选区都进入作品详情，Live Preview 作为并列的第二个入口保留在卡片上；详情页分包在浏览器空闲时预取。
- Explore 的分类 / 主题 / 标签 / 搜索 / 排序 / 视图筛选全部写入 URL，可分享、刷新后保留；窄屏下标签筛选默认收起。
- Project Detail 展示元数据、来源、相关作品，并渲染作品 README（净化后注入，相对链接解析到发布目录）。
- 中英双语：导航、筛选、按钮等功能性文案可切换并记住偏好；版式小标保持品牌固定的英文。
- 路由切换的滚动恢复与焦点管理、跳到主内容的 skip link、页面过渡与滚动浮现动效（均尊重 reduced-motion）。
- 分享摘要：`index.html` 内置站点级 Open Graph 标签与封面图，页面标题与摘要在路由切换时同步更新。

尚未完成，不在本文中提前标记：

- 内容多样性：已发布作品 6 个。Landing Pages 已有两份改编；SaaS、Dashboard、Web 应用和 Interactions 仍空。
- 逐路由的分享摘要：站点使用 HashRouter，不执行脚本的爬虫只能看到站点级摘要。
- 真实设备、Safari / Firefox 与读屏器的实测；动效与布局目前只在桌面版 Chromium 的多种视口宽度下验证过。

## 仓库结构

```text
Acrelate-UI-Lab/
├── apps/showcase/             # Home + Explore + Project Detail + About + Preview 主站
├── projects/                  # 独立作品源码与 project.json
├── schemas/project.schema.json
├── scripts/
│   ├── validate-projects.mjs  # Schema + 文件系统校验
│   ├── generate-catalog.mjs
│   ├── build-demos.mjs        # 只构建 published 作品
│   └── verify-build.mjs       # 发布目录与本地资源完整性
├── tests/                     # 公共 CLI 与构建产物回归测试
├── docs/
├── .github/workflows/
└── CONTRIBUTING.md
```

## 快速开始

安装 Showcase 与仓库级工具的 workspace 依赖（`projects/` 保持独立）：

```bash
pnpm install
```

`projects/` 不属于 pnpm workspace。`build:demos` 和作品测试使用各作品自己的 `package-lock.json` 执行 `npm ci`，确保 React、TypeScript 与类型包版本互不污染，也不会与根目录安装重复。

校验、测试和生产构建：

```bash
pnpm validate:projects
pnpm test
pnpm build:showcase
```

本地开发 Showcase：

```bash
pnpm build:demos
pnpm dev:showcase
```

`catalog.json`、`public/demos/`、`public/projects/` 和各项目 `dist/` 都是生成物，不应手工编辑或提交。

GitHub Pages 工作流使用 `BASE_URL=/Acrelate-UI-Lab/`。在 Windows 本机需要复现同一 base 时，可使用原生命令环境：

```bat
cmd /d /c "set BASE_URL=/Acrelate-UI-Lab/&& pnpm build:showcase"
```

## Preview 安全与可靠性

- `preview.trust=isolated`：默认 `allow-scripts`，使用 opaque origin，不授予同源存储访问。
- `preview.trust=trusted`：仅用于明确审查且确需同源 API 的作品，会增加 `allow-same-origin`。
- `allowPopups` 按作品单独开启；摄像头、麦克风、剪贴板和顶层导航不默认开放。
- isolated Demo 应将存储视为可选能力，在不可用时提供内存降级。
- sandbox 中的 ES Module 需要 CORS；GitHub Pages 已提供相应响应头，本地 Vite dev/preview 也已配置。
- 重型 Creative Web 作品由用户主动启动；加载超时后可重试或打开独立 Demo URL。
- Project Detail 渲染作品 README 前一律经 DOMPurify 净化；README 内的相对链接按发布目录解析，缺失的本地引用由 `verify-build` 在构建期拦截。

## 项目收录方向

| 分类 | 内容 |
| --- | --- |
| UI Components | 按钮、卡片、表格、导航、表单 |
| SaaS Dashboard | 数据分析、运营后台、管理控制台 |
| Hero Sections | 产品首屏、视觉主图、交互式 Hero |
| Landing Pages | 产品官网与营销页面 |
| Web Applications | 完整 Web 应用原型 |
| Interactions | 滚动动画、微交互、页面转场 |
| Creative Web | Three.js、WebGL、3D 场景与实验 |

## 设计原则

1. **作品独立**：每个作品有自己的源码、依赖和运行说明。
2. **主站统一**：Showcase 只消费 Catalog 和构建产物。
3. **元数据驱动**：作品信息来自 `project.json`，Catalog 不可手改。
4. **按需抽象**：不提前创建共享包、CMS 或复杂同步设施。
5. **来源可追溯**：记录第三方代码、图片、字体、模型和其他素材的来源与授权。
6. **不虚报完成度**：只有经过实际验证的能力才标记完成。

## 开发文档

- [贡献指南](./CONTRIBUTING.md)
- [架构说明](./docs/ARCHITECTURE.md)
- [作品目录规范](./docs/PROJECT-STANDARDS.md)
- [版权与授权指南](./docs/LICENSE-GUIDE.md)
- [参考来源](./REFERENCES.md)
- [参考网站分析](./docs/REFERENCE-ANALYSIS.md)

## 版权与许可证

仓库不是对所有作品统一授权。每个作品及第三方素材分别适用自己的许可证与来源记录；Draft 状态也不是私有访问控制，公开仓库中不得提交秘密或无权公开的内容。

---

<p align="center">
  <sub>Built and curated by <a href="https://acrelate.github.io/">Acrelate</a>.</sub>
</p>
