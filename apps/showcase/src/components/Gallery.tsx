import { useMemo, useState } from "react";
import { Search, X, Sparkles } from "lucide-react";
import rawCatalog from "../generated/catalog.json";
import type { CatalogItem } from "../types";
import { ProjectCard } from "./ProjectCard";
import { FeaturedHero } from "./FeaturedHero";

const catalog = rawCatalog as unknown as CatalogItem[];

const categories: { value: string; label: string }[] = [
  { value: "all", label: "全部" },
  { value: "ui-components", label: "UI 组件" },
  { value: "saas-dashboard", label: "SaaS 面板" },
  { value: "hero-sections", label: "Hero 首屏" },
  { value: "landing-pages", label: "落地页" },
  { value: "web-applications", label: "Web 应用" },
  { value: "interactions", label: "交互实验" },
  { value: "creative-web", label: "创意 Web" },
];

export function Gallery() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: catalog.length };
    for (const c of categories) {
      if (c.value === "all") continue;
      map[c.value] = catalog.filter((item) => item.category === c.value).length;
    }
    return map;
  }, []);

  const featured = useMemo(
    () => catalog.find((item) => item.featured),
    [],
  );

  const filteredItems = useMemo(() => {
    let list = catalog;
    if (category !== "all") {
      list = list.filter((item) => item.category === category);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tags.some((tag) => tag.toLowerCase().includes(q)),
      );
    }
    return list;
  }, [query, category]);

  const showFeatured = category === "all" && !query && featured;
  const gridItems = showFeatured
    ? filteredItems.filter((item) => item.id !== featured.id)
    : filteredItems;

  const hasFilters = category !== "all" || query.trim() !== "";

  function clearFilters() {
    setQuery("");
    setCategory("all");
  }

  return (
    <div className="gallery">
      <header className="gallery-header">
        <div className="gallery-brand">
          <span className="gallery-eyebrow">Acrelate UI Lab</span>
          <h1>精选网页 UI 与创意交互体验</h1>
          <p>以独立作品为核心的设计与交互实验室</p>
        </div>
      </header>

      <section className="gallery-controls" aria-label="作品筛选">
        <div className="search-box">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="搜索作品、标签…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="搜索作品"
          />
          {query && (
            <button
              className="search-clear"
              onClick={() => setQuery("")}
              aria-label="清除搜索"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="category-tabs" role="tablist" aria-label="分类筛选">
          {categories.map((c) => (
            <button
              key={c.value}
              role="tab"
              aria-selected={category === c.value}
              className={category === c.value ? "active" : ""}
              onClick={() => setCategory(c.value)}
            >
              {c.label}
              <span className="category-count">{counts[c.value]}</span>
            </button>
          ))}
        </div>

        {hasFilters && (
          <button className="filter-clear" onClick={clearFilters}>
            <X size={14} />
            清除筛选
          </button>
        )}
      </section>

      <main className="gallery-main" aria-label="作品列表">
        {showFeatured && <FeaturedHero item={featured} />}

        {gridItems.length > 0 ? (
          <section className="gallery-grid" aria-label="作品网格">
            {gridItems.map((item) => (
              <ProjectCard key={item.id} item={item} />
            ))}
          </section>
        ) : (
          <div className="gallery-empty">
            <Sparkles size={40} aria-hidden="true" />
            <p>没有找到符合条件的作品。</p>
            {hasFilters && (
              <button className="button-reset" onClick={clearFilters}>
                清除筛选
              </button>
            )}
          </div>
        )}
      </main>

      <footer className="gallery-footer">
        <p>Built and curated by Acrelate</p>
      </footer>
    </div>
  );
}
