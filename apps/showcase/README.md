# Showcase

Acrelate UI Lab 的统一 Gallery + Preview 主站。

## 职责

- 读取构建生成的 Catalog（`src/generated/catalog.json`）。
- 提供作品 Gallery、分类筛选与搜索。
- 提供统一 Preview 页面，通过 iframe 加载各项目独立构建产物。

## 技术栈

- React 19 + TypeScript 5.8
- Vite 6
- react-router-dom
- lucide-react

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

## 生产构建

```bash
pnpm build:showcase
```

产物位于 `apps/showcase/dist/`。各项目构建产物会被复制到 `apps/showcase/public/demos/{project-id}/`。

## 目录结构

```text
apps/showcase/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── types.ts
│   ├── generated/
│   │   └── catalog.json      # 由 scripts/generate-catalog.mjs 生成
│   └── components/
│       ├── Gallery.tsx
│       ├── ProjectCard.tsx
│       ├── Preview.tsx
│       └── NotFound.tsx
└── public/
    └── demos/                 # 由 scripts/build-demos.mjs 生成
        └── {project-id}/
            └── index.html
```
