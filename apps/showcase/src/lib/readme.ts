import DOMPurify from "dompurify";
import { marked } from "marked";

const HAS_SCHEME = /^[a-z][a-z\d+.-]*:/i;

/**
 * 把 README 内的相对引用解析到发布后的项目目录。
 * 绝对地址、根相对路径与页内锚点原样保留。
 */
function resolveAgainst(base: string, reference: string): string {
  if (!reference || reference.startsWith("#") || reference.startsWith("/") || HAS_SCHEME.test(reference)) {
    return reference;
  }
  const cut = reference.search(/[?#]/);
  const path = cut === -1 ? reference : reference.slice(0, cut);
  const suffix = cut === -1 ? "" : reference.slice(cut);
  const segments = base.replace(/\/+$/, "").split("/");
  for (const part of path.split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") segments.pop();
    else segments.push(part);
  }
  return `${segments.join("/")}${suffix}`;
}

function resolveSrcset(base: string, srcset: string): string {
  return srcset
    .split(",")
    .map((candidate) => {
      const [url, ...descriptor] = candidate.trim().split(/\s+/);
      return [resolveAgainst(base, url), ...descriptor].join(" ");
    })
    .join(", ");
}

/** README 自带一级标题；页面内保留唯一的 h1，正文标题整体降一级。 */
function demoteHeadings(root: DocumentFragment) {
  for (const heading of root.querySelectorAll("h1, h2, h3, h4, h5")) {
    const replacement = document.createElement(`h${Number(heading.tagName[1]) + 1}`);
    for (const { name, value } of heading.attributes) {
      replacement.setAttribute(name, value);
    }
    replacement.replaceChildren(...heading.childNodes);
    heading.replaceWith(replacement);
  }
}

/**
 * 把项目 README 渲染为可安全注入的 HTML。
 * README 是仓库内的第一方内容，但展示站与主应用同源，渲染前仍统一净化。
 *
 * @param markdown README 源文件
 * @param projectBase 发布后的项目目录（以 / 结尾），相对链接以此解析
 */
export function renderReadme(markdown: string, projectBase: string): string {
  const template = document.createElement("template");
  template.innerHTML = DOMPurify.sanitize(marked.parse(markdown, { async: false }));

  for (const link of template.content.querySelectorAll("a")) {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#")) continue;
    link.setAttribute("href", resolveAgainst(projectBase, href));
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noreferrer noopener");
  }

  for (const image of template.content.querySelectorAll("img")) {
    const src = image.getAttribute("src");
    if (src) image.setAttribute("src", resolveAgainst(projectBase, src));
    const srcset = image.getAttribute("srcset");
    if (srcset) image.setAttribute("srcset", resolveSrcset(projectBase, srcset));
    image.setAttribute("loading", "lazy");
    image.setAttribute("decoding", "async");
  }

  demoteHeadings(template.content);
  return template.innerHTML;
}
