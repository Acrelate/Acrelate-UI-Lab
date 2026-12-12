# 贡献指南

感谢关注 Acrelate UI Lab。仓库目标是整理和展示高质量网页界面、SaaS 页面与创意 Web 作品。

## 当前作品

- `background-paths-hero`：Published，MIT，具有固定上游提交和第三方许可记录。
- `hello-hero`：Published，MIT-0，原创示例。
- `shadermate`：Published，MIT，ShaderMate 提交 `e176473` 的官方网站、库、文档、示例和 Playground。
- `threeui-demo`：Published，MIT，ThreeUI Community（MIT，固定上游提交）三个组件的精选改编。
- `poco-landing`：Published，MIT，Poco HTML 提交 `4394cbe` 的完整站点，与线上演示同一套页面、样式和脚本。
- `timer-hugo`：Published，MIT，Timer Hugo 提交 `b34f1ca` 的主题与 exampleSite；上游演示图不可再分发，已换成 Unsplash 许可图片与原创字标。
- `hugo-saasify`：Published，MIT，Hugo Saasify 提交 `582b152` 的主题与 exampleSite。

新作品在正式收录前应先确认来源、授权、运行方式和维护价值。例如 `rishabdesigns/vive` 因其自定义限制性许可证（禁止复制与再发布）不予收录，仅作研究参考。

收录时按作品类型处理：完整网页直接收录原项目并保留原有体验；创意交互优先收录，重点保留动画与交互；开发者工具在有独立 Playground 或可交互 Demo 时收录；组件库挑选有代表性的组件；重复模板只保留有独立设计价值的一份。不能按原体验收录的，不放入 Gallery。当前仍空的分类是 SaaS Dashboard、Interactions 与 Web Applications。

作品 README 会渲染在 Project Detail 页：

- 相对链接与相对图片按发布目录 `/projects/<id>/` 解析；只有 README、LICENSE、THIRD_PARTY_NOTICES 和缩略图会被发布，指向其他本地文件的引用无法在站点上打开（`verify-build` 会在构建期拦下缺失的链接）。
- 标题在页面内整体降一级，README 自己的一级标题不会与页面标题冲突。
- 页内锚点保持原样，由页面接管滚动，不依赖 HashRouter。

## 新增作品

1. 在 `projects/` 下创建独立目录，使用 kebab-case 命名。
2. 添加符合 [项目 Schema](./schemas/project.schema.json) 的 `project.json`。
3. 添加 `README.md`、`package.json`、`package-lock.json`、`index.html` 和可复现的 build 脚本。
4. 声明 `source.repository`；有上游代码时使用固定 URL 和 `source.upstream`。
5. 选择 `preview.trust`：默认 `isolated`，只有明确审查且确需同源 API 时才使用 `trusted`。
6. 记录第三方代码与素材授权，添加相应 LICENSE / THIRD_PARTY_NOTICES。
7. 保持主要交互真实有效，不添加无目标链接或虚假按钮。
8. 根目录 `pnpm install` 只安装 Showcase 与仓库级工具；每个作品使用自己的 `package-lock.json` 执行独立 `npm ci`，避免不同 React/TypeScript 版本在 workspace 中互相污染。
9. 运行完整验证：

```bash
pnpm validate:projects
pnpm test
pnpm build:showcase
```

## 发布状态

- `draft`：仍在制作或授权核查，不进入 Catalog 和公开构建产物。
- `published`：进入 Catalog、Demo 构建和 Pages，必须具有可复现构建、有效许可证与来源记录。
- `archived`：保留源码但不再公开发布。

状态不是访问控制。公开仓库中的 Draft 源码仍然公开，不得提交秘密或无权公开的内容。

## 作品要求

- 不提交密钥、个人凭证、构建缓存和不必要的大型生成文件。
- 不提交来源或授权不明的图片、字体、模型、音频等素材。
- 不复制第三方网站的品牌资产或受版权保护内容，除非获得明确授权。
- 标注实验性质、已知限制和运行要求。
- isolated Preview 中应处理存储不可用和模块脚本 CORS 要求。
- 检查键盘、可见焦点、移动布局和 reduced-motion。

## 修改 Showcase

- 文案：导航、筛选、按钮等功能性文案写入 `apps/showcase/src/i18n/index.tsx`。`zh` 是键的唯一定义处，`en` 必须逐键覆盖（类型检查会拦下遗漏）。版式小标（如 `01 / Featured study`）是品牌固定的英文编辑层，不进字典。
- 可访问名称：相邻的文本节点之间留一个空格文本节点，否则读屏器会把「标签」和计数念成一个词（`hero2`）。flex 布局下空格不产生可见间隙。
- 隐藏元素：全局样式给不少元素显式设置了 `display`，会盖过 `hidden` 属性；`index.css` 已用 `[hidden] { display: none !important; }` 兜底，新增样式不要绕开它。
- 作品入口：卡片主体与精选区进入 Project Detail，Live Preview 是并列的第二个入口。两个链接不能互相嵌套（无效 HTML，键盘与读屏器也无法分别到达）；`ProjectCard.test.tsx`、`FeaturedHero.test.tsx`、`Gallery.test.tsx` 与 `ExplorePage.test.tsx` 对这一点各有断言，新增入口时保持并列并补充断言。
- 纯逻辑放在 `apps/showcase/src/lib/`，配合 `.test.ts` 覆盖；页面组件的测试与被测页面同目录。
- 运行 Showcase 测试与类型检查：

```bash
pnpm --filter acrelate-ui-lab-showcase test
pnpm --filter acrelate-ui-lab-showcase exec tsc --noEmit
```

- jsdom 不做样式计算，折叠、覆盖与布局问题只能在浏览器里发现；提交前至少在桌面与手机视口宽度各检查一遍。

## Pull Request

请在 PR 描述中说明：

- 新增或修改了什么作品或 Showcase 能力；
- 参考来源和授权情况；
- `pnpm test` 与生产构建结果；
- 实际浏览器视口、主要交互和截图；
- 是否涉及依赖、公共脚本、Schema 或部署变更。

## 质量原则

优先保持结构简单、边界清晰。不要为了抽象而抽象；共享包、复杂构建编排和额外测试设施只有在出现真实复用或维护需求时再引入。
