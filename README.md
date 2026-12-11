# Acrelate UI Lab

> 一个持续整理与展示高质量网页界面、交互实验和创意 Web 作品的开源项目库。
>
> A curated collection of web interfaces, UI experiments, and creative web experiences.

**Acrelate UI Lab** 致力于收集、实现和展示具有参考价值的网页设计与前端交互作品，涵盖 SaaS 界面、Landing Page、UI 组件、3D Web、滚动叙事和创意交互等方向。

项目希望逐步形成一套清晰、可持续扩展的作品管理方式：每个作品保持相对独立，统一展示入口负责浏览、分类、预览和源码导航。

> **项目状态：建设规划阶段。** 当前仓库主要保留早期 Three.js 实验与独立 Demo。统一 Gallery、项目清单自动生成、独立预览框架和 GitHub Pages 自动发布仍属于后续建设目标，尚不能视为已交付功能。

---

## 项目目标

- **收集与策展**：整理有价值的 UI、网页设计和交互参考，记录来源与实现方式。
- **独立实现**：以独立 Demo 的形式验证设计思路和前端技术，不强制所有作品使用同一框架。
- **统一展示**：逐步建设作品画廊，支持分类浏览、关键词搜索和精选作品展示。
- **独立预览**：为每个作品提供可单独访问的预览页面，并支持在统一预览框架中体验。
- **源码可追溯**：提供作品说明、技术栈、参考来源、素材归属和许可证信息。
- **开放协作**：在明确的质量与版权规则下，逐步支持外部贡献。

## 作品范围

项目计划收录以下类型的作品：

| 分类 | 内容示例 |
| --- | --- |
| UI Components | 按钮、卡片、表格、导航、表单等界面组件 |
| SaaS Dashboard | 数据分析、运营后台、管理控制台 |
| Hero Sections | 产品首屏、视觉主图、交互式 Hero |
| Landing Pages | 产品官网、营销页面、产品介绍页 |
| Web Applications | 具有完整交互流程的 Web 应用原型 |
| Interactions | 滚动动画、微交互、页面转场 |
| Creative Web | Three.js、WebGL、3D 场景和实验性网页 |

分类以实际作品为准。初期保持少量稳定分类，避免过度拆分。

## 当前仓库内容

目前仓库以 Three.js 实验、创意原型和技术验证为主，包含以下方向：

### 应用与交互

