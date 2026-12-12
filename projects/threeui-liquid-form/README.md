# Liquid Form

移动指针改变液态金属的反射和形变，观察片元着色器如何模拟流动表面。

## 操作

在画面内移动鼠标或用手指滑动。指针坐标经过平滑处理后传给 u_mouse。

需要 WebGL。高分辨率屏幕上的帧率取决于 GPU。

## 独立运行

使用 Node.js 22.12+，在本项目目录执行以下命令。

```sh
npm ci
npm run dev
```

生产构建包含 TypeScript 检查。执行 `npm run build` 后，用 `npm run preview` 预览 `dist/`。所有运行资源随项目提供。

## 源码导读

[入口](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-liquid-form/src/main.tsx) 将 WebGL、GLSL 作品挂载到整页，样式见 `src/work.css` 和 `src/layout.css`。通过平滑指针坐标控制液态反射，增加触摸操作和 WebGL 不可用提示。

- [LiquidFormBackground.tsx](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-liquid-form/src/liquid-form/LiquidFormBackground.tsx)
- [liquidFormShaders.ts](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-liquid-form/src/liquid-form/liquidFormShaders.ts)

## 来源与许可

从 Meng To 的 [ThreeUI Community](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed) 提取 [原组件 liquid-form](https://github.com/MengTo/threeui/tree/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/liquid-form)。保留 [MIT 许可](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-liquid-form/LICENSE)及[第三方声明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-liquid-form/THIRD_PARTY_NOTICES.md)。详见[素材说明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-liquid-form/ASSET-LICENSES.md)。
