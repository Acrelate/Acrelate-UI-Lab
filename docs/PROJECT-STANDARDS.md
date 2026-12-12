# 作品目录规范

## 目录结构

每个作品独立放在 `projects/{project-id}/`：

- `project.json`（必需）
- `README.md`（必需）
- `package.json` 与 `package-lock.json`（当前流水线必需）
- `index.html`（必需）
- `src/`、`public/`、`tests/`（按需）
- `LICENSE`、`THIRD_PARTY_NOTICES`（按授权情况必需）

Published 项目必须提供 build 脚本并生成 `dist/index.html`。无运行时依赖的静态作品也应使用可复现的轻量构建脚本，而不是跳过输出检查。设置了 `preview.href` 的外部预览不在此列，见下文。

## 谁按这份规范执行

Codex、Cursor 和 zcode 在收录、构建、授权审查和发布时执行本文件与 [LICENSE-GUIDE.md](./LICENSE-GUIDE.md)。README 和 CONTRIBUTING 说明原则；这里把原则写成构建和发布步骤。两份文档不一致时，以能保留原体验、且许可允许再分发的做法为准，并先改文档再改作品。

Showcase 只读取 Catalog 和构建产物，不把 `projects/` 源码打进主站包。这不等于禁止把已授权的原项目放进 `projects/`。架构说明里的「不直接导入作品源码」指的是这条应用边界。

## 收录如何落地

先按 [LICENSE-GUIDE.md](./LICENSE-GUIDE.md) 确认可以再分发，再选一条路径。不要用自制页面代替原体验。

1. **完整网页**：把原仓库的固定提交放进 `projects/{id}/`。保留原页面、样式、交互、素材和官方构建。只做能在 `/demos/{id}/` 下打开的最少路径调整（相对 URL、`baseURL`）。不要重写一套页面，也不要用少量场景冒充完整站点。
2. **原体验依赖服务端**：cookie、Server Actions 或自有 API 是原体验的一部分时，不要拆成静态页。有真实独立部署地址后，把绝对 `https` 地址写入 `preview.href`。官方站点禁止嵌入时，`preview.embed` 设为 `link`，只提供新标签页。没有部署地址就不发布。
3. **创意交互**：优先收录，并保留原动画与交互。原素材不能再分发，或官方站点不能嵌入时，不发布程序化替代品。
4. **开发者工具**：只在有官方 Playground 或可交互 Demo 时收录，并使用那套官方站点和构建。
5. **组件库**：挑选有代表性的组件。作品本身就是官方文档站加 Playground 时，按完整网页收录整站。
6. **重复模板**：只保留有独立设计价值的一份。
7. **不能保留原体验**：不进入 Gallery，不用改编版占位。无权再分发的源码不要放进 `projects/`。

## 构建

- 已发布且没有 `preview.href` 的项目，`npm run build` 必须产出 `dist/index.html`。`build-demos` 会先删除旧 `dist/`，再执行 `npm ci` 和 `npm run build`。
- 上游若把站点写到 `_site/`、`out/` 或其他目录，`npm run build` 只做薄包装：先跑官方构建，再把完整输出复制到 `dist/`。不要重写站点生成器。
- 官方 `build` 若先把库写进 `dist/`、再把网站写到别处，同一次 `npm run build` 里必须先完成库构建和站点生成，最后用站点覆盖 `dist/`。库测试应调用库构建，避免测到被站点覆盖后的目录。
- 校验要求项目根目录有 `index.html`。原站入口在子目录时，根上的文件只说明源码位置；发布入口仍是 `dist/index.html`。
- 引入的上游仓库去掉嵌套 `.git`，由本仓库跟踪文件。
- `dist/`、`_site/`、`node_modules/` 和 Showcase 的 `public/demos/`、`public/projects/`、`catalog.json` 不提交。
- `source.upstream` 使用固定提交 URL。子路径托管用相对资源地址。不改文案、版式和交互。
- 上游解析器只认 LF、而 Windows 检出是 CRLF 时，在读取处把换行规范成 LF，不改写正文。

## 发布平台

GitHub Pages 是默认发布平台，`BASE_URL=/Acrelate-UI-Lab/`。独立部署只用于 Pages 提供不了的运行能力。

- 纯 HTML、Hugo、可静态导出的 Next，以及浏览器内的 Canvas、WebGL、Three.js，走统一 Pages。调用作品自己的构建工具，不把它改写成 Vite。
- 统一部署必须在仓库子路径下检查资源 URL、路由、刷新、字体、图片、脚本、Shader 和动态导入。只在 localhost 根路径通过不算完成。
- 必须有 Node 服务、SSR、数据库或其他 Pages 不提供的能力时，使用真实独立部署，并把地址写入 `preview.href`。UI Lab 仍提供卡片、详情、来源和授权说明。
- 能否嵌入取决于目标站点的 CSP、`X-Frame-Options` 和功能需求。不能嵌入就用 `preview.embed=link`。不要放宽 sandbox 去绕过上游安全策略。
- 静态化会使登录、API、持久化或服务端渲染失效时，改为独立部署，不删功能来迁就 Pages。

