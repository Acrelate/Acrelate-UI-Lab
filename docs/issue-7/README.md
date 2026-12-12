# Issue #7 第一阶段核验

2026-12-12，以 [main 584e5cb](https://github.com/Acrelate/Acrelate-UI-Lab/commit/584e5cbebe5c7e34c8a299bcfbbbb0c5fca66a04) 为基线。首次核验时 Gallery 有 7 个 published 项目。本次没有进入第二阶段。

## Pehtheme 补充核验（更新后共 8 项）

[Pehtheme Hugo](../../projects/pehtheme-hugo/) 已按 [28d1385](https://github.com/fauzanmy/pehtheme-hugo/commit/28d138580ffc749353ccd753ffe63b2ca11a0d10) 接入。此前仅根据 LICENSE 未填的版权行暂缓。复核确认 theme.toml 标明作者 Fauzan My 和 MIT，示例包与 README 也声明 MIT。保留原许可文本及第三方声明，八篇文章和 About 沿用示例内容。八张配图与上游 Unsplash 来源逐项对应。没有将未单列来源的头像及缺失的侧栏图片打包，两者由官方演示站提供。

Hugo Extended 0.152.2 读取原主题和 exampleSite。修正分类链接、站内相对路径及作者配置。Chrome 在 1360 和 390 像素宽度下分别访问 50 个 HTML 入口（包括分页重定向），验证菜单、搜索框开合、About、分类、翻页、文章点击与刷新。未发现图片缺失和横向溢出。搜索和订阅保留原版界面，没有新增服务。

[桌面首页](pehtheme-desktop.jpg) · [手机首页](pehtheme-mobile.jpg) · [素材来源](../../projects/pehtheme-hugo/THIRD_PARTY_NOTICES.txt)

## 首轮构建与回归（7 项）

[Pages 失败记录](https://github.com/Acrelate/Acrelate-UI-Lab/actions/runs/48961594365) 显示 7 项构建后，Showcase 的 tsc 拒绝 Preview.test.tsx 中的 href。提交 d452c85 用 CatalogItem 声明测试数据类型。366a655 修正 Hugo 的未加引号的 href=./ 解析，并用 Acorn 区分真实模块依赖与源码示例。测试覆盖缺失动态导入、静态依赖、CSS、路径越界与字符串误报。

Windows，Node 22.18.0，npm 10.9.3，pnpm 10.12.1，Hugo Extended 0.152.2。运行 pnpm install --frozen-lockfile、pnpm validate:projects、pnpm test、BASE_URL=/Acrelate-UI-Lab/ pnpm build:showcase。6 项流水线与 70 项 Showcase 测试通过。各作品执行 npm ci 和 npm run build，7 项最终产物校验通过。第二次下载 Hugo 卡住，重跑通过 HUGO_BIN_DOWNLOAD_REPO 在本机复用首次下载的相同版本二进制，未修改 CI。

Chrome 通过 Vite preview 访问生产目录，检查 7 个入口、以下 4 项的独立页面及隔离预览。桌面 1360×860，手机视口 390×844。额外访问 63 个页面，均返回 200，观察期间未捕获脚本异常、控制台错误或 HTTP 失败。未提交表单或扩大 iframe 权限。测试未覆盖所有控件和第三方服务。

## 首轮分项目结果

- [ThreeUI Community 68802d5](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed) · 965c3eb。保留全部 430 个上游文件，另加项目元数据及 CSS 换行规则。上游报告列出 43 组、104 条组件路由、163 个变体。MIT、字体 OFL 及资源声明随站发布。目录缩略图和视频仍从上游加载。原生 build:site 与 26 项 npm test 通过。检查目录、Installation、MCP、Dot Matrix 点击和刷新、WebGL 画布与 Code 源码。采用相对资源和查询参数路由，移除上游统计。Pro、Beta 未包含在上游公开版。
- [Poco 4394cbe](https://github.com/templatecookie/poco-html/commit/4394cbe038f49ff5f544e00dd0539db8565f48ce) · fecb9c9。对照 293 个上游文件。保留原有 home-4 图片路径和菜单滚动修正。13 个 HTML 页面均已访问。手机菜单可跳转服务页，轮播轨道超出视口但页面无法横向滚动。contact.html 调整 AOS 加载顺序并用无密钥地图嵌入保留原坐标。模板 MIT，第三方清单见项目 THIRD_PARTY_NOTICES.txt。assets/fonts/gilroy 的 WOFF 和 WOFF2 未附独立再分发凭据。已有收录状态未变，需维护者取得字体权利人许可证明。
- [ShaderMate e176473](https://github.com/Tezumie/ShaderMate/commit/e1764736e10fb1521b70788bbf222e53bfe19a3c) · f5453f3。对照 147 个上游文件。MIT，Space Grotesk 和 JetBrains Mono 为 OFL，见项目第三方清单。scripts/site.mjs 去掉 404 页原站 base，README 链接固定至上游。沿用 build:site → _site → dist。独立 npm test 通过 36 项。访问 42 页，包括全部 12 个示例、27 篇文档、Changelog、首页和 404 页。独立 Playground 完成暂停、继续、PNG 截图与 WebM 录制。隔离预览不授予下载、摄像头或麦克风。
- [Saasify 582b152](https://github.com/chaoming/hugo-saasify-theme/commit/582b152e7b28d4cc30b1a2115cd7a7443fe5a2af) · 7b8843e。对照 181 个上游文件，主题 MIT。保留 exampleSite、Tailwind、Hugo、相对图标路径和远程 Google Fonts。仅修复 README 的 docs 链接。检查 features、pricing、blog、company、zh-cn。Formspree 为占位，signin、get-started、demo 仍缺页。
- [Pehtheme 28d1385](https://github.com/fauzanmy/pehtheme-hugo/commit/28d138580ffc749353ccd753ffe63b2ca11a0d10) · 暂缓。git log --all 与 Issue 检索只找到 584e5cb 的撤出说明和 #7，未定位独立集成提交。隔离运行 Hugo，以 exampleSite 为源、指定主题目录和 Pages baseURL，生成 50 页。未纳入仓库。上游 README 声明 MIT，但 [LICENSE 第 3 行](https://github.com/fauzanmy/pehtheme-hugo/blob/28d138580ffc749353ccd753ffe63b2ca11a0d10/LICENSE#L3) 仍为 [year] [fullname]。未发现独立字体文件。README 列出 8 条 Unsplash 及 1 条 Pixabay 来源，exampleSite/assets/images/nasa-astronaut-unsplash.jpg 与 exampleSite/content/posts 的授权范围仍需确认。按仓库授权指南，待上游补全版权主体并确认示例内容、图像与图标授权后再接入。

首轮截图保存在本地 docs/issue-7 目录，未将含第三方预览媒体的截图加入公开源码。
