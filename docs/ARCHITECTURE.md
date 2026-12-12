# 架构与发布流程

[Showcase](../apps/showcase/) 负责展示目录、详情和预览。每个作品在 [projects](../projects/) 内独立维护。主站读取生成的目录和静态文件，作品的运行依赖由各自的构建工具打包。

## 从作品源码到 Pages

根目录的 `pnpm install --frozen-lockfile` 安装主站和仓库工具。`pnpm build:showcase` 按以下顺序执行。

| 阶段 | 输入与操作 | 输出 |
| --- | --- | --- |
| [校验](../scripts/validate-projects.mjs) | 用 Ajv 检查所有项目的元数据，再检查目录名、必需文件、封面和预览配置 | 逐项目报告，任一错误会中止构建 |
| [目录](../scripts/generate-catalog.mjs) | 筛选 `published`，优先排列精选作品，其余按标题排序，生成作品和封面路径 | `apps/showcase/src/generated/catalog.json` |
| [作品](../scripts/build-demos.mjs) | 清空主站旧的作品发布目录，按项目构建并复制站点和说明文件 | `apps/showcase/public/demos/` 和 `public/projects/` |
| [主站](../apps/showcase/package.json) | TypeScript 类型检查和 Vite 构建 | `apps/showcase/dist/` |
| [产物校验](../scripts/verify-build.mjs) | 对照目录检查发布范围、入口、封面、说明文件及本地引用 | 可上传的静态站点 |

`draft` 和 `archived` 参与元数据校验，后续阶段跳过。设置 `preview.href` 的已发布作品仍进入目录并发布说明文件，但跳过本地作品安装和构建。

## 路由与资源路径

[主站路由](../apps/showcase/src/App.tsx) 使用 HashRouter。以 Pehtheme 为例，同一作品有以下三个入口。

| 相对站点根目录的路径 | 用途 |
| --- | --- |
| `#/projects/pehtheme-hugo` | 作品详情、来源、README 和相关作品 |
| `#/preview/pehtheme-hugo` | 带视口切换和加载状态的预览页 |
| `demos/pehtheme-hugo/index.html` | Hugo 生成的独立网站 |

主站通过 [catalog.ts](../apps/showcase/src/lib/catalog.ts) 拼接 Vite 的 `BASE_URL`。作品内部自行处理资源地址、导航和深层链接。GitHub Pages 的站点根目录为 `/Acrelate-UI-Lab/`，主站的哈希路由不会处理作品内部的刷新请求。

详情页从 `projects/<id>/README.md` 读取 Markdown，通过 marked 解析并用 DOMPurify 净化。相对资源指向作品发布目录。页内锚点由详情页处理，避免覆盖主站路由。

## 预览与加载

- 首页和探索页使用静态封面。详情、探索和关于页面按路由加载，主站在空闲时预取详情页。
- [Preview](../apps/showcase/src/components/Preview.tsx) 根据元数据选择本地入口或外部地址。`creative-web` 作品等待用户点击后加载。`embed: "link"` 仅显示独立打开入口。
- 载入时显示进度，超时可重试。切换作品或重试会重建加载周期。iframe 的加载事件无法证明内部交互正常，仍需浏览器验收。
- 沙箱权限和跨域要求见[作品目录规范](./PROJECT-STANDARDS.md#预览配置)。[Vite 配置](../apps/showcase/vite.config.ts) 为本地开发与预览启用 CORS，并处理静态作品的目录入口。

## 测试与部署

`pnpm test` 先校验项目并生成目录，再运行 [Node 流水线测试](../tests/) 和 [Showcase 测试](../apps/showcase/README.md)。作品自身的测试需在对应目录单独运行。

产物校验从主站和本地作品入口开始，检查 HTML、CSS、README 引用和 JavaScript 中的静态导入、字面量动态导入及可解析的 `new URL`。它不遍历所有子页面，也无法验证运行时生成的地址、第三方服务或视觉效果。

[CI](../.github/workflows/ci.yml) 检查目标分支为 `main` 的拉取请求。[Pages 工作流](../.github/workflows/deploy.yml) 在推送到 `main` 后重新测试、构建并上传 `apps/showcase/dist/`。只有部署任务获得 Pages 写入和身份令牌权限。两条工作流均支持手动触发。
