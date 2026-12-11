import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronDown, LayoutGrid, List, Search, SearchX, X } from "lucide-react";
import {
  catalog,
  filterCatalog,
  getAllTags,
  getCategoryCounts,
  getCategoryOptions,
} from "../lib/catalog";
import {
  isDefaultExploreState,
  readExploreState,
  toExploreParams,
  type ExploreState,
} from "../lib/explore";
import { usePageMeta } from "../hooks/usePageMeta";
import { usePageReady } from "../hooks/usePageReady";
import { useI18n } from "../i18n";
import { ProjectCard } from "../components/ProjectCard";
import { SiteFooter } from "../components/SiteFooter";
import { SiteNav } from "../components/SiteNav";
import { SkipLink } from "../components/SkipLink";
import "../styles/explore.css";

const VISIBLE_TAGS = 16;

const themeOptions = [
  { value: "", key: "explore.themeAll" },
  { value: "light", key: "explore.themeLight" },
  { value: "dark", key: "explore.themeDark" },
] as const;

/** 宽屏下标签筛选默认展开；窄屏上它会把结果推到很下面，默认收起。 */
function prefersWideLayout(): boolean {
  return typeof window.matchMedia === "function" && window.matchMedia("(min-width: 900px)").matches;
}

export function ExplorePage() {
  const { t, locale } = useI18n();
  const [params, setParams] = useSearchParams();
  usePageMeta({ title: t("explore.title"), description: t("explore.metaDescription") });
  usePageReady();

  const state = useMemo(() => readExploreState(params), [params]);
  // 带着标签筛选打开时（分享链接）保持展开，让当前筛选可见
  const [tagsOpen, setTagsOpen] = useState(() => prefersWideLayout() || !!readExploreState(params).tag);
  const counts = useMemo(() => getCategoryCounts(), []);
  const categoryOptions = useMemo(() => getCategoryOptions(locale), [locale]);
  const allTags = useMemo(() => getAllTags(), []);

  // 已选标签不在常用标签里时（来自分享链接）补进列表
  const visibleTags = useMemo(() => {
    const top = allTags.slice(0, VISIBLE_TAGS);
    if (state.tag && !top.some((entry) => entry.tag === state.tag)) {
      top.push(allTags.find((entry) => entry.tag === state.tag) ?? { tag: state.tag, count: 0 });
    }
    return top;
  }, [allTags, state.tag]);

  const results = useMemo(
    () =>
      filterCatalog({
        category: state.category,
        theme: state.theme,
        tag: state.tag,
        query: state.query,
        sortLocale: state.sort === "title" ? locale : undefined,
      }),
    [state, locale],
  );
  const filtered = !isDefaultExploreState(state);

  // 筛选条件原地写入 URL：可以分享、刷新后保留，且不挤占历史记录
  function patch(changes: Partial<ExploreState>) {
    setParams(toExploreParams({ ...state, ...changes }), { replace: true });
  }

  return (
    <div className="page-surface explore">
      <SkipLink />
      <SiteNav />
      <main id="main-content" tabIndex={-1} className="page-main explore-main">
        <header className="page-header">
          <span className="kicker kicker-accent">01 / Full index</span>
          <h1>{t("explore.title")}</h1>
          <p>{t("explore.subtitle")}</p>
        </header>

        <div className="explore-toolbar">
          <div className="search-field search-field-wide">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              placeholder={t("explore.searchPlaceholder")}
              aria-label={t("explore.searchLabel")}
              value={state.query}
              onChange={(event) => patch({ query: event.target.value })}
            />
            {state.query && (
              <button
                type="button"
                className="search-clear"
                onClick={() => patch({ query: "" })}
                aria-label={t("explore.clearSearch")}
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="segmented" role="group" aria-label={t("explore.sort")}>
            <button
              type="button"
              className={state.sort === "featured" ? "is-active" : ""}
              aria-pressed={state.sort === "featured"}
              onClick={() => patch({ sort: "featured" })}
            >
              {t("explore.sortFeatured")}
            </button>
            <button
              type="button"
              className={state.sort === "title" ? "is-active" : ""}
              aria-pressed={state.sort === "title"}
              onClick={() => patch({ sort: "title" })}
            >
              {t("explore.sortTitle")}
            </button>
          </div>

          <div className="segmented" role="group" aria-label={t("explore.density")}>
            <button
              type="button"
              className={state.density === "comfortable" ? "is-active" : ""}
              aria-pressed={state.density === "comfortable"}
              aria-label={t("explore.densityComfortable")}
              title={t("explore.densityComfortable")}
              onClick={() => patch({ density: "comfortable" })}
            >
              <LayoutGrid size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={state.density === "compact" ? "is-active" : ""}
              aria-pressed={state.density === "compact"}
              aria-label={t("explore.densityCompact")}
              title={t("explore.densityCompact")}
              onClick={() => patch({ density: "compact" })}
            >
              <List size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="explore-filters" role="region" aria-label={t("explore.filters")}>
          <div className="filter-row">
            <span className="filter-row-label" id="explore-category-label">
              {t("explore.categories")}
            </span>
            <div className="filter-options" role="group" aria-labelledby="explore-category-label">
              {categoryOptions
                .filter((option) => option.value === "all" || (counts[option.value] ?? 0) > 0)
                .map((option) => {
                  const active = state.category === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      className={`pill${active ? " is-active" : ""}`}
                      aria-pressed={active}
                      onClick={() => patch({ category: option.value })}
                    >
                      {option.label}{" "}
                      <span className="pill-count">
                        {option.value === "all" ? catalog.length : counts[option.value]}
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>

          <div className="filter-row">
            <span className="filter-row-label" id="explore-theme-label">
              {t("explore.theme")}
            </span>
            <div className="filter-options" role="group" aria-labelledby="explore-theme-label">
              {themeOptions.map(({ value, key }) => {
                const active = state.theme === value;
                return (
                  <button
                    key={value || "all"}
                    type="button"
                    className={`pill${active ? " is-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => patch({ theme: value })}
                  >
                    {t(key)}
                  </button>
                );
              })}
            </div>
          </div>

          {visibleTags.length > 0 && (
            <div className="filter-row">
              <button
                type="button"
                id="explore-tag-label"
                className="filter-row-toggle"
                aria-expanded={tagsOpen}
                aria-controls="explore-tag-options"
                onClick={() => setTagsOpen((open) => !open)}
              >
                {t("explore.tags")}
                {/* 空格只进入可访问名称：flex 布局下不产生可见间隙 */}
                {!tagsOpen && state.tag && (
                  <>
                    {" "}
                    <span className="filter-row-value">{state.tag}</span>
                  </>
                )}
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              <div
                id="explore-tag-options"
                className="filter-options"
                role="group"
                aria-labelledby="explore-tag-label"
                hidden={!tagsOpen}
              >
                {visibleTags.map(({ tag, count }) => {
                  const active = state.tag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      className={`pill pill-chip${active ? " is-active" : ""}`}
                      aria-pressed={active}
                      onClick={() => patch({ tag: active ? "" : tag })}
                    >
                      {tag}{" "}
                      <span className="pill-count">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <section aria-labelledby="explore-results-title">
          <div className="section-heading">
            <h2 id="explore-results-title">
              <span>{String(results.length).padStart(2, "0")}</span> {t("explore.resultsCount")}
            </h2>
            {filtered && (
              <button type="button" className="text-link text-link-button" onClick={() => patch({ query: "", category: "all", theme: "", tag: "" })}>
                <X size={14} aria-hidden="true" />
                {t("explore.clearAll")}
              </button>
            )}
          </div>
          <p className="sr-only" role="status">
            {results.length} {t("explore.resultsCount")}
          </p>
          {results.length > 0 ? (
            <ul className={state.density === "compact" ? "card-list" : "card-grid"}>
              {results.map((item) => (
                <li key={item.id}>
                  <ProjectCard
                    item={item}
                    variant={state.density === "compact" ? "compact" : "grid"}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <SearchX size={28} aria-hidden="true" />
              <p>{t("explore.noResults")}</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => patch({ query: "", category: "all", theme: "", tag: "" })}
              >
                {t("explore.clearAll")}
              </button>
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
