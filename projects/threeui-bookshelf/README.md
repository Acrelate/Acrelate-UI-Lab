# Bookshelf

在三维书架上挑选七本设计与开发工具主题的概念书，旋转查看封面并翻阅内页。

## 操作

Seven volumes

使用滚轮或底部箭头切换选书，点击书本或「查看」进入详情。点击 Open book 展开，再用左右箭头翻页。拖动背景旋转视角，点击「复位」重置，按 Esc 或点击「返回」回到书架。

## 独立运行

使用 Node.js 22.12+，在本目录执行以下命令。

```sh
npm ci
npm run dev
```

执行 `npm run build` 完成 TypeScript 检查和生产构建，再用 `npm run preview` 预览。运行时无需访问外部服务。

## 源码导读

[独立入口](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-bookshelf/src/main.tsx) 使用 React、TypeScript、Three.js、WebGL。沿用原书架渲染器、七本概念书及内嵌纹理。独立版显示原有操作按钮，按双页宽度限制查看比例，展开时将书脊移到中央。使用 Three.js 0.165.0 和四个配套扩展。需要 WebGL2。

- [src/bookshelf/bookshelfRenderer.js](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-bookshelf/src/bookshelf/bookshelfRenderer.js)
- [src/bookshelf/BookshelfScene.tsx](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-bookshelf/src/bookshelf/BookshelfScene.tsx)
- [src/bookshelf/three165/OrbitControls.js](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-bookshelf/src/bookshelf/three165/OrbitControls.js)
- [src/bookshelf/three165/RectAreaLightUniformsLib.js](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-bookshelf/src/bookshelf/three165/RectAreaLightUniformsLib.js)
- [src/bookshelf/three165/RoomEnvironment.js](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-bookshelf/src/bookshelf/three165/RoomEnvironment.js)
- [src/bookshelf/three165/RoundedBoxGeometry.js](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-bookshelf/src/bookshelf/three165/RoundedBoxGeometry.js)

## 来源与许可

来自 Meng To 的 [ThreeUI Community](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed)，上游 ID 为 `bookshelf`。参见[原组件](https://github.com/MengTo/threeui/tree/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/bookshelf)、[MIT 许可证](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-bookshelf/LICENSE)、[第三方声明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-bookshelf/THIRD_PARTY_NOTICES.md)和[素材说明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-bookshelf/ASSET-LICENSES.md)。
