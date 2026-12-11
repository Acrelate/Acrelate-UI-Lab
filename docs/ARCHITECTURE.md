# 架构说明

## 当前阶段

仓库为 Public，Gallery + Independent Preview、CI 和 GitHub Pages 已实现。当前内容只有两个 Published Hero；独立 Explore、Project Detail、About 和更完整的视觉重设计仍属于后续工作。

## 产品定位

Acrelate UI Lab 是以独立作品为核心的网页 UI 与创意交互实验室，涵盖 UI 组件、SaaS 界面、Hero、Landing Page、Web 应用和 Creative Web。

## 当前数据与构建链路

```text
project.json
  → Ajv JSON Schema + 文件系统校验
  → 生成 published Catalog
  → Showcase workspace 安装；published Demo 独立 npm ci
  → 仅构建 published Demo（先清理各项目旧 dist）
  → Showcase TypeScript / Vite 构建
  → 校验 dist 项目集合、入口、HTML/CSS/静态 JS import 与 Markdown 本地链接
  → GitHub Pages
```

`draft` 和 `archived` 不进入 Catalog，也不复制到 `public/demos/`、`public/projects/` 或最终 Pages 产物。`UNLICENSED` 不能被标记为 `published`。

## 三个核心部分

### 1. UI Components Lab

收录可复用或可配置的界面组件和交互动效。组件作品提供 Live Preview、源码、真实操作和必要的参数或状态说明。

### 2. Creative Web Lab

收录 Three.js、WebGL/GLSL、粒子、流体和沉浸式网页实验。重型实验采用独立项目、静态 Gallery 封面和用户主动启动，不在列表中同时运行。

### 3. Showcase Gallery

当前路由为 Gallery、`/preview/:id` 和 404。Showcase 消费 Catalog，不直接导入作品源码。未来的 Project Detail 只展示有元数据或项目文档依据的信息。

## 边界原则

- `projects/`：作品独立维护源码、依赖、README、LICENSE 和资源。
- `apps/showcase/`：只负责索引、展示与 Preview 外壳。
- `schemas/`：定义元数据、来源和 Preview 信任策略。
- `scripts/`：仓库级校验、Catalog、Demo 构建和产物验证。
- `packages/`：没有真实复用需求时不创建。
- 生成物必须被 `.gitignore` 排除，并在每次 Demo 构建前清理。

## Preview 约束

- 默认 `isolated` sandbox 只开放 `allow-scripts`，弹窗等能力按项目声明。
- `trusted` 会增加 `allow-same-origin`，不能被视为不可信代码的安全边界。
- 同源模块脚本在 opaque origin 下需要 CORS；Demo 不得假设 localStorage 一定可用。
- 状态模型为 `idle / loading / loaded / error`；项目 ID 改变时重置，Retry 创建新的 iframe 加载周期。
- 视口按钮暴露 `aria-pressed`，加载与错误状态可被辅助技术感知。
- 全屏失败显示说明，不再静默吞掉异常。
- 移动端先显示画布，再显示项目信息；固定视口宽度必须受容器最大宽度约束。
- Gallery 与 Preview 都提供可见焦点和 reduced-motion 行为。

## 测试与部署

- 根目录 `pnpm test` 运行公共 CLI/产物测试、Showcase 组件测试和 HOMELINK 单元测试。
- `verify-build.mjs` 阻止额外 Draft 目录、缺失入口、缺失 HTML/CSS/静态 JS import 资源和错误 Git Bash base 路径进入发布产物；动态运行时请求仍需浏览器验证。
- CI 在构建前运行测试。
- Pages 写权限只授予部署 job，构建 job 仅有只读权限。
- 每次发布仍需进行实际浏览器验证；成功构建不等于视觉或交互验收。

## 后续阶段

1. 首个 Home / Featured 视觉切片已实现，等待视觉评审。
2. 评审通过后实现 Explore、Project Detail、About 和 Footer 的完整信息架构。
3. 增加不同类别、来源与授权清晰的优秀作品。
4. 完善错误路径、真实设备、性能和可访问性验证。
5. 再单独处理 Acrelate 官网与 UI Lab 的双向整合，不引入 CMS 或自动同步设施。
