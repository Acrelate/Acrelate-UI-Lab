# Liquid Metal Button

按下或拖过金属按钮，观察高光和波纹如何随指针移动。

## 操作

Pill · Circle · Play

移动指针或按住滑动，点击或聚焦后按 Enter、空格。下方显示本次选中样式的激活次数，切换样式后清零。按钮只在本地演示，不会注册账号或播放媒体。

## 独立运行

使用 Node.js 22.12+，在本目录执行以下命令。

```sh
npm ci
npm run dev
```

执行 `npm run build` 完成 TypeScript 检查和生产构建，再用 `npm run preview` 预览。运行时无需访问外部服务。用 `npm test` 检查 LF 和 CRLF 输入下各变体的输出是否一致。

## 源码导读

[独立入口](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-liquid-metal-button/src/main.tsx) 提供样式选择。技术栈为 React、TypeScript、WebGL2、GLSL、HTML。使用 WebGL2 绘制金属表面。移除远程 Inter 引用，使用原字体栈回退。统一 HTML 换行后生成三种按钮，通过隔离 iframe 传递激活事件，并校验来源窗口。无 WebGL2 时显示提示。

- [liquid-metal-button.html](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-liquid-metal-button/src/liquid-metal-button/liquid-metal-button.html)
- [LiquidMetalButton.tsx](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-liquid-metal-button/src/liquid-metal-button/LiquidMetalButton.tsx)

## 来源与许可

来自 Meng To 的 [ThreeUI Community](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed)，上游 ID 为 `liquid-metal-button`。参见[原组件](https://github.com/MengTo/threeui/tree/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/liquid-metal-button)、[MIT 许可证](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-liquid-metal-button/LICENSE)、[第三方声明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-liquid-metal-button/THIRD_PARTY_NOTICES.md)和[素材说明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-liquid-metal-button/ASSET-LICENSES.md)。
