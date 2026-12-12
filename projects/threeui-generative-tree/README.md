# Generative Tree

树枝随时间分叉、生长、消散。左右移动指针改变风向，点击或轻触震动树冠。

## 操作

Generative Tree

等待树枝长出后左右移动鼠标或滑动手指，点击或轻触触发摇动。每轮生长结束后会自动重新生成。

## 独立运行

使用 Node.js 22.12+，在本目录执行以下命令。

```sh
npm ci
npm run dev
```

执行 `npm run build` 完成生产构建，再用 `npm run preview` 预览。运行时无需访问外部服务。

## 源码导读

[独立入口](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-generative-tree/index.html) 使用 JavaScript、Canvas 2D。提取 Elements 中的 generative-tree 原生 Canvas 场景。移除目录编号、统计脚本及平台参数消息，保留分枝、粒子、风力与生命周期。

- [src/generative-tree.js](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-generative-tree/src/generative-tree.js)
- [src/work.css](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-generative-tree/src/work.css)

## 来源与许可

来自 Meng To 的 [ThreeUI Community](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed)，上游 ID 为 `generative-tree`。参见[原组件](https://github.com/MengTo/threeui/tree/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/elements)、[MIT 许可证](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-generative-tree/LICENSE)、[第三方声明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-generative-tree/THIRD_PARTY_NOTICES.md)和[素材说明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-generative-tree/ASSET-LICENSES.md)。
