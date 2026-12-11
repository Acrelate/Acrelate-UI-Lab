import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Search, X } from "lucide-react";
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
  const visibleCategories = categories.filter(
    (item) => item.value === "all" || counts[item.value] > 0,
  );

  const featured = useMemo(() => catalog.find((item) => item.featured), []);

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

  function scrollToProjects() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetId = showFeatured ? "featured" : "gallery-index";
    document.getElementById(targetId)?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <div className="gallery">
      <nav className="gallery-nav" aria-label="主导航">
        <Link to="/" className="gallery-nav-brand" aria-label="Acrelate UI Lab 首页">
          <img
            src={`${import.meta.env.BASE_URL}brand/icon-512.png`}
            alt=""
            className="gallery-nav-logo"
          />
          <span className="gallery-nav-wordmark">ACRELATE</span>
          <span className="gallery-nav-brand-divider">/</span>
          <span className="gallery-nav-brand-sub">UI LAB</span>
        </Link>
        <span className="gallery-nav-caption">Interface &amp; interaction studies</span>
        <div className="gallery-nav-right">
          <a
            href="https://acrelate.github.io/"
            className="gallery-nav-link gallery-nav-studio"
            target="_blank"
            rel="noreferrer"
          >
            Acrelate
            <ArrowUpRight size={14} />
          </a>
          <button
            className="gallery-nav-search"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label={searchOpen ? "关闭搜索" : "搜索"}
            aria-expanded={searchOpen}
            aria-controls="gallery-search"
          >
            <Search size={17} />
            <span>Search</span>
          </button>
          <a
            href="https://github.com/Acrelate/Acrelate-UI-Lab"
            className="gallery-nav-link gallery-nav-github"
            target="_blank"
            rel="noreferrer"
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </nav>

      <main className="gallery-content">
        <header className="gallery-hero">
          <div className="gallery-hero-heading">
            <span className="gallery-hero-eyebrow">Acrelate UI Lab · Interface &amp; interaction index</span>
            <h1>
              Interfaces,<br />
              <span>in the open.</span>
            </h1>
          </div>
          <div className="gallery-hero-aside">
            <span className="gallery-hero-index">
              {String(catalog.length).padStart(3, "0")} / Published studies
            </span>
            <p>
              从界面组件到交互实验。这里收录可查看源码、可实际操作、持续打磨的网页作品。
            </p>
            <button type="button" className="gallery-hero-scroll" onClick={scrollToProjects}>
              {showFeatured ? "浏览精选" : "查看结果"}
              <ArrowDown size={16} />
            </button>
          </div>
        </header>

        {searchOpen && (
          <div className="gallery-search-bar" id="gallery-search">
            <div className="gallery-search-input">
              <Search size={18} />
              <input
                type="search"
                placeholder="搜索作品、标签或技术…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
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

        <div className="gallery-categories" role="group" aria-label="作品分类">
          {visibleCategories.map((item) => (
            <button
              key={item.value}
              className={`gallery-category-pill ${category === item.value ? "active" : ""}`}
              onClick={() => setCategory(item.value)}
              aria-pressed={category === item.value}
            >
              {item.label}
              <span className="gallery-category-count">{counts[item.value]}</span>
            </button>
          ))}
          {hasFilters && (
            <button
              className="gallery-filter-clear"
              onClick={clearFilters}
              aria-label="清除所有筛选"
            >
              <X size={15} />
              <span>Reset</span>
            </button>
          )}
        </div>

        {showFeatured && <FeaturedHero item={featured} />}

        <section className="gallery-index" id="gallery-index" aria-labelledby="gallery-index-title">
          <div className="gallery-index-heading">
            <h2 id="gallery-index-title">
              <span>{showFeatured ? "02" : "01"} /</span> Published index
            </h2>
            <span>{String(filteredItems.length).padStart(2, "0")} entries</span>
          </div>
          <div className="gallery-grid">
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
          </div>
        </section>
      </main>

      <footer className="gallery-footer">
        <div className="gallery-footer-main">
          <div className="gallery-footer-brand">
            <img
              src={`${import.meta.env.BASE_URL}brand/icon-512.png`}
              alt=""
              className="gallery-footer-logo"
            />
            <span>/</span>
            <span>UI LAB</span>
          </div>
          <p>A curated index of interface &amp; creative interactive studies.</p>
        </div>
        <div className="gallery-footer-links">
          <a href="https://acrelate.github.io/" target="_blank" rel="noreferrer">
            Acrelate <ArrowUpRight size={14} />
          </a>
          <a
            href="https://github.com/Acrelate/Acrelate-UI-Lab"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight size={14} />
          </a>
          <a href={`${import.meta.env.BASE_URL}licenses/`} target="_blank" rel="noreferrer">
            Licenses <ArrowUpRight size={14} />
          </a>
        </div>
        <p className="gallery-footer-credit">Built and curated by Acrelate</p>
      </footer>
    </div>
  );
}
