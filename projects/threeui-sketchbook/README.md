# Sketchbook

翻阅新加坡手绘旅行册，用放大镜观察街巷、园林与建筑的笔触。

## 操作

Singapore

拖动书页或使用左右箭头翻页。点击加减按钮缩放，在精细指针设备上可拖动放大镜。九幅跨页为上游使用 Higgsfield 生成的手绘风格插画。

## 独立运行

使用 Node.js 22.12+，在本目录执行以下命令。

```sh
npm ci
npm run dev
```

执行 `npm run build` 完成 TypeScript 检查和生产构建，再用 `npm run preview` 预览。运行时无需访问外部服务。

## 源码导读

[独立入口](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-sketchbook/src/main.tsx) 使用 React、TypeScript、HTML、CSS。保留 Sketchbook 的隔离文档及本地插画和字体，按相对路径加载。独立版让翻页箭头保留自身的点击事件，按可用高度约束书页尺寸。只展示旅行册，不收录同名落地页。

- [src/sketchbook/Sketchbook.tsx](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-sketchbook/src/sketchbook/Sketchbook.tsx)
- [src/sketchbook/sketchbookDocument.js](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-sketchbook/src/sketchbook/sketchbookDocument.js)

## 来源与许可

来自 Meng To 的 [ThreeUI Community](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed)，字体许可见 [OFL](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-sketchbook/FONT-LICENSES.md)。上游 ID 为 `sketchbook`。参见[原组件](https://github.com/MengTo/threeui/tree/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/sketchbook)、[MIT 许可证](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-sketchbook/LICENSE)、[第三方声明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-sketchbook/THIRD_PARTY_NOTICES.md)和[素材说明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-sketchbook/ASSET-LICENSES.md)。
