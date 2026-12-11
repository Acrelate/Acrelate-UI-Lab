import { useMemo, useState } from "react";
import { Search, X, ArrowLeft, ArrowUpRight } from "lucide-react";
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
  const [searchOpen, setSearchOpen] = useState(false);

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
          item.tags.some((tag) => tag.toLowerCase().includes(q)) ||
          item.technologies.some((tech) => tech.toLowerCase().includes(q)),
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
      {/* Top Navigation */}
      <nav className="gallery-nav">
        <div className="gallery-nav-left">
          <a
            href="https://acrelate.github.io/"
            className="gallery-nav-back"
            target="_blank"
            rel="noreferrer"
          >
            <ArrowLeft size={16} />
            <span>ACRELATE</span>
          </a>
        </div>
        <div className="gallery-nav-brand">
          <img
            src={`${import.meta.env.BASE_URL}brand/icon-512.png`}
            alt="AL Logo"
            className="gallery-nav-logo"
          />
          <span className="gallery-nav-brand-divider">/</span>
          <span className="gallery-nav-brand-sub">UI LAB</span>
        </div>
        <div className="gallery-nav-right">
          <button
            className="gallery-nav-search"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label={searchOpen ? "关闭搜索" : "搜索"}
            aria-expanded={searchOpen}
            aria-controls="gallery-search"
          >
            <Search size={18} />
            <span>Search</span>
          </button>
          <a
            href="https://github.com/Acrelate/Acrelate-UI-Lab"
            className="gallery-nav-link"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
            <ArrowUpRight size={14} />
          </a>
        </div>
      </nav>

      {/* Hero Title */}
      <header className="gallery-hero">
        <span className="gallery-hero-eyebrow">Acrelate UI Lab</span>
        <h1>Interfaces. Experiments.<br />Experiences.</h1>
        <p>UI 设计、SaaS 界面、3D 场景、WebGL、创意网页</p>
      </header>

      {/* Search Bar (toggleable) */}
      {searchOpen && (
        <div className="gallery-search-bar" id="gallery-search">
          <div className="gallery-search-input">
            <Search size={18} />
            <input
              type="search"
              placeholder="搜索作品、标签…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              aria-label="搜索作品"
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="清除搜索">
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Category Pills */}
      <div className="gallery-categories" role="group" aria-label="作品分类">
        {categories.map((c) => (
          <button
            key={c.value}
            className={`gallery-category-pill ${category === c.value ? "active" : ""}`}
            onClick={() => setCategory(c.value)}
            aria-pressed={category === c.value}
          >
            {c.label}
            <span className="gallery-category-count">{counts[c.value]}</span>
          </button>
        ))}
        {hasFilters && (
          <button
            className="gallery-filter-clear"
            onClick={clearFilters}
            aria-label="清除所有筛选"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Featured Section */}
      {showFeatured && <FeaturedHero item={featured} />}

      {/* Project Grid */}
      <main className="gallery-grid" aria-label="作品列表">
        <p className="sr-only" role="status" aria-live="polite">
          {filteredItems.length} 个作品
        </p>
        {gridItems.length > 0 ? (
          gridItems.map((item) => <ProjectCard key={item.id} item={item} />)
        ) : (
          <div className="gallery-empty">
            <p>没有找到符合条件的作品</p>
            {hasFilters && (
              <button className="gallery-empty-clear" onClick={clearFilters}>
                清除筛选
              </button>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="gallery-footer">
        <div className="gallery-footer-brand">
          <img
            src={`${import.meta.env.BASE_URL}brand/icon-512.png`}
            alt="AL Logo"
            className="gallery-footer-logo"
          />
          <span>/</span>
          <span>UI LAB</span>
        </div>
        <p>A curated collection of web UI & creative interactive experiences</p>
        <p className="gallery-footer-credit">Built and curated by Acrelate</p>
      </footer>
    </div>
  );
}
