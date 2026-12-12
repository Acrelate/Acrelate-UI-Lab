# Semantic Bloom

输入短语并移动鼠标，观察粒子如何围绕文字聚集、连线和扩散。

## 操作

在底部输入短语，清空后恢复默认文字。移动鼠标改变粒子重心，使用明暗按钮切换背景。

原场景使用鼠标移动事件。触屏上可输入文字和切换明暗，连续悬停效果适合鼠标。

## 独立运行

使用 Node.js 22.12+，在本项目目录执行以下命令。

```sh
npm ci
npm run dev
```

生产构建包含 TypeScript 检查。执行 `npm run build` 后，用 `npm run preview` 预览 `dist/`。所有运行资源随项目提供。

## 源码导读

[入口](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-semantic-bloom/src/main.tsx) 将 Canvas 2D、HTML 作品挂载到整页，样式见 `src/work.css` 和 `src/layout.css`。将原始 HTML 作为字符串载入隔离的 iframe，保留文字和主题控制。

- [SemanticBloom.tsx](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-semantic-bloom/src/semantic-bloom/SemanticBloom.tsx)
- [sources/design-f0ebbe02-7d8a-41fd-9041-a1124185c27b.html](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-semantic-bloom/src/semantic-bloom/sources/design-f0ebbe02-7d8a-41fd-9041-a1124185c27b.html)

## 来源与许可

从 Meng To 的 [ThreeUI Community](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed) 提取 [原组件 semantic-bloom](https://github.com/MengTo/threeui/tree/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/semantic-bloom)。保留 [MIT 许可](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-semantic-bloom/LICENSE)及[第三方声明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-semantic-bloom/THIRD_PARTY_NOTICES.md)。详见[素材说明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-semantic-bloom/ASSET-LICENSES.md)。
