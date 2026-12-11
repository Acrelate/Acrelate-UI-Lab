import { useEffect } from "react";
import { withBase } from "../lib/catalog";

export interface PageMeta {
  /** 不含站名后缀的页面标题。 */
  title: string;
  description?: string;
  /** Open Graph 类型；作品详情页使用 article。 */
  type?: "website" | "article";
  /** 站内图片路径（以 / 开头），会解析为绝对地址。 */
  image?: string;
}

const SITE_NAME = "Acrelate UI Lab";

function setMetaTag(attribute: "name" | "property", key: string, content: string | null) {
  const selector = `meta[${attribute}="${key}"]`;
  const element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!content) {
    element?.remove();
    return;
  }
  const target = element ?? document.createElement("meta");
  if (!element) {
    target.setAttribute(attribute, key);
    document.head.appendChild(target);
  }
  target.setAttribute("content", content);
}

/**
 * 路由切换时同步 document.title 与分享摘要。
 * 站点使用 HashRouter，爬虫看到的始终是 index.html 里的静态摘要；
 * 这里的更新服务于会执行脚本的运行环境（如应用内浏览器）。
 */
export function usePageMeta({ title, description, type = "website", image }: PageMeta) {
  useEffect(() => {
    const fullTitle = title === SITE_NAME ? title : `${title} · ${SITE_NAME}`;
    const absoluteImage = image ? new URL(withBase(image), window.location.origin).href : null;

    document.title = fullTitle;
    setMetaTag("name", "description", description ?? null);
    setMetaTag("property", "og:title", fullTitle);
    setMetaTag("property", "og:description", description ?? null);
    setMetaTag("property", "og:type", type);
    setMetaTag("property", "og:image", absoluteImage);
  }, [title, description, type, image]);
}
