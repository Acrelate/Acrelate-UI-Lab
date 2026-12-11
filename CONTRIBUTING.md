# 贡献指南

感谢关注 Acrelate UI Lab。仓库目标是整理和展示高质量网页界面、SaaS 页面与创意 Web 作品。

## 当前作品

- `background-paths-hero`：Published，MIT，具有固定上游提交和第三方许可记录。
- `hello-hero`：Published，MIT-0，原创示例。
- `shadermate-demo`：Published，MIT，以 npm 依赖方式使用 ShaderMate（MIT，固定上游提交），shader 场景为原创。
- `threeui-demo`：Published，MIT，ThreeUI Community（MIT，固定上游提交）三个组件的精选改编。
- `interactive-home-homelink`：Draft / UNLICENSED，授权待核，不得公开发布其 Demo。

新作品在正式收录前应先确认来源、授权、运行方式和维护价值。例如 `rishabdesigns/vive` 因其自定义限制性许可证（禁止复制与再发布）不予收录，仅作研究参考。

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

## Pull Request

请在 PR 描述中说明：

- 新增或修改了什么作品或 Showcase 能力；
- 参考来源和授权情况；
- `pnpm test` 与生产构建结果；
- 实际浏览器视口、主要交互和截图；
- 是否涉及依赖、公共脚本、Schema 或部署变更。

## 质量原则

优先保持结构简单、边界清晰。不要为了抽象而抽象；共享包、复杂构建编排和额外测试设施只有在出现真实复用或维护需求时再引入。
