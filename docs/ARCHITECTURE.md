# 架构说明

## 当前阶段

当前仓库已完成基础目录和元数据规范。下一步先验证保留作品，再实现 Gallery + Preview 最小闭环。完整主站和部署流水线尚未实现。

## 产品定位

Acrelate UI Lab 是一个以独立作品为核心的网页 UI 与创意交互实验室，涵盖 UI 组件、SaaS 界面、Hero、Landing Page、完整 Web 应用和 Creative Web。

参考网站分析见 [REFERENCE-ANALYSIS.md](./REFERENCE-ANALYSIS.md)。

## 目标架构

项目元数据 -> 校验脚本 -> Catalog 生成 -> Showcase Gallery -> Project Detail -> Independent Preview -> 独立 Demo 构建产物。

## 三个核心部分

### 1. UI Components Lab

收录可复用或可配置的界面组件和交互动效，例如 Hero、SVG 动画、按钮、卡片和导航。组件类作品应提供 live preview、关键参数和源码入口。

### 2. Creative Web Lab

收录完整创意网页实验，例如 Three.js 场景、WebGL/GLSL Shader、粒子、流体、滚动叙事和沉浸式品牌体验。重型实验采用独立项目和按需加载，不在 Gallery 首屏同时启动。

### 3. Showcase Gallery

统一发现和浏览所有作品，负责分类、搜索、精选、项目详情和 Preview 外壳。Showcase 不直接导入各作品源码，而是消费生成的 Catalog，并通过独立 URL / iframe 加载 Demo。

## 边界原则

- projects/：每个作品独立维护源码、依赖、运行说明和资源。
- apps/showcase/：展示主站，只消费生成的 Catalog。
- packages/：目前不创建共享包；有明确复用需求后再添加。
- schemas/：定义作品元数据结构。
- scripts/：只放仓库级校验和生成脚本。
- docs/：维护架构、作品规范、参考来源和授权规则。

## Gallery 与 Preview 约束

- Gallery 卡片优先使用静态封面，不在列表中启动 WebGL 或大型动画。
- Preview 支持作品说明、技术栈、来源、许可证、源码入口和独立 Demo URL。
- 视口切换改变预览容器尺寸，不宣称等同真实设备模拟。
- 支持全屏和新标签页打开。
- 对不可信或社区贡献 Demo 使用严格 iframe sandbox；按需开放最少权限。
- 对高资源消耗作品采用用户主动启动或点击后加载。
- 尊重减少动态效果偏好，并对 WebGL 不可用提供清晰提示。

## 后续阶段

1. Phase 0：清理旧结构、盘点保留作品、明确元数据与版权规则。
2. Phase 1：实现 Showcase Gallery 和 Preview 最小闭环。
3. Phase 2：收录并验证不同技术栈作品，完善项目自动发现、构建和静态产物汇总。
4. Phase 3：建立 CI 与 Pages 部署。
5. Phase 4：完善外部贡献流程与开源发布准备。

## 部署注意事项

仓库当前为 Private。是否能使用 GitHub Pages 取决于组织套餐与仓库可见性。未确认条件前不创建会误导用户的自动部署工作流，也不修改仓库可见性。