## 标为 published 之前

- 上游仓库、固定提交或版本已写入 `source.upstream`。
- 源码许可证和素材授权已按 LICENSE-GUIDE 通过。
- 用的是上游实现，不是按截图重做的仿制。
- 原页面、路由、示例、文档、动画和交互的保留范围已写在作品 README。
- 已选择 Pages 或独立部署，并写明理由。
- 子路径资源、站内导航、深层路由和移动布局已在浏览器里验证。
- 核心交互、动画、表单、Canvas 或 WebGL 已实测。
- LICENSE、版权声明、上游来源和第三方通知还在。
- 为适配 UI Lab 做的修改和已知限制写在作品 README。

## 作品类型与分类

- `ui-components`：可复用 UI 组件与界面元素。
- `saas-dashboard`：SaaS 数据面板、运营后台和管理控制台。
- `hero-sections`：产品首屏、视觉主图和交互式 Hero。
- `landing-pages`：产品官网与营销页面。
- `web-applications`：完整 Web 应用原型。
- `interactions`：滚动动画、微交互和页面转场实验。
- `creative-web`：Three.js、WebGL/GLSL、3D 场景、粒子、流体与沉浸式网页。

不要为每一种技术或视觉风格新增主分类；具体技术和风格优先放入 `tags`。

## 元数据

所有项目必须符合 [project.schema.json](../schemas/project.schema.json)，并由 Ajv 实际执行校验。

- `id` 必须与目录名一致且全仓库唯一。
- `thumbnail` 必须是项目目录内真实存在的相对路径。
- `status=draft/archived` 不进入 Catalog 和公开产物。
- `status=published` 才能进入默认展示，且不能使用 `UNLICENSED`。
- `source.repository` 指向可检查的项目源码。
- 有上游代码时，`source.upstream` 使用固定提交 URL，并在 README、REFERENCES 和许可文件中记录范围。
- `preview.trust` 与可选弹窗能力见下文。

## Preview 信任策略

### isolated

默认策略。iframe 使用 `allow-scripts`，具有 opaque origin；`allowPopups=true` 时追加 `allow-popups`。

- 不假设 `localStorage`、Cookie 或其他同源 API 可用。
- 存储失败不得阻止 Demo 渲染和基本交互。
- ES Module 资源必须允许 CORS。
- 不默认开放摄像头、麦克风、剪贴板、下载或顶层导航。

### trusted

仅用于明确审查且确需同源 API 的作品，会增加 `allow-same-origin`。同源且允许脚本时不能作为不可信代码的安全边界，必须记录选择理由。

`preview.timeoutMs` 可在 3000–60000ms 内按项目设置，默认 15000ms。

可选 `preview.href` 必须是绝对 `https` 地址。设置后，预览 iframe 和新标签页都指向该地址，`build-demos` 跳过该项目的 `npm ci` / `npm run build`，也不再要求 `dist/index.html`。`preview.embed` 默认为 `iframe`；设为 `link` 时必须同时提供 `href`，预览页只保留新标签页入口，不挂载 iframe。

## 技术栈与运行独立性

- 每个项目自行声明依赖和脚本；根目录不假设统一工具链。
- Showcase 与仓库级工具由根 `pnpm-lock.yaml` 管理；`projects/` 不属于 pnpm workspace，每个作品通过自己的 `package-lock.json` 和 `npm ci` 独立复现。
- Demo 构建先执行独立 `npm ci` 并删除旧 `dist/`，不与其他作品共享 React、TypeScript 或类型包解析。
- 可以使用 React、Vue、原生 HTML/CSS/JS、Three.js、WebGL 等合适技术。
- 构建输出和 Showcase 复制产物不得提交到 Git。
- 项目必须能够按 README 独立安装、运行、测试和构建。

## 作品质量

公开发布前至少检查：

- 页面内容和主要交互完整，不存在无目标 CTA；
- 桌面与移动端布局合理，或明确标注支持范围；
- 无明显运行时错误；
- `pnpm test` 与生产构建成功；
- 有清晰封面、项目介绍和技术栈；
- 来源、第三方代码和素材授权清楚；
- 对 WebGL、音频、存储等浏览器能力有提示和失败处理；
- 在实际浏览器中验证，而不只检查源码。

## Preview 与性能

- Gallery 使用静态封面，不同时启动多个重型场景。
- 大型 3D/Shader Demo 采用用户主动启动。
- 尊重 `prefers-reduced-motion`。
- 支持键盘操作和可见焦点状态。
- 不支持 WebGL 的环境应显示解释性提示，而不是空白画面。
- 移动端先展示画布，项目信息不得把画布推到首屏之外。
