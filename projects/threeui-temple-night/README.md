# Temple Night

月色下的山寺与灯笼。移动指针改变视角，光点会沿指针轨迹漂移。

## 操作

移动鼠标或在场景中滑动，观察近景、远景和发光粒子的相对运动。

需要 WebGL。首次进入需要编译着色器，低性能设备可能等待较久。该场景不包含 Kage 网站的章节和导航。

## 独立运行

使用 Node.js 22.12+，在本项目目录执行以下命令。

```sh
npm ci
npm run dev
```

生产构建包含 TypeScript 检查。执行 `npm run build` 后，用 `npm run preview` 预览 `dist/`。所有运行资源随项目提供。

## 源码导读

[入口](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-temple-night/src/main.tsx) 将 Three.js、WebGL 作品挂载到整页，样式见 `src/work.css` 和 `src/layout.css`。保留原始场景渲染器，独立加载 Three.js 0.149.0。外层样式覆盖渲染器写入的固定画布宽高，切换视口时按容器重新构图。

- [templeNightRenderer.js](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-temple-night/src/temple-night/templeNightRenderer.js)
- [TempleNightScene.tsx](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-temple-night/src/temple-night/TempleNightScene.tsx)

## 来源与许可

从 Meng To 的 [ThreeUI Community](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed) 提取 [原组件 temple-night](https://github.com/MengTo/threeui/tree/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/temple-night)。保留 [MIT 许可](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-temple-night/LICENSE)及[第三方声明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-temple-night/THIRD_PARTY_NOTICES.md)。详见[素材说明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-temple-night/ASSET-LICENSES.md)。
