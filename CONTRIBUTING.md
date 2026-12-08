# 贡献指南

本仓库是 Acrelate 组织的 **Three.js 实验与创意 playground**。这份文档说明往这里添加 demo 需要遵守的规则，以及把成熟 demo「毕业」到独立公开仓库的流程。

## 仓库定位

- **实验场，不是产品库**：允许快速原型、低成本试错，视觉标准可以低（见 README 的质量分级）。
- **仓库保持私有**：组织免费计划不支持私有仓库的 GitHub Pages，因此本仓库**没有线上站点**；对外发布一律通过毕业机制完成。
- **子项目互相独立**：每个子文件夹自带 `package.json` 与构建配置，互不依赖（`shared/` 除外）；改动一个 demo 不应影响其他 demo。

## 新增 demo 的规则

1. **一个 demo = 一个独立子文件夹**，内含：
   - `package.json`（`"private": true`）
   - `vite.config.ts`，且 **必须 `base: './'`** —— 资源走相对路径，保证可以原样移植到任意子目录或独立仓库
   - `README.md`：一段说明 + 参考来源及其许可证 + 本地运行方式
   - `.gitignore`（至少忽略 `node_modules/`、`dist/`）
2. **命名**：kebab-case，见名知义，沿用现有前缀分类：

   | 前缀 | 用途 | 示例 |
   | --- | --- | --- |
   | `game-` | 玩法原型 | `game-plane-rings` |
   | `sketch-` | 创意视觉 sketch | `sketch-flow-field` |
   | `model-` | 建模 / 模型展示 | `model-train-showcase` |
   | `portfolio-` | 作品集风格练习 | `portfolio-cyber-city` |
   | 无前缀 | 技术 / 应用 demo | `particle-waves`、`interactive-home-homelink` |

3. **技术栈**：three.js `^0.180` + Vite + TypeScript；展示类 demo 复用 [`shared/qualityRenderer.ts`](./shared/qualityRenderer.ts)（ACES + `RoomEnvironment` 公共基线）。依赖从简，避免为一个 demo 引入重型框架。
4. **提交前自测**：`npm run build` 必须通过；逻辑较重的 demo 尽量带最小测试（参考 `interactive-home-homelink/tests/`）。
5. **登记到 README**：新 demo 建好后，在 README 对应分类的表格里加一行。

## 参考与版权规则

- 参考 / 复刻第三方项目，必须在 **[REFERENCES.md](./REFERENCES.md)** 登记：原仓库、许可证、对应本仓库的 demo。
- **1:1 复刻仅限 three.js 官方示例**（MIT，允许同参数、同着色器、同模型）。其他上游（folio-2025、商业站等）只移植架构骨架或自绘实现，**不像素级抄袭**。
- 第三方代码进入本仓库时，**原许可证文本与署名必须随目录保留**，并在该 demo 的 README 里注明出处。
- 模型、贴图、音频等素材逐个确认授权（Sketchfab 等平台每个模型的许可不同，勿默认可用）。
- 本仓库私有且未附开源许可证，代码默认**仅限组织内部使用**；对外授权在毕业时决定（见下）。

## 毕业流程（Promotion）

demo 满足以下任一条件时，考虑毕业到独立仓库：想对外分享或展示、需要长期持续迭代、或需要线上地址。

1. **抽离**：把子文件夹拷出为独立仓库，代码无需改动（`base: './'` 保证可移植）。
2. **命名与地址形态**：

   | 新仓库名 | 线上地址 | 适用 |
   | --- | --- | --- |
   | 普通名称（如 `homelink`） | `https://acrelate.github.io/<仓库名>/` | 单个项目页 |
   | `Acrelate.github.io` | `https://acrelate.github.io/` | 组织主站 / 门面（全局仅一个） |

   注意：`<org>.github.io` 这样的仓库名每个组织只能有一个，先到先得。
3. **部署工作流**：拷贝 [`.github/workflows/deploy-github-pages.yml`](./.github/workflows/deploy-github-pages.yml) 并简化——单 demo 仓库去掉聚合构建脚本（`scripts/build-pages-site.*`），改为直接 `npm ci && npm run build`，artifact 指向 `dist`。
4. **启用 Pages**：新仓库改为 **公开** 后，Settings → Pages → Build and deployment → Source 选 **GitHub Actions**，推送即触发首次部署。（组织免费计划只对公开仓库提供 Pages。）
5. **补齐对外文件**：正式 README；`LICENSE`（原创代码推荐 MIT，确认不含受限第三方素材后再定）；第三方素材的许可证随仓库带走。
6. **标注原目录**：playground 里的原目录不删除，在其 README 顶部加一行「已毕业至 `Acrelate/<新仓库名>`」，避免内链失效。

## 提交约定

- 小步提交，一个 demo 一个主题；commit message 简述 demo 内容或改动目的。
- 不跨 demo 目录做大改动；重构 `shared/` 前先确认所有引用方。
- `pages/`、`scripts/`、`.github/` 是历史 Pages 聚合部署的遗留（工作流当前已禁用），仅在恢复本仓库 Pages 时使用，新增 demo 无需触碰。
