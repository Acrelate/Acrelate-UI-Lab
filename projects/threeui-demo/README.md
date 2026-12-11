# ThreeUI Selected

从 [ThreeUI Community](https://github.com/MengTo/threeui)（MIT）精选三个自包含的 shader
背景组件，改编为一个单页演示：

| 组件 | 上游路径 | 说明 |
| --- | --- | --- |
| Dot Matrix | `src/shaders/dot-matrix/` | 指针感应的点阵脉冲网格 |
| Ribbon Field | `src/shaders/ribbon-field/` | 流动的 WebGL 丝带场 |
| Condensation | `src/shaders/condensation/` | 冷凝结露的透明背景层 |

## 改编范围

- 组件源码（`.tsx` / `.ts`）原样取自固定上游提交
  [`68802d5`](https://github.com/MengTo/threeui/blob/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/community.css)，
  未修改组件逻辑；放入 `src/threeui/`。
- 上游组件通过 `three128` 别名导入 three@0.128；本作品在 `vite.config.ts` 中把该别名
  统一解析到随项目安装的 three@0.149（组件仅使用稳定的 WebGLRenderer /
  ShaderMaterial 基础 API）。
- 页面布局、标签切换与样式为本仓库原创；`.threeui-background` 等价布局规则改写自
  上游 `community.css`（MIT），未复制该文件的其余部分。
- 不包含上游的字体、图片等素材（见上游 `FONT-LICENSES.md` / `ASSET-LICENSES.md`）。

## 运行

```bash
npm ci
npm run dev     # 本地开发
npm run build   # 产出 dist/
```

## 来源与授权

- 上游：[MengTo/threeui](https://github.com/MengTo/threeui)，MIT，固定上游提交
  [`68802d5`](https://github.com/MengTo/threeui/blob/68802d5428071ada5c20db8094b1649e6bb770ed/src/shaders/community.css)。
- 上游组件与其衍生部分保留 MIT 授权，见 `LICENSE` 与 `THIRD_PARTY_NOTICES.txt`。
