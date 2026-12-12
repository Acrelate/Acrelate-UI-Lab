import { parse } from "acorn";
import { simple } from "acorn-walk";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const distDir = path.join(root, "apps", "showcase", "dist");
const catalogPath = path.join(root, "apps", "showcase", "src", "generated", "catalog.json");
const seenAssets = new Set();

async function assertFile(filePath) {
  let details;
  try {
    details = await stat(filePath);
  } catch {
    throw new Error(`构建产物缺少文件: ${filePath}`);
  }
  if (!details.isFile()) throw new Error(`构建产物路径不是文件: ${filePath}`);
}

async function directoryNames(dir) {
  try {
    return (await readdir(dir, { withFileTypes: true }))
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

function resolveReference(assetPath, reference) {
  const clean = reference.trim().split(/[?#]/, 1)[0];
  if (!clean || /^(?:[a-z]+:|\/\/)/i.test(clean) || clean.endsWith("/")) return null;
  const decoded = decodeURIComponent(clean);
  let target;
  if (decoded.startsWith("/")) {
    const base = process.env.BASE_URL || "/";
    const normalizedBase = base.endsWith("/") ? base : `${base}/`;
    if (normalizedBase !== "/" && !decoded.startsWith(normalizedBase)) {
      throw new Error(`资源 URL 与 BASE_URL 不匹配: ${decoded}`);
    }
    const relative = normalizedBase === "/" ? decoded.slice(1) : decoded.slice(normalizedBase.length);
    target = path.resolve(distDir, relative);
  } else {
    target = path.resolve(path.dirname(assetPath), decoded);
  }
  if (!target.startsWith(distDir + path.sep)) {
    throw new Error(`资源引用越出发布目录: ${reference}`);
  }
  return target;
}

function attributeValues(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]+)"|'([^']+)'|([^\\s>]+))`, "i"));
  if (!match) return [];
  let value = match[1] ?? match[2] ?? match[3];
  if (match[3] && tag.endsWith("/>") && value.endsWith("/") && !value.endsWith("./")) value = value.slice(0, -1);
  if (name === "srcset") {
    return value.split(",").map((candidate) => candidate.trim().split(/\s+/, 1)[0]);
  }
  return [value];
}

async function verifyAsset(assetPath) {
  const extension = path.extname(assetPath).toLowerCase();
  if (![".css", ".js", ".mjs"].includes(extension) || seenAssets.has(assetPath)) return;
  seenAssets.add(assetPath);
  if (extension === ".css") await verifyCss(assetPath);
  else await verifyJs(assetPath);
}

async function verifyReference(assetPath, reference) {
  const target = resolveReference(assetPath, reference);
  if (!target) return;
  await assertFile(target);
  await verifyAsset(target);
}

async function verifyCssContent(assetPath, css) {
  const references = [];
  for (const match of css.matchAll(/\burl\(\s*(?:"([^"]+)"|'([^']+)'|([^)"'\s]+))\s*\)/gi)) {
    references.push(match[1] ?? match[2] ?? match[3]);
  }
  for (const match of css.matchAll(/@import\s+["']([^"']+)["']/gi)) {
    references.push(match[1]);
  }
  for (const reference of references) await verifyReference(assetPath, reference);
}

async function verifyCss(assetPath) {
  await verifyCssContent(assetPath, await readFile(assetPath, "utf8"));
}

async function verifyJsContent(assetPath, source) {
  const references = [];
  // Documentation bundles contain import examples inside strings and templates.
  const program = parse(source, { ecmaVersion: "latest", sourceType: "module" });
  function collect(node) {
    if (typeof node?.value === "string") references.push(node.value);
  }
  simple(program, {
    ImportDeclaration: node => collect(node.source),
    ExportNamedDeclaration: node => collect(node.source),
    ExportAllDeclaration: node => collect(node.source),
    ImportExpression: node => collect(node.source),
    NewExpression(node) {
      const [target, base] = node.arguments;
      if (node.callee.name === "URL" && base?.object?.type === "MetaProperty" &&
          base.object.meta.name === "import" && base.property.name === "url") collect(target);
    },
  });
  for (const reference of references) await verifyReference(assetPath, reference);
}

async function verifyJs(assetPath) {
  await verifyJsContent(assetPath, await readFile(assetPath, "utf8"));
}

async function verifyHtml(htmlPath) {
  const html = await readFile(htmlPath, "utf8");
  if (/Program Files[\\/]Git/i.test(html)) {
    throw new Error(`检测到错误的 Git Bash 路径转换: ${htmlPath}`);
  }
  const tags = html.match(/<(?:script|img|link|source|video|audio|iframe)\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    for (const name of ["src", "href", "srcset", "poster"]) {
      for (const reference of attributeValues(tag, name)) {
        await verifyReference(htmlPath, reference);
      }
    }
  }
  for (const match of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    await verifyCssContent(htmlPath, match[1]);
  }
  for (const match of html.matchAll(/<script\b[^>]*type=["']module["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    await verifyJsContent(htmlPath, match[1]);
  }
}

async function verifyMarkdown(readmePath) {
  const markdown = await readFile(readmePath, "utf8");
  for (const match of markdown.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    let reference = match[1].trim().split(/\s+/, 1)[0];
    if (reference.startsWith("<") && reference.endsWith(">")) reference = reference.slice(1, -1);
    if (!reference || reference.startsWith("#")) continue;
    const target = resolveReference(readmePath, reference);
    if (target) await assertFile(target);
  }
}

async function main() {
  const indexPath = path.join(distDir, "index.html");
  await assertFile(indexPath);
  const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
  if (!Array.isArray(catalog)) throw new Error("Catalog 必须是数组。");
  if (catalog.some((item) => item.status !== "published")) {
    throw new Error("Catalog 包含非 published 项目。");
  }

  const ids = catalog.map((item) => item.id);
  if (new Set(ids).size !== ids.length) throw new Error("Catalog 包含重复项目 ID。");
  const expected = [...ids].sort();
  for (const kind of ["demos", "projects"]) {
    const actual = await directoryNames(path.join(distDir, kind));
    const unexpected = actual.filter((name) => !expected.includes(name));
    if (unexpected.length) {
      throw new Error(`${kind}/ 包含未发布项目: ${unexpected.join(", ")}`);
    }
  }

  for (const item of catalog) {
    const demoIndex = path.join(distDir, "demos", item.id, "index.html");
    const projectPublic = path.join(distDir, "projects", item.id);
    const thumbnail = path.resolve(projectPublic, item.thumbnail);
    if (!thumbnail.startsWith(projectPublic + path.sep)) {
      throw new Error(`${item.id} thumbnail 路径越出项目目录。`);
    }
    if (item.projectPath !== `/projects/${item.id}/` ||
        item.thumbnailPath !== `/projects/${item.id}/${item.thumbnail}`) {
      throw new Error(`${item.id} Catalog 预览路径与项目 ID 不一致。`);
    }
    const readme = path.join(projectPublic, "README.md");
    const externalPreview = typeof item.preview?.href === "string";
    const checks = [assertFile(readme), assertFile(thumbnail)];
    if (!externalPreview) checks.unshift(assertFile(demoIndex));
    await Promise.all(checks);
    const contentChecks = [verifyMarkdown(readme)];
    if (!externalPreview) contentChecks.unshift(verifyHtml(demoIndex));
    await Promise.all(contentChecks);
  }
  await verifyHtml(indexPath);
  console.log(`构建产物校验通过：${catalog.length} 个已发布项目。`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
