# 架构说明

## 当前阶段

仓库为 Public，完整的信息架构（Home、Explore、Project Detail、About、Preview）、CI 和 GitHub Pages 已实现，共 7 个 Published 作品。SaaS Dashboard、Interactions 与 Web Applications 仍空。真实设备与读屏器验证、以及与 Acrelate 官网的整合仍属于后续工作。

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

路由使用 HashRouter，无需为 GitHub Pages 额外提供 404 回退：

| 路由 | 页面 | 加载方式 |
| --- | --- | --- |
| `/` | Home：精选作品、分类索引行、探索入口 | 首屏 |
| `/explore` | 全量索引，筛选条件写入 URL | 按路由分包 |
| `/projects/:id` | Project Detail：元数据、README、相关作品 | 按路由分包 |
| `/about` | 使命、收录与授权方法、统计 | 按路由分包 |
| `/preview/:id` | 独立 Preview | 首屏 |
| 其他 | 404 | 首屏 |

Showcase 只消费 Catalog，不直接导入作品源码。Project Detail 只展示有元数据或项目文档依据的信息：README 来自发布目录中的原始 Markdown，渲染前净化并把相对链接解析到 `/projects/<id>/`。

### 动线与入口

- 首页精选区与 Home / Explore 的卡片主体进入 Project Detail；Live Preview 是同一张卡片上并列的第二个入口。链接之间不互相嵌套（嵌套的 `<a>` 是无效 HTML，键盘与读屏器也无法分别到达）。
- 精选区用 “View study” 的 `::after` 铺满整块图文作为点击层，Live Preview 以 `position: relative; z-index: 1` 抬在其上。
- 横排与紧凑卡片用 `flex-wrap` 决定 Live Preview 的位置：主体放得下（约 704px）时在行尾，否则换到下一行右对齐。基准用像素而非 rem，避免流式根字号让阈值随视口漂移。
- Project Detail 是索引页的首要去向，`App.tsx` 在浏览器空闲时预取它的分包（`lib/idle.ts`，无 `requestIdleCallback` 时退化为延时）。

### 目录约定

```text
apps/showcase/src/
├── lib/          # 纯逻辑：catalog 查询、README 渲染、探索状态、路由滚动管理、空闲调度
├── i18n/         # 双语字典与 Context（zh 为键的唯一定义处，en 逐键覆盖）
├── hooks/        # usePageMeta、usePageReady、useRevealOnScroll
├── components/   # 页面外壳（SiteNav / SiteFooter / SkipLink）与 Gallery、Preview
├── pages/        # Explore、Project Detail、About
└── styles/       # 各页面样式；共用令牌与 primitives 在 index.css
```

### 路由滚动与焦点

路由器只为它自己创建的历史条目分配唯一 key；首次加载和用户手动输入的地址 key 恒为 `default`。`lib/navigation.ts` 给这类条目写入独立标记后再记录滚动位置，因此：

- 进入新路径（含手动输入的地址）回到顶部，页面挂载后把焦点移到主内容。
- 前进 / 后退恢复离开该条目时的位置。
- 原地替换（筛选条件写入 URL）不改变滚动位置与焦点。

## 边界原则

- `projects/`：作品独立维护源码、依赖、README、LICENSE 和资源。
- `apps/showcase/`：只负责索引、展示与 Preview 外壳。
- `schemas/`：定义元数据、来源和 Preview 信任策略。
- `scripts/`：仓库级校验、Catalog、Demo 构建和产物验证。
- `packages/`：没有真实复用需求时不创建。
- 生成物必须被 `.gitignore` 排除，并在每次 Demo 构建前清理。

## Preview 约束

- 默认 `isolated` sandbox 只开放 `allow-scripts`，弹窗等能力按项目声明。iframe 的 `allow` 包含 `fullscreen` 和 `unload`：Chrome 默认禁止跨源 iframe 注册 `unload`，jQuery 1.12 会注册它，不委托这项权限时控制台会报 Permissions policy violation。
- `trusted` 会增加 `allow-same-origin`，不能被视为不可信代码的安全边界。
- 同源模块脚本在 opaque origin 下需要 CORS；Demo 不得假设 localStorage 一定可用。
- 状态模型为 `idle / loading / loaded / error`；项目 ID 改变时重置，Retry 创建新的 iframe 加载周期。
- 视口按钮暴露 `aria-pressed`，加载与错误状态可被辅助技术感知。
- 全屏失败显示说明，不再静默吞掉异常。
- 移动端先显示画布，再显示项目信息；固定视口宽度必须受容器最大宽度约束。
- Gallery 与 Preview 都提供可见焦点和 reduced-motion 行为。
- 所有内容页提供跳到主内容的 skip link；README 内的页内锚点不改写 `location.hash`，避免被 HashRouter 当作路由跳转。
- 分享摘要：`index.html` 内置站点级 Open Graph 标签；`usePageMeta` 在路由切换时更新标题与摘要，不执行脚本的爬虫看不到逐路由内容。

## 测试与部署

- 根目录 `pnpm test` 运行公共 CLI/产物测试和 Showcase 测试。
- Showcase 测试覆盖 Preview 的加载状态机与 sandbox、路由滚动管理、Catalog 查询、README 渲染、探索状态与页面筛选，以及卡片 / 精选区 / 首页 / 探索页的详情与 Live Preview 双入口。
- `verify-build.mjs` 阻止额外 Draft 目录、缺失入口、缺失 HTML/CSS/静态 JS import 资源和错误 Git Bash base 路径进入发布产物；动态运行时请求仍需浏览器验证。
- CI 在构建前运行测试。
- Pages 写权限只授予部署 job，构建 job 仅有只读权限。
- 每次发布仍需进行实际浏览器验证；成功构建不等于视觉或交互验收。

## 后续阶段

1. 增加不同类别、来源与授权清晰的优秀作品（原创为主，可引入固定上游提交的 MIT 来源），填补为空的分类。
2. 在真实设备、Safari / Firefox 与读屏器上验证布局、动效和焦点管理。
3. 完善错误路径与性能验证。
4. 再单独处理 Acrelate 官网与 UI Lab 的双向整合，不引入 CMS 或自动同步设施。
