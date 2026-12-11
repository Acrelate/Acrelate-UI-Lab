# 作品目录规范

## 目录结构

每个作品独立放在 projects/{project-id}/：

- project.json（必需）
- README.md（必需）
- package.json（按需）
- index.html（按需）
- src/、public/、tests/（按需）
- LICENSE、THIRD_PARTY_NOTICES（按需）

不同作品可以按技术栈调整内部目录，但根目录必须保留 project.json 和 README.md。

## 作品类型与分类

元数据 category 使用稳定的主分类：

- ui-components：可复用 UI 组件与界面元素。
- saas-dashboard：SaaS 数据面板、运营后台和管理控制台。
- hero-sections：产品首屏、视觉主图和交互式 Hero。
- landing-pages：产品官网与营销页面。
- web-applications：完整 Web 应用原型。
- interactions：滚动动画、微交互和页面转场实验。
- creative-web：Three.js、WebGL/GLSL、3D 场景、粒子、流体与沉浸式网页。

不要为每一种技术或视觉风格新增主分类；具体技术和风格优先放入 tags。

## 元数据

所有项目必须符合 [project.schema.json](../schemas/project.schema.json)。

- id 必须与目录名一致且全仓库唯一。
- thumbnail 必须是项目目录内的相对路径。
- status=draft 不进入公开 Gallery。
- status=published 才能进入默认展示。
- license 表示代码授权；素材授权另行记录。
- 来源和第三方许可应在项目 README 与仓库 REFERENCES.md 中说明。

## 技术栈与运行独立性

- 每个项目自行声明依赖和脚本；根目录不假设所有作品使用同一工具链。
- 可以使用 React、Vue、原生 HTML/CSS/JS、Three.js、WebGL 等适合的技术。
- 单文件实验可以不使用 package.json；必须在 README 中写清运行要求。
- 构建输出不得提交到 Git。
- 项目必须能够通过自己的说明独立运行和构建。

## 作品质量

公开发布前至少检查：
- 页面内容和主要交互完整；
- 桌面与移动端布局合理，或明确标注支持范围；
- 无明显运行时错误；
- 生产构建成功；
- 有清晰封面、项目介绍和技术栈；
- 来源、第三方代码和素材授权清楚；
- 对 WebGL、音频、摄像头等浏览器能力有明确提示和失败处理。

## Preview 与性能

- Gallery 列表使用静态封面或轻量预览，不同时启动多个重型场景。
- 大型 3D/Shader Demo 采用进入详情后加载或用户主动启动。
- 尊重 prefers-reduced-motion。
- 支持键盘操作和可见焦点状态。
- 不支持 WebGL 的环境应显示解释性提示，而不是空白画面。
- iframe 权限按最小必要原则开放；不可信作品采用严格 sandbox。
