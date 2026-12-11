# Acrelate UI Lab

> 精选网页 UI 设计、SaaS 界面与创意交互体验作品集。

Acrelate UI Lab 是 Acrelate 组织用于整理、制作和展示网页界面与创意 Web 作品的项目库。项目关注 UI 设计、SaaS 页面、Landing Page、交互实验、Three.js 与 WebGL 等方向。

当前仓库处于基础架构整理阶段。现阶段保留一个完整示例项目，其余旧 Demo 已从当前工作树清理。统一 Gallery、作品目录自动发现、预览框架和自动部署将在后续阶段逐步建设。

## 当前状态

- **保留项目**：[居心 · HOMELINK](./projects/interactive-home-homelink/)（授权待核，暂为 `draft`）。
- **原创示例项目**：[Hello Hero](./projects/hello-hero/)（已 `published`，用于验证 Showcase）。
- **项目清单规范**：已建立 `project.json` 与 JSON Schema。
- **自动 Catalog**：提供基础生成脚本。
- **统一 Showcase**：已实现 Gallery + Preview 最小闭环（`apps/showcase`）。
- **独立预览**：通过 iframe 加载各项目构建产物（`apps/showcase/public/demos/`）。
- **自动部署**：尚未实现（Phase 3，需确认 GitHub Pages 条件）。

## 仓库结构

```text
Acrelate-UI-Lab/
├── apps/
│   └── showcase/             # Gallery 与 Preview 主站（后续实现）
├── projects/
│   └── interactive-home-homelink/
│       ├── project.json      # 作品元数据
│       ├── README.md
│       ├── package.json
│       ├── public/
│       ├── src/
│       └── tests/
├── packages/                 # 仅在出现真实共享需求时增加
├── schemas/
│   └── project.schema.json
├── scripts/
│   ├── validate-projects.mjs
│   └── generate-catalog.mjs
├── docs/
│   ├── ARCHITECTURE.md
│   ├── PROJECT-STANDARDS.md
│   └── LICENSE-GUIDE.md
├── CONTRIBUTING.md
├── REFERENCES.md
├── package.json
└── pnpm-workspace.yaml
```

## 快速开始

当前作品是独立子项目，进入项目目录运行：

```bash
cd projects/interactive-home-homelink
npm install
npm run dev
```

构建和测试：

```bash
npm run build
npm test
```

仓库根目录的项目元数据检查与 Catalog 生成脚本：

```bash
pnpm validate:projects
pnpm catalog:generate
```

启动 Showcase（会自动把各项目构建产物放到 `apps/showcase/public/demos/`）：

```bash
pnpm build:demos
pnpm dev:showcase
```

生产构建 Showcase：

```bash
pnpm build:showcase
```

生成的 Catalog 位于 `apps/showcase/src/generated/catalog.json`。它是构建产物，不应手动编辑。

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
2. **主站统一**：Showcase 只负责索引、展示和预览，不直接耦合各作品源码。
3. **元数据驱动**：作品信息由项目目录中的 `project.json` 提供。
4. **按需抽象**：不为了目录完整而提前创建共享包或复杂工具链。
5. **来源可追溯**：记录参考项目、第三方代码、图片、字体、模型和其他素材的来源与授权。
6. **不虚报完成度**：规划中的能力只有在代码和实际运行验证完成后，才标记为已实现。

## 开发文档

- [贡献指南](./CONTRIBUTING.md)
- [参考来源](./REFERENCES.md)
- [架构说明](./docs/ARCHITECTURE.md)
- [作品目录规范](./docs/PROJECT-STANDARDS.md)
- [版权与授权指南](./docs/LICENSE-GUIDE.md)
- [参考网站分析与应用方案](./docs/REFERENCE-ANALYSIS.md)

## 版权与许可证

仓库中保留的作品包含第三方参考实现。根目录许可证不能自动覆盖各作品中的第三方代码与素材。在逐项核查完成前，不应将整个仓库理解为统一采用某一种开源许可证。

详见 [版权与授权指南](./docs/LICENSE-GUIDE.md)。

---

<p align="center">
  <sub>Built and curated by <a href="https://github.com/Acrelate">Acrelate</a>.</sub>
</p>