| Demo | 说明 | 参考 |
| --- | --- | --- |
| [interactive-home-homelink](./interactive-home-homelink/) | 交互式 3D 智能家居场景 | — |
| [portfolio-folio-style](./portfolio-folio-style/) | Folio 2025 架构与交互练习 | [brunosimon/folio-2025](https://github.com/brunosimon/folio-2025) |
| [scroll-product-hero](./scroll-product-hero/) | 滚动驱动的 3D 产品 Hero | [awwwards-adidas](https://github.com/Ali-Sanati/awwwards-adidas) |
| [portfolio-cyber-city](./portfolio-cyber-city/) | 赛博城市风格作品集实验 | — |

### Three.js 与视觉实验

| Demo | 说明 | 参考 |
| --- | --- | --- |
| [particle-waves](./particle-waves/) | 粒子波浪场 | [three.js example](https://threejs.org/examples/#webgl_points_waves) |
| [postprocessing-bloom](./postprocessing-bloom/) | 后期辉光效果 | [three.js example](https://threejs.org/examples/#webgl_postprocessing_unreal_bloom) |
| [sketch-flow-field](./sketch-flow-field/) | 创意粒子流场 | [ykob/sketch-threejs](https://github.com/ykob/sketch-threejs) |

### 游戏与模型展示

| Demo | 说明 |
| --- | --- |
| [game-plane-rings](./game-plane-rings/) | 第三人称穿环玩法原型 |
| [game-spaceship-shooter](./game-spaceship-shooter/) | 俯视角太空射击原型 |
| [model-train-showcase](./model-train-showcase/) | 蒸汽机车与车厢展示 |
| [model-anime-chibi](./model-anime-chibi/) | Q 版动漫比例模型展示 |
| [gltf-viewer](./gltf-viewer/) | glTF 模型加载与查看 |

更多上游参考与本地 Demo 的对应关系见 [REFERENCES.md](./REFERENCES.md)。

> 上述内容是仓库当前已有的实验项目，不代表统一作品画廊和在线预览系统已经完成。后续会逐步整理、筛选并迁移到正式作品目录规范中。

## 目标展示体验

统一展示站计划采用 **Gallery + Independent Preview** 的组合模式。

### Gallery

- 网格化展示作品封面、名称、简介和技术栈。
- 按作品类别、技术栈和标签筛选。
- 支持关键词搜索与精选作品展示。
- 每个作品提供预览和源码入口。

### Independent Preview

- 通过统一预览页面加载独立 Demo。
- 支持桌面、平板和手机视口尺寸切换。
- 支持全屏和新标签页打开。
- 支持查看项目说明、技术栈、参考来源和源码。
- 支持切换上一个或下一个作品。

### 项目独立性

每个 Demo 保留独立的源码、依赖声明和构建配置。作品可以根据实际需要选择 React、Vue、原生 HTML/CSS、Three.js 或其他适合的技术，不要求统一成同一种框架。

统一展示站与作品运行环境通过静态构建产物和 iframe 预览进行衔接，避免不同作品之间的 DOM、CSS 和 JavaScript 相互干扰。

## 计划技术架构

| 层级 | 规划方案 | 职责 |
| --- | --- | --- |
| Showcase | React + Vite + TypeScript | Gallery、搜索、筛选、预览框架 |
| Workspace | pnpm Workspaces | 管理主站、作品和共享包 |
| Project Metadata | 每个作品的 `project.json` | 描述作品信息与展示配置 |
| Catalog | 构建时自动生成 JSON | 为 Gallery 提供统一索引 |
| Demo Runtime | 独立静态构建 + iframe | 隔离并预览不同作品 |
| Automation | GitHub Actions | 校验、构建、汇总与部署 |
| Hosting | GitHub Pages | 托管静态展示站和 Demo |

以上为目标架构，不表示相关目录、脚本和工作流已经全部实现。详细设计与验收要求以项目 Issue 和后续架构文档为准。

## 本地运行

当前仓库的 Demo 以独立子项目为主。进入对应目录，按照该 Demo 的 README 操作。

通常可以使用：

```bash
cd <demo-directory>
npm install
npm run dev
```

构建命令：

```bash
npm run build
```

不同 Demo 的依赖和脚本可能不同，请以各自目录中的 `package.json` 和 README 为准。当前阶段不要假设仓库根目录已经提供统一的 Workspace 安装或构建命令。

## 项目规范与贡献

在统一项目清单机制落地前，新增或调整 Demo 时请遵循：

1. 每个作品放在独立目录，避免不必要的跨项目依赖。
2. 为作品提供简要 README，说明目标、运行方式和技术栈。
3. 记录参考项目、设计来源、第三方代码和素材来源。
4. 明确代码、字体、图片、模型、音频等资源的许可证，不默认第三方资源可自由使用。
5. 提交前至少完成本地运行和生产构建检查。
6. 不提交密钥、个人凭证、构建缓存或不必要的大型生成文件。

完整贡献规范见 [CONTRIBUTING.md](./CONTRIBUTING.md)。参考项目索引见 [REFERENCES.md](./REFERENCES.md)。

## 版权与许可证

本仓库包含不同来源、不同阶段的实验内容。**在根目录许可证和逐项目授权核查完成前，不应将整个仓库理解为已统一采用某一种开源许可证。**

- 原创代码应明确其拟采用的许可证。
- 引用或移植第三方代码时，遵守上游许可证并保留要求的版权声明。
- 图片、字体、模型、音频和其他素材应单独核实授权。
- 仅有参考链接不代表获得复制、再发布或商业使用许可。
- 对授权不明确的内容，应先核实或替换，再纳入公开发布版本。

## Roadmap

- [ ] 整理仓库现有 Demo，核实项目状态、来源和授权。
- [ ] 建立 Showcase 主站基础结构。
- [ ] 定义并校验项目元数据 Schema。
- [ ] 实现项目扫描与 Catalog 自动生成。
- [ ] 实现 Gallery 搜索、分类和精选展示。
- [ ] 实现统一 Preview 与独立 Demo 访问。
- [ ] 建立统一构建、产物汇总和输出检查。
- [ ] 建立 GitHub Actions CI 与 GitHub Pages 部署。
- [ ] 完善开源贡献流程与项目级许可证记录。

## 相关链接

- **Repository**: [Acrelate/Acrelate-UI-Lab](https://github.com/Acrelate/Acrelate-UI-Lab)
- **Organization**: [Acrelate](https://github.com/Acrelate)
- **Contribution Guide**: [CONTRIBUTING.md](./CONTRIBUTING.md)
- **References**: [REFERENCES.md](./REFERENCES.md)
- **Issues**: [项目任务与问题](https://github.com/Acrelate/Acrelate-UI-Lab/issues)

---

<p align="center">
  <sub>Built and curated by <a href="https://github.com/Acrelate">Acrelate</a>.</sub>
</p>
