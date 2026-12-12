# Skeuomorphic Toggle

切换明暗环境，比较弹簧滑块、玻璃折射和着色器开关的反馈。

## 操作

Modern · Glass · Shader

点击开关，或按 Tab 聚焦后用空格、回车切换。Glass 和 Shader 需要 WebGL，不支持时可切回 Modern。

## 独立运行

使用 Node.js 22.12+，在本目录执行以下命令。

```sh
npm ci
npm run dev
```

执行 `npm run build` 完成 TypeScript 检查和生产构建，再用 `npm run preview` 预览。运行时无需访问外部服务。

## 源码导读

[独立入口](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/src/main.tsx) 提供样式选择。技术栈为 React、TypeScript、CSS、Three.js、WebGL。直接挂载三个本地开关，保留各自的样式、动画、键盘操作和 toggleMode。Glass 按需加载 Three.js 0.149.0。独立版按相机距离扩展远裁剪面，并在测量点击区域前更新矩阵，避免竖屏时 Glass 被裁掉。未引入依赖 Neuform 的默认分支。

- [glass-toggle.css](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/src/skeuomorphic-toggle/glass-toggle.css)
- [GlassToggle.tsx](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/src/skeuomorphic-toggle/GlassToggle.tsx)
- [glassToggleScene.ts](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/src/skeuomorphic-toggle/glassToggleScene.ts)
- [modern-toggle.css](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/src/skeuomorphic-toggle/modern-toggle.css)
- [ModernToggle.tsx](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/src/skeuomorphic-toggle/ModernToggle.tsx)
- [shader-toggle.css](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/src/skeuomorphic-toggle/shader-toggle.css)
- [ShaderToggle.tsx](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/src/skeuomorphic-toggle/ShaderToggle.tsx)
- [shaderToggleGlsl.ts](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/src/skeuomorphic-toggle/shaderToggleGlsl.ts)
- [shaderToggleScene.ts](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/src/skeuomorphic-toggle/shaderToggleScene.ts)
- [toggleMode.ts](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/src/skeuomorphic-toggle/toggleMode.ts)

## 来源与许可

来自 Meng To 的 [ThreeUI Community](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed)，上游 ID 为 `skeuomorphic-toggle`。参见[原组件](https://github.com/MengTo/threeui/tree/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/skeuomorphic-toggle)、[MIT 许可证](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/LICENSE)、[第三方声明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/THIRD_PARTY_NOTICES.md)和[素材说明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-skeuomorphic-toggle/ASSET-LICENSES.md)。
