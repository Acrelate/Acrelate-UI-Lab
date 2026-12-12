# Showcase 开发说明

主站使用 React、TypeScript、Vite 和 React Router。作品数据由根目录脚本生成，应用不直接引用 `projects/` 的源码或依赖。

## 开发与验证

在仓库根目录按[本地运行说明](../../README.md#本地运行)准备 Catalog 和作品文件，运行 `pnpm dev:showcase`。编辑主站代码时使用 Vite 热更新。

| 改动 | 在仓库根目录执行 |
| --- | --- |
| 标题、标签、分类、排序或预览参数 | `pnpm catalog:generate` |
| 作品源码、README、授权文件或封面内容 | `pnpm build:demos` |
| 新增、移除、改名、变更封面路径、预览地址或发布状态 | 先运行 `pnpm catalog:generate`，再运行 `pnpm build:demos` |
| 主站组件、页面和逻辑 | `pnpm test:showcase` 和 `pnpm --filter ./apps/showcase exec tsc --noEmit` |
| 完整发布检查 | `pnpm test` 和 `pnpm build:showcase` |

## 页面和代码入口

| 入口 | 维护内容 |
| --- | --- |
| [App.tsx](./src/App.tsx) | HashRouter、路由分包、空闲预取和滚动恢复 |
| [Gallery](./src/components/Gallery.tsx) | 首页精选、分类索引和探索入口 |
| [ExplorePage](./src/pages/ExplorePage.tsx) | 分类、主题、标签、搜索、排序与视图，筛选状态写入 URL |
| [ProjectDetailPage](./src/pages/ProjectDetailPage.tsx) | 元数据、来源、相关作品和 README |
| [Preview](./src/components/Preview.tsx) | 预览沙箱、视口、全屏、新标签页、加载与重试 |
| [AboutPage](./src/pages/AboutPage.tsx) | 收录说明与目录统计 |
| [lib](./src/lib/) | 目录查询、README 渲染、探索状态、导航与动效 |
| [i18n](./src/i18n/index.tsx) | 中英文文案与语言偏好 |

## 调试预览

- 作品不在目录中时，检查 `status` 和 `src/generated/catalog.json`，重新生成目录。不要直接修改生成物。
- 封面或说明缺失时，检查 `public/projects/<id>/`；本地预览入口位于 `public/demos/<id>/index.html`。两者由同一构建脚本生成。
- 外部预览优先使用 `preview.href`。仅链接模式不会挂载 iframe，创意网页类作品等待用户主动启动。
- 独立打开正常但隔离预览空白时，检查模块请求的 CORS 响应头和存储访问错误。使用项目的 [Vite 配置](./vite.config.ts) 复现，保持沙箱权限不变。
- 哈希路由切换时应恢复焦点与滚动位置。更改筛选条件时保留当前焦点，README 的页内锚点不应触发主站换页。

详细流程见[架构与发布](../../docs/ARCHITECTURE.md)及[浏览器验收步骤](../../CONTRIBUTING.md#提交前验证)。
