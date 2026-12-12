import rawCatalog from "../generated/catalog.json";
import type { CatalogItem } from "../types";
import type { Locale } from "../i18n";

export type Catalog = CatalogItem[];

/** 与 generated/catalog.json 共享同一数组引用，目录在构建期生成。 */
export const catalog = rawCatalog as unknown as Catalog;

/** 与 schemas/project.schema.json 的 category 枚举保持一致。 */
export const categoryOrder = [
  "ui-components",
  "saas-dashboard",
  "hero-sections",
  "landing-pages",
  "web-applications",
  "interactions",
  "creative-web",
] as const;

export type Category = (typeof categoryOrder)[number];

const labels: Record<Locale, Record<"all" | Category, string>> = {
  "zh-CN": {
    all: "全部",
    "ui-components": "UI 组件",
    "saas-dashboard": "SaaS 面板",
    "hero-sections": "Hero 首屏",
    "landing-pages": "落地页",
    "web-applications": "Web 应用",
    interactions: "交互实验",
    "creative-web": "创意 Web",
  },
  en: {
    all: "All",
    "ui-components": "UI Components",
    "saas-dashboard": "SaaS Dashboards",
    "hero-sections": "Hero Sections",
    "landing-pages": "Landing Pages",
    "web-applications": "Web Applications",
    interactions: "Interactions",
    "creative-web": "Creative Web",
  },
};

export function categoryLabel(category: string, locale: Locale = "zh-CN"): string {
  return labels[locale][category as Category] ?? category;
}

export function getCategoryOptions(locale: Locale = "zh-CN"): { value: string; label: string }[] {
  return [
    { value: "all", label: labels[locale].all },
    ...categoryOrder.map((value) => ({ value, label: labels[locale][value] })),
  ];
}

/** 含重型动画 / WebGL，Preview 需要点击后再加载的分类。 */
export const HEAVY_CATEGORIES = new Set(["creative-web"]);

export function isHeavyCategory(category: string): boolean {
  return HEAVY_CATEGORIES.has(category);
}

export function getById(id: string | undefined): CatalogItem | undefined {
  if (!id) return undefined;
  return catalog.find((item) => item.id === id);
}

export function getFeatured(): CatalogItem | undefined {
  return catalog.find((item) => item.featured);
}

export function getCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const value of categoryOrder) {
    counts[value] = 0;
  }
  for (const item of catalog) {
    counts[item.category] = (counts[item.category] ?? 0) + 1;
  }
  return counts;
}

export function getCategoriesWithItems(): Category[] {
  const counts = getCategoryCounts();
  return categoryOrder.filter((value) => (counts[value] ?? 0) > 0);
}

export interface CatalogFilter {
  category?: string;
  theme?: "light" | "dark" | "";
  tag?: string;
  query?: string;
  /** 排序语言；省略时沿用目录顺序（精选优先）。 */
  sortLocale?: Locale;
}

/** 简单文本匹配：标题、描述、标签与技术栈。 */
export function matchesQuery(item: CatalogItem, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  return (
    item.title.toLowerCase().includes(q) ||
    item.description.toLowerCase().includes(q) ||
    item.tags.some((tag) => tag.toLowerCase().includes(q)) ||
    item.technologies.some((tech) => tech.toLowerCase().includes(q))
  );
}

export function filterCatalog(options: CatalogFilter): CatalogItem[] {
  const { category, theme, tag, query, sortLocale } = options;
  let list = catalog;
  if (category && category !== "all") {
    list = list.filter((item) => item.category === category);
  }
  if (theme) {
    list = list.filter((item) => item.theme.includes(theme));
  }
  if (tag) {
    list = list.filter((item) => item.tags.includes(tag));
  }
  if (query) {
    list = list.filter((item) => matchesQuery(item, query));
  }
  if (sortLocale) {
    // 目录本身已是精选优先，稳定排序只在其上按标题重排
    list = [...list].sort((a, b) => a.title.localeCompare(b.title, sortLocale));
  }
  return list;
}

export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const item of catalog) {
    for (const tag of item.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/**
 * 相关作品：同分类优先，按标签与技术栈重合度加权。
 * 结果不含该作品自身，最多返回 limit 个。
 */
export function relatedItems(item: CatalogItem, limit = 3): CatalogItem[] {
  return catalog
    .filter((other) => other.id !== item.id)
    .map((other) => {
      const tagOverlap = other.tags.filter((tag) => item.tags.includes(tag)).length;
      const techOverlap = other.technologies.filter((tech) =>
        item.technologies.includes(tech),
      ).length;
      return { other, score: (other.category === item.category ? 10 : 0) + tagOverlap + techOverlap };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.other);
}

/** 以 BASE_URL 为前缀拼接站内静态资源路径（path 以 / 开头）。 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path}`;
}

export function thumbnailUrl(item: CatalogItem): string {
  return withBase(item.thumbnailPath);
}

export function readmeUrl(item: CatalogItem): string {
  return withBase(`/projects/${item.id}/README.md`);
}

/** 发布后的项目目录（README、LICENSE 等所在位置），以 / 结尾。 */
export function projectBaseUrl(item: CatalogItem): string {
  return withBase(item.projectPath);
}

export function demoUrl(item: CatalogItem): string {
  return item.preview.href ?? withBase(`/demos/${item.id}/index.html`);
}
