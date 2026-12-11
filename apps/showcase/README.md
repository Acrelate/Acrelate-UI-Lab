# Showcase

Acrelate UI Lab 的统一主站：Home、Explore、Project Detail、About 与独立 Preview。

## 职责

- 读取构建生成的 Catalog（`src/generated/catalog.json`），不直接导入作品源码。
- Home：精选作品、分类索引行与探索入口。
- 动线「索引 → 详情 → 预览」：卡片主体与精选区进入 Project Detail，Live Preview 作为并列入口保留在卡片上（链接不嵌套）；详情页分包在空闲时预取。
- Explore：全量索引，分类 / 主题 / 标签 / 搜索 / 排序 / 视图筛选全部写入 URL。
- Project Detail：元数据、来源、相关作品与净化后的作品 README。
- About：使命、收录与授权方法、收录统计。
- Preview：通过带 sandbox 的 iframe 加载各项目独立构建产物。

## 技术栈

- React 19 + TypeScript 5.8
- Vite 6
- react-router-dom 7（HashRouter）
- lucide-react
- marked + dompurify（仅 Project Detail 使用，按路由分包）

## 本地开发

在仓库根目录执行：

```bash
# 1. 安装依赖（如未安装）
pnpm install

# 2. 生成 Catalog 并构建所有项目 Demo
pnpm catalog:generate
pnpm build:demos

# 3. 启动 Showcase
pnpm dev:showcase
```

浏览器打开终端显示的地址（默认 `http://localhost:5173`，如被占用会自动递增端口）。

隔离沙箱中的 Demo 以 opaque origin 加载，其中的 ES Module 需要 CORS 响应头。Vite dev / preview 已开启；不要用不带 CORS 的静态服务器验证 Preview，否则 iframe 会是空白。

## 测试

```bash
pnpm --filter acrelate-ui-lab-showcase test
```

覆盖 Preview 的加载状态机与 sandbox、路由滚动管理、Catalog 查询、README 渲染、探索状态与页面筛选，以及卡片 / 精选区 / 首页的详情与 Live Preview 双入口。jsdom 不做样式计算，布局、折叠与覆盖关系仍需在浏览器中验证。

## 生产构建

```bash
pnpm build:showcase
```

产物位于 `apps/showcase/dist/`。各项目构建产物会被复制到 `apps/showcase/public/demos/{project-id}/`，README、LICENSE 与缩略图复制到 `apps/showcase/public/projects/{project-id}/`。

## 目录结构

```text
apps/showcase/
├── index.html                 # 站点级 meta 与 Open Graph 标签
├── vite.config.ts
├── vitest.config.ts
├── src/
│   ├── main.tsx
│   ├── App.tsx                # HashRouter、按路由分包、ScrollManager
│   ├── index.css              # 令牌、字阶、共用 primitives、动效
│   ├── types.ts
│   ├── i18n/index.tsx         # 双语字典与 Context
│   ├── generated/
│   │   └── catalog.json       # 由 scripts/generate-catalog.mjs 生成
│   ├── lib/                   # 纯逻辑：catalog、readme、explore、navigation、idle、motion
│   ├── hooks/                 # usePageMeta、usePageReady、useRevealOnScroll
│   ├── components/            # SiteNav、SiteFooter、SkipLink、SectionHeading、
│   │                          # ProjectCard、WorkBadges、FeaturedHero、Reveal、
│   │                          # Gallery、Preview、NotFound
│   ├── pages/                 # ExplorePage、ProjectDetailPage、AboutPage
│   ├── styles/                # home、explore、detail、about、preview
│   └── test/setup.ts
└── public/
    ├── brand/                 # 品牌图标与 og-cover.png
    └── demos/                 # 由 scripts/build-demos.mjs 生成
```
