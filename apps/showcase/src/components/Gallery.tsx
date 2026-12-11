import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import rawCatalog from "../generated/catalog.json";
import type { CatalogItem } from "../types";
import { ProjectCard } from "./ProjectCard";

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

  const items = useMemo(() => {
    let list: CatalogItem[] = catalog;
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

  return (
    <div className="gallery">
      <header className="gallery-header">
        <div className="gallery-brand">
          <h1>Acrelate UI Lab</h1>
          <p>精选网页 UI、SaaS 界面与创意交互体验</p>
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
            </button>
          ))}
        </div>
      </section>

      <main className="gallery-grid" aria-label="作品列表">
        {items.length > 0 ? (
          items.map((item) => <ProjectCard key={item.id} item={item} />)
        ) : (
          <div className="gallery-empty">
            <p>没有找到符合条件的作品。</p>
            <button
              className="button-reset"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
            >
              清除筛选
            </button>
          </div>
        )}
      </main>

      <footer className="gallery-footer">
        <p>Built and curated by Acrelate</p>
      </footer>
    </div>
  );
}
