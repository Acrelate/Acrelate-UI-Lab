# ShaderMate

Acrelate UI Lab 收录的是[上游提交 e176473](https://github.com/Tezumie/ShaderMate/commit/e1764736e10fb1521b70788bbf222e53bfe19a3c) 的官方仓库，包含库源码、类型、测试和 `site/` 整站。页面、样式、文档、示例和 Playground 保持上游内容。作品内的 404.html 使用相对路径，不接管整站的错误路由。Windows 检出的文档是 CRLF，读取时先转成 LF，否则官方 front matter 解析会失败、标题退回文件名。`npm run build` 先执行官方 `build:site`（库构建后由 `scripts/build-site.mjs` 写入 `_site/`），再把完整 `_site/` 复制到 UI Lab 需要的 `dist/`。`npm test` 仍只构建库并运行上游测试。文档和首页里的安装示例继续指向 jsDelivr 上的官方包。Showcase 预览是隔离 iframe，不能授予摄像头或麦克风；站点本身不依赖这两项。

在作品目录先运行 `npm ci`。如需同时测试库和预览站点，请先运行 `npm test`，再运行 `npm run build`。截图和录制请使用独立打开入口。依赖及字体见[第三方声明](THIRD_PARTY_NOTICES.txt)。

## 上游项目说明

[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-♥-EA4AAA?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Tezumie)
[![npm](https://img.shields.io/npm/v/shadermate?color=c6ff3d&labelColor=05050a)](https://www.npmjs.com/package/shadermate)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Drop a GLSL shader on any canvas. ShaderToy and FragCoord.xyz compatible, multi-pass, zero dependencies. Works in plain HTML, ES modules, React, and next to other canvas libraries.

**[Website](https://tezumie.github.io/ShaderMate/)** · **[Docs](https://tezumie.github.io/ShaderMate/docs/)** · **[Examples](https://tezumie.github.io/ShaderMate/examples/)** · [Playground](https://tezumie.github.io/ShaderMate/examples/livecode/) · [Changelog](https://tezumie.github.io/ShaderMate/docs/changelog/) · [npm](https://www.npmjs.com/package/shadermate)

```html
<canvas id="hero"></canvas>
<script src="https://cdn.jsdelivr.net/npm/shadermate@2/dist/shadermate.min.js"></script>
<script>
  ShaderMate.createShader({
    canvas: '#hero',
    shader: `
      void mainImage(out vec4 fragColor, in vec2 fragCoord) {
        vec2 uv = fragCoord / iResolution.xy;
        fragColor = vec4(0.5 + 0.5 * cos(iTime + uv.xyx + vec3(0, 2, 4)), 1.0);
      }`
  });
</script>
```

```bash
npm i shadermate
```

```js
import { createShader } from 'shadermate';
import { createGui } from 'shadermate/gui';                 // optional tweak panel (needs `npm i lil-gui`)
import { ShaderCanvas, useShader } from 'shadermate/react';   // optional React bindings
```

Built-in uniforms (`iTime`, `iResolution`, `iMouse`, `u_time`, `u_mouse` …) are declared for you. Paste a ShaderToy shader, or a whole FragCoord.xyz multi-pass export, and it runs.

What's in the box: multipass and ping-pong float buffers, images / video / webcam / audio / canvas channels, tweenable uniforms, pointer input scoped to any element, screenshots and WebM recording, pause-when-hidden, inline compile errors, a tweak panel, React bindings and TypeScript types. Many instances can share one canvas (one WebGL context) and switch with `play()` / `pause()`.

## Documentation

| | |
| --- | --- |
| [Getting started](https://tezumie.github.io/ShaderMate/docs/getting-started/) | Install, first shader, compile errors |
| [Writing shaders](https://tezumie.github.io/ShaderMate/docs/writing-shaders/) | `mainImage` vs `main`, built-in uniforms, includes |
| [Uniforms](https://tezumie.github.io/ShaderMate/docs/uniforms/) | Types, live updates, tweens |
| [Multipass & channels](https://tezumie.github.io/ShaderMate/docs/multipass/) | Passes, ping-pong, video / audio / canvas inputs |
| [Options](https://tezumie.github.io/ShaderMate/docs/options/) · [Instance API](https://tezumie.github.io/ShaderMate/docs/instance-api/) | Reference |
| [ShaderToy & FragCoord.xyz](https://tezumie.github.io/ShaderMate/docs/shadertoy-fragcoord/) | Paste-compatibility |
| [Recipes](https://tezumie.github.io/ShaderMate/docs/recipes/) | Backgrounds, hover buttons, trails, many scenes on one canvas |

The docs live in [`site/docs/`](https://github.com/Tezumie/ShaderMate/tree/e1764736e10fb1521b70788bbf222e53bfe19a3c/site/docs/) as Markdown and the examples in [`site/examples/`](https://github.com/Tezumie/ShaderMate/tree/e1764736e10fb1521b70788bbf222e53bfe19a3c/site/examples/).

## Development

```bash
npm install
npm run dev          # library watch + the whole site at http://localhost:8080/
npm test             # build + unit tests
npm run build:site   # static site → _site/  (what GitHub Pages serves)
npm run preview      # serve _site/ locally
```

See [Contributing](https://tezumie.github.io/ShaderMate/docs/contributing/) for the repo layout and how to add an example or a docs page. `src/shaderMate.js` is the unchanged 1.x single-file library, still served from the old CDN path.

## License

MIT. The GUI script build bundles [lil-gui](https://github.com/georgealways/lil-gui) (MIT).