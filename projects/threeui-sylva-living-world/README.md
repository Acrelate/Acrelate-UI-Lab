# Sylva Living World

沿着苔藓覆盖的树根移动指针，观察草叶、花粉和蝴蝶组成的微观景观。

## 操作

Living Green

等待入场扫描结束，移动鼠标观察视差并拂过苔藓。场景密集，低性能设备的首次绘制较慢。

## 独立运行

使用 Node.js 22.12+，在本目录执行以下命令。

```sh
npm ci
npm run dev
```

执行 `npm run build` 完成生产构建，再用 `npm run preview` 预览。运行时无需访问外部服务。

## 源码导读

[独立入口](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-sylva-living-world/index.html) 使用 JavaScript、Three.js、WebGL。仅提取 living-green 的程序化场景，使用同版 Three.js 0.149.0。移除落地页导航、字体、照片和按钮脚本，按画布尺寸调整舞台位置。扫描使用实际经过的时间，不受低帧率下物理时间步长上限影响。

- [src/sylva-living-world.js](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-sylva-living-world/src/sylva-living-world.js)
- [src/work.css](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-sylva-living-world/src/work.css)

## 来源与许可

来自 Meng To 的 [ThreeUI Community](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed)，上游 ID 为 `sylva-living-world`。参见[原组件](https://github.com/MengTo/threeui/tree/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/sylva-living-world)、[MIT 许可证](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-sylva-living-world/LICENSE)、[第三方声明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-sylva-living-world/THIRD_PARTY_NOTICES.md)和[素材说明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-sylva-living-world/ASSET-LICENSES.md)。
