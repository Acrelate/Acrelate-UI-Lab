# 作品目录规范

## 目录结构

每个作品独立放在 `projects/{project-id}/`：

- `project.json`（必需）
- `README.md`（必需）
- `package.json` 与 `package-lock.json`（当前流水线必需）
- `index.html`（必需）
- `src/`、`public/`、`tests/`（按需）
- `LICENSE`、`THIRD_PARTY_NOTICES`（按授权情况必需）

Published 项目必须提供 build 脚本并生成 `dist/index.html`。无运行时依赖的静态作品也应使用可复现的轻量构建脚本，而不是跳过输出检查。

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
