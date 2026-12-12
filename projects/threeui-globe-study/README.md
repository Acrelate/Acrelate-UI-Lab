# Text Path Studies

在球体、轮廓、字云、布面、波纹和弹球之间切换，探索字符与运动轨迹的关系。

## 操作

Globe · Outline · Cloud · Cloth · Ripple · Ball

切换六个场景，移动指针或按住拖动，比较字符的旋转、形变和散开效果。不同场景的手势响应有所不同。可切换明暗背景。

## 独立运行

使用 Node.js 22.12+，在本目录执行以下命令。

```sh
npm ci
npm run dev
```

执行 `npm run build` 完成 TypeScript 检查和生产构建，再用 `npm run preview` 预览。运行时无需访问外部服务。用 `npm test` 检查 LF 和 CRLF 输入下各变体的输出是否一致。

## 源码导读

[独立入口](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-globe-study/src/main.tsx) 提供样式选择。技术栈为 React、TypeScript、Canvas 2D、HTML。两份原始 HTML 以字符串导入。适配器在精确匹配前统一换行，避免 Windows 下 Ripple 和 Ball 初始化失败。保留缺少模板片段时的显式错误及脚本隔离。

- [TextPathStudies.tsx](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-globe-study/src/text-path-studies/TextPathStudies.tsx)
- [sources/text-on-a-path-ii.html](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-globe-study/src/text-path-studies/sources/text-on-a-path-ii.html)
- [sources/text-on-a-path.html](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-globe-study/src/text-path-studies/sources/text-on-a-path.html)

## 来源与许可

来自 Meng To 的 [ThreeUI Community](https://github.com/MengTo/threeui/commit/68802d5428071ada5c20db8094b1649e6bb770ed)，上游 ID 为 `globe-study`。参见[原组件](https://github.com/MengTo/threeui/tree/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/text-path-studies)、[MIT 许可证](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-globe-study/LICENSE)、[第三方声明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-globe-study/THIRD_PARTY_NOTICES.md)和[素材说明](https://github.com/Acrelate/Acrelate-UI-Lab/blob/main/projects/threeui-globe-study/ASSET-LICENSES.md)。
