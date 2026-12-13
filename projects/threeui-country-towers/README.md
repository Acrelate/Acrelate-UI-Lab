# Country Towers

六种建筑在山野中逐层建成。切换建筑、时段和天气，观察屋檐、塔身和地面光影的变化。

## 操作

- 点击 STYLE 切换日本、中国、越南、泰国、柬埔寨和土耳其建筑。点击 WEATHER 和 TIME 切换天气与时段，REBUILD 重新建造。
- 拖动旋转，滚轮或双指缩放，双击或双击触屏复位。
- S、W、T、R 分别对应四个按钮。C 复位镜头。画布获得操作焦点后按空格暂停或继续。
- 可通过 `?country=china` 选择初始建筑。支持 japan、china、vietnam、thailand、cambodia 和 turkey，默认 japan。

## 独立运行

使用 Node.js 22.12+，在本目录执行以下命令。

```sh
npm ci
npm run dev
```

执行 `npm run build` 生成 dist，再用 `npm run preview` 检查生产版本。请使用支持 WebGL 的浏览器。场景几何量较大，低性能设备上建造过程可能变慢。

## 源码与来源

[ThreeUI Community · Meng To](https://github.com/MengTo/threeui/blob/68802d5428071ada5c20db8094b1649e6bb770ed/public/japanese-tower.html) · 上游 ID `japanese-tower` · [MIT](./LICENSE)

独立入口为 index.html。src/towers.js 保留程序化建筑、分层裁切、脚手架、镜头与天气逻辑，使用 Three.js r149。独立版恢复四个操作按钮，调整取景，移除隐藏的说明面板和音频。public/textures 保存原始纹理。无需 Community 站点或外部 API。

[素材说明](./ASSET-LICENSES.md) · [第三方声明](./THIRD_PARTY_NOTICES.md)
