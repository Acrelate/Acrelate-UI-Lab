# Typography Vortex

环形文字随指针散开，点击或轻触会将字符吸入旋涡。

## 操作

移入文字环观察字符散开，在不同位置点击或轻触触发吸入。

字形栅格化使用本地 Fragment Mono，首次进入时需等待字体加载。

## 独立运行

使用 Node.js 22.12+，在本项目目录执行以下命令。

```sh
npm ci
npm run dev
```

生产构建包含 TypeScript 检查。执行 `npm run build` 后，用 `npm run preview` 预览 `dist/`。所有运行资源随项目提供。

## 源码导读

[入口](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-typography-vortex/src/main.tsx) 将 Canvas 2D 作品挂载到整页，样式见 `src/work.css` 和 `src/layout.css`。保留字形缓存与吸入动画，使用本地字体。

- [TypographyVortexCanvas.tsx](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-typography-vortex/src/typography-vortex/TypographyVortexCanvas.tsx)
- [typographyVortexRenderer.ts](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-typography-vortex/src/typography-vortex/typographyVortexRenderer.ts)

## 来源与许可

从 Meng To 的 [ThreeUI Community](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed) 提取 [原组件 typography-vortex](https://github.com/MengTo/threeui/tree/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/typography-vortex)。保留 [MIT 许可](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-typography-vortex/LICENSE)及[第三方声明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-typography-vortex/THIRD_PARTY_NOTICES.md)。详见[素材说明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-typography-vortex/ASSET-LICENSES.md)。另含 [Fragment Mono 字体授权](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-typography-vortex/FONT-LICENSES.md)（SIL OFL 1.1）。
