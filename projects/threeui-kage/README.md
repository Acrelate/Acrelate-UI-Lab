# Kage

一段穿过京都山寺的五章夜行。向下滚动，镜头会从山门移向庭园、仪式与余晖。寺庙、树木和光影由 Three.js 实时绘制，文字与前景图层叠加在场景上。

## 体验

- 使用滚轮、触控滑动或章节导航移动。窄屏下点击右上角菜单选择章节。
- 桌面端将指针划过庭园卡片，观察布面形变。原作在无悬停能力的设备上使用静态卡面。
- 支持系统的减少动态效果偏好。WebGL 不可用时沿用上游的静态降级页面。公开版不含音频。

## 独立运行

在本目录使用 Node.js 22.12 或更高版本。

```sh
npm ci
npm run dev
```

执行 `npm run build` 生成 dist，再用 `npm run preview` 预览。可在页面地址后加 `?shot=2` 定位到庭园，或加 `?nogl=1` 检查降级页面。

## 源码与素材

- index.html 保留五章文档和导航。src/style.css 是原始页面样式，src/fonts.css 保留内嵌字体子集。
- src/scene.js 包含原始场景、着色器、镜头、文字和交互。通过 npm 加载 Three.js r149，布料卡面使用匿名跨域图片请求。在隔离的 iframe 中部署时，静态资源服务器需允许跨域读取。
- public/foreground 和 public/generated 包含 14 张本地 WebP，无需 Community 站点或外部 API。

[ThreeUI · Meng To · kage-landing-page](https://github.com/MengTo/threeui/blob/68802d5428071ada5c20db8094b1649e6bb770ed/public/landing-pages/kage.html) · [MIT](./LICENSE) · [素材说明](./ASSET-LICENSES.md) · [第三方声明](./THIRD_PARTY_NOTICES.md)
