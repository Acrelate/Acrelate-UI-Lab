# Shader Mate

基于 [ShaderMate](https://github.com/Tezumie/ShaderMate)（MIT）的 WebGL shader 场景演示。ShaderMate
是一个零依赖的 shader 库，本作品通过 npm 引入它，并配合三个**原创** GLSL 场景展示其
ShaderToy 兼容的 `mainImage` 编写方式。

## 场景

| 场景 | 说明 |
| --- | --- |
| 极光织层 | 多层正弦丝带叠加的极光背景，指针附近轻微提亮 |
| 脉动核心 | 噪声扰动等值面构成的球体与外围脉动光环，可跟随指针移动 |
| 星尘跃迁 | 三层视差星层沿视线方向拉伸的跃迁条纹效果 |

所有 shader 代码为本仓库原创实现，仅使用 ShaderMate 注入的内建 uniform
（`iTime`、`iResolution`、`iMouse`），不复制上游示例代码。

## 交互与可访问性

- 场景切换按钮（键盘可达，可见焦点环）。
- `prefers-reduced-motion` 开启时渲染单帧后静止，切换系统偏好实时生效。
- 页面隐藏时自动暂停渲染循环。

## 运行

```bash
npm ci
npm run dev     # 本地开发
npm run build   # 产出 dist/
```

## 来源与授权

- 上游库：[Tezumie/ShaderMate](https://github.com/Tezumie/ShaderMate)，MIT，
  固定上游提交
  [`e176473`](https://github.com/Tezumie/ShaderMate/blob/e1764736e10fb1521b70788bbf222e53bfe19a3c/package.json)。
- 本作品的原创 shader 代码与页面实现以 MIT 发布（见 `LICENSE`）。
- 上游库的授权文本见 `THIRD_PARTY_NOTICES.txt`。
