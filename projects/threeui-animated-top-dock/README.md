# Animated Top Dock

探索四种交互导航样式，比较指针靠近、焦点移动和选中时的弹簧动效。

## 操作

用底部样式栏切换 Sable、Modern、Retro 和 Glass。指针靠近导航项时观察相邻项变化，也可按 Tab 聚焦、按回车选择。

导航用于演示本地选中状态，不连接实际业务。Retro 和 Glass 背景需要 WebGL，窄屏会收起部分标签。

## 独立运行

使用 Node.js 22.12+，在本项目目录执行以下命令。

```sh
npm ci
npm run dev
```

生产构建包含 TypeScript 检查。执行 `npm run build` 后，用 `npm run preview` 预览 `dist/`。所有运行资源随项目提供。

## 源码导读

[入口](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-animated-top-dock/src/main.tsx) 将 CSS、Three.js、WebGL 作品挂载到整页，样式见 `src/work.css` 和 `src/layout.css`。四种样式共用一个入口。Glass 按需加载 Three.js 0.128.0，沿用上游 src/shaders/structure-flow/three128.d.ts 类型声明。

- [AnimatedTopDock.tsx](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-animated-top-dock/src/animated-top-dock/AnimatedTopDock.tsx)
- [glassParticleField.ts](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-animated-top-dock/src/animated-top-dock/glassParticleField.ts)
- [retroPixelField.ts](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-animated-top-dock/src/animated-top-dock/retroPixelField.ts)
- [topDockController.ts](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-animated-top-dock/src/animated-top-dock/topDockController.ts)

## 来源与许可

从 Meng To 的 [ThreeUI Community](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed) 提取 [原组件 animated-top-dock](https://github.com/MengTo/threeui/tree/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/animated-top-dock)。保留 [MIT 许可](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-animated-top-dock/LICENSE)及[第三方声明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-animated-top-dock/THIRD_PARTY_NOTICES.md)。详见[素材说明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-animated-top-dock/ASSET-LICENSES.md)。另含 [Fragment Mono 字体授权](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-animated-top-dock/FONT-LICENSES.md)（SIL OFL 1.1）。
