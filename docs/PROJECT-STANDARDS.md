# 作品目录规范

每个作品放在 `projects/<id>/`。接入前先核对[来源与授权](./LICENSE-GUIDE.md)，固定上游提交，保留原生构建、页面、文档、示例和核心交互。作品 README 应说明实际保留的范围、适配改动和已知限制。

## 文件与依赖

| 文件 | 约定 |
| --- | --- |
| `project.json` | 目录、详情和预览使用的元数据 |
| `README.md` | 独立运行步骤、上游版本、修改记录、运行限制及授权说明 |
| `package.json`、`package-lock.json` | 当前流水线使用 npm 锁文件。所有已发布项目都须声明非空的 `scripts.build` |
| `index.html` | 校验要求的根入口。原生入口在其他位置时，可在此说明源码入口和构建方式 |
| 封面 | `thumbnail` 指定的项目内文件，建议使用 16∶10 的真实页面截图 |
| 许可证与第三方声明 | 保留原始文件及版权信息，按实际依赖和素材附加必要声明 |

所有状态均需通过文件校验。作品不属于根 pnpm workspace。保留上游原生工具和锁文件，移除嵌套的 `.git`。不提交依赖目录、构建缓存、生成的 Catalog 或发布产物。

## 元数据

字段以 [JSON Schema](../schemas/project.schema.json) 为准。可对照 [Hugo Saasify](../projects/hugo-saasify/project.json) 查看完整实例。

- `id` 使用小写字母、数字和连字符，全仓唯一且与目录名一致。`title` 和 `description` 用于展示与搜索，描述最多 240 个字符。
- `category` 选择一个主分类。组件、后台、首屏、落地页、应用、交互和创意网页分别对应 `ui-components`、`saas-dashboard`、`hero-sections`、`landing-pages`、`web-applications`、`interactions`、`creative-web`。用 `tags` 和 `technologies` 补充风格和技术栈。
- `theme` 记录支持的 `light` 或 `dark` 模式。`responsive` 和 `featured` 分别标识响应式支持和首页精选。`thumbnail` 使用相对路径，不能指向目录外。
- `source.repository` 使用可访问的 HTTPS 源码地址。引用上游代码时，`source.upstream` 固定到含 40 位小写十六进制 SHA 的 `/commit/<sha>` 或 `/blob/<sha>/<path>`，可用 `upstreamLabel` 提供说明。
- `license` 填实际许可证名称。`UNLICENSED` 不得发布。`status` 可取 `draft`、`published` 或 `archived`，只有 `published` 进入展示目录。
- `preview` 必须明确指定 `trust`。元数据不接受 Schema 未定义的字段。

## 构建与发布

**本地站点**使用 `npm ci` 和 `npm run build`。构建脚本在安装前清理作品旧的 `dist/`，最终必须生成 `dist/index.html`。如果上游输出到 `_site/` 或 `out/`，先调用原生构建，再将完整站点复制到 `dist/`。例如 [ShaderMate](../projects/shadermate/README.md) 单独保留库测试入口。

**外部站点**适用于静态部署无法保留核心运行能力的作品。配置 `preview.href` 后，流水线跳过该作品的 npm 安装和构建，不要求本地 `dist/index.html`。目录、根文件、构建脚本和授权检查仍然适用。

两种方式都会把封面及 README 发布到 `projects/<id>/`，并复制存在的 `LICENSE`、`LICENSE.md`、`THIRD_PARTY_NOTICES.txt`、`THIRD_PARTY_NOTICES.md`、`ASSET-LICENSES.md` 和 `FONT-LICENSES.md`。其他源码、图片和文档不会自动复制到这个目录。README 引用这些文件时使用指向对应版本的绝对链接。

## 预览配置

| 字段 | 行为 |
| --- | --- |
| `preview.trust` | 优先选 `isolated`，沙箱默认仅允许脚本。`trusted` 追加 `allow-same-origin`，须说明同源能力的必要性和审查结果 |
| `preview.allowPopups` | 设为 `true` 时追加 `allow-popups` |
| `preview.timeoutMs` | 默认 15000 毫秒，可设为 3000 到 60000 的整数 |
| `preview.href` | 外部预览使用绝对 HTTPS 地址 |
| `preview.embed` | 默认 `iframe`。使用 `link` 时必须同时填写 `href`，仅提供新标签页入口 |

iframe 的权限策略声明为 `fullscreen; unload`，沙箱标志由上述配置决定。隔离预览中存储可能不可用，模块脚本需支持 CORS。不要假设作品拥有下载、顶层导航、摄像头、麦克风或剪贴板权限。目标站点禁止嵌入时尊重其 CSP 和 X-Frame-Options。使用独立打开入口，保持沙箱限制。

## 验收

1. 对照固定版本核对页面、动画和交互。按[贡献指南](../CONTRIBUTING.md)执行独立构建、测试与整站构建。
2. 在 Pages 子路径下检查封面、README、字体、图片、动态导入、内部导航和刷新。区分已有示例占位与集成造成的故障。
3. 在桌面和手机视口检查独立打开与隔离预览、键盘焦点和减少动态效果偏好。对 WebGL、音频或存储等能力验证失败时的反馈。
4. 核对许可证、第三方声明与[来源记录](../REFERENCES.md)，确认未提交秘密、未授权资源或构建产物。
