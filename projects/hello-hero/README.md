# Hello Hero

> 一个完全原创的响应式 Hero 组件示例。

本项目是 Acrelate UI Lab 的原创示例作品，用于验证 Showcase 的 Gallery + Preview 最小闭环。不包含任何第三方图片、字体或代码。

## 快速开始

```bash
npm install
npm run dev
```

浏览器打开终端显示的地址（默认 `http://localhost:5173`）。

```bash
npm run build    # 生产构建 → dist/
npm run preview  # 预览构建产物
```

## 功能与特性

- 响应式 Hero 布局，桌面端左右分栏、移动端垂直堆叠。
- 渐变背景与柔和光晕。
- 标题与按钮入场动画，可通过“重播动画”按钮重新播放。
- “查看源码”链接指向本项目在 UI Lab 仓库中的真实源码目录。
- 支持 `prefers-reduced-motion`，减少动态效果时禁用入场动画。
- 零第三方运行时依赖。

## 授权

本项目代码采用 MIT-0 许可证发布，允许在无需署名的条件下使用、修改和分发。详见 [LICENSE](./LICENSE)。
