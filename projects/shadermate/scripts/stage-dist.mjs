// UI Lab publishes dist/index.html. The official generator writes the site to _site/
// and the library to dist/, then copies that library into _site/lib/.
// After build:site, replace dist/ with the finished site. _site/ is left in place
// so `npm run preview` still serves it.
import { cp, mkdtemp, readFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.join(root, "_site");
const dist = path.join(root, "dist");

const required = [
  "index.html",
  "docs/index.html",
  "docs/getting-started/index.html",
  "docs/changelog/index.html",
  "examples/index.html",
  "examples/livecode/index.html",
  "examples/hero/index.html",
  "examples/buttons/index.html",
  "examples/basic/index.html",
  "examples/multipass/index.html",
  "examples/post-fx/index.html",
  "examples/mesh-gradient/index.html",
  "examples/raymarch/index.html",
  "examples/reaction-diffusion/index.html",
  "examples/metaballs/index.html",
  "examples/typography/index.html",
  "examples/canvas-texture/index.html",
  "lib/shadermate.js",
  "lib/shadermate.esm.js",
  "lib/shadermate-gui.js",
  "assets/site.css",
  "assets/landing.js",
  "assets/og.png",
];

if (!existsSync(path.join(site, "index.html"))) {
  throw new Error("_site/index.html 不存在：先运行官方 build:site");
}

const staging = await mkdtemp(path.join(tmpdir(), "shadermate-site-"));
try {
  await cp(site, staging, { recursive: true });
  await rm(dist, { recursive: true, force: true });
  await cp(staging, dist, { recursive: true });
} finally {
  await rm(staging, { recursive: true, force: true });
}

for (const relative of required) {
  if (!existsSync(path.join(dist, relative))) {
    throw new Error(`发布目录缺少官方站点文件: ${relative}`);
  }
}

const home = await readFile(path.join(dist, "index.html"), "utf8");
if (/(?:src|href)="\/(?:lib|assets)\//.test(home)) {
  throw new Error("首页仍有根路径资源，无法在 Showcase 子目录打开");
}
if (!home.includes('src="lib/shadermate-gui.js"') || !home.includes('src="assets/landing.js"')) {
  throw new Error("首页没有保留官方脚本入口");
}

const playground = await readFile(path.join(dist, "examples/livecode/index.html"), "utf8");
if (!playground.includes("../../lib/shadermate.esm.js")) {
  throw new Error("Playground 没有保留官方模块入口");
}

const quickStart = await readFile(path.join(dist, "docs/getting-started/index.html"), "utf8");
if (!quickStart.includes("<title>Quick start · ShaderMate docs</title>")) {
  throw new Error("文档 front matter 没有解析，标题仍是文件名");
}

console.log("已将官方 _site/ 写入 dist/。");
