import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, Search } from "lucide-react";
import {
  categoryLabel,
  categoryOrder,
  catalog,
  getFeatured,
} from "../lib/catalog";
import { EXPLORE_DEFAULTS, toExploreParams } from "../lib/explore";
import { staggerDelay } from "../lib/motion";
import { usePageMeta } from "../hooks/usePageMeta";
import { usePageReady } from "../hooks/usePageReady";
import { useI18n } from "../i18n";
import { FeaturedHero } from "./FeaturedHero";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SiteFooter } from "./SiteFooter";
import { SiteNav } from "./SiteNav";
import { SkipLink } from "./SkipLink";

export function Gallery() {
  const { t, locale } = useI18n();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  usePageMeta({ title: "Acrelate UI Lab", description: t("home.metaDescription") });
  usePageReady();

  const featured = useMemo(() => getFeatured(), []);
  // 精选作品已在上方单独呈现，分类行里不再重复
  const sections = useMemo(() => {
    const rest = catalog.filter((item) => item.id !== featured?.id);
    return categoryOrder
      .map((value) => ({
        value,
        items: rest.filter((item) => item.category === value).slice(0, 3),
        total: catalog.filter((item) => item.category === value).length,
      }))
      .filter((section) => section.items.length > 0);
  }, [featured]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = toExploreParams({ ...EXPLORE_DEFAULTS, query: query.trim() });
    const search = params.toString();
    navigate(`/explore${search ? `?${search}` : ""}`);
  }

  function scrollToWork() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = document.getElementById(featured ? "featured" : "home-categories");
    target?.scrollIntoView?.({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  return (
    <div className="page-surface home">
      <SkipLink />
      <SiteNav />
      <main id="main-content" tabIndex={-1} className="page-main home-main">
        <header className="home-hero">
          <div className="home-hero-glow" aria-hidden="true" />
          <div className="home-hero-heading">
            <span className="kicker kicker-accent rise" style={staggerDelay(0)}>
              {t("home.eyebrow")}
            </span>
            <h1 className="rise" style={staggerDelay(90)}>
              {t("home.titleA")}
              <br />
              <span>{t("home.titleB")}</span>
            </h1>
          </div>
          <div className="home-hero-aside rise" style={staggerDelay(220)}>
            <span className="home-hero-index">
              {String(catalog.length).padStart(2, "0")} {t("home.publishedCount")}
            </span>
            <p>{t("home.intro")}</p>
            <form className="search-field" role="search" onSubmit={submitSearch}>
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                placeholder={t("home.searchPlaceholder")}
                aria-label={t("home.searchLabel")}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <button type="submit" className="search-submit">
                {t("home.searchSubmit")}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </form>
            <button type="button" className="home-hero-scroll" onClick={scrollToWork}>
              {t("home.browseFeatured")}
              <ArrowDown size={16} aria-hidden="true" />
            </button>
          </div>
        </header>

        {featured && (
          <Reveal>
            <FeaturedHero item={featured} />
          </Reveal>
        )}

        <section className="home-categories" id="home-categories" aria-labelledby="home-categories-title">
          <SectionHeading id="home-categories-title" index="02" title="Category index">
            <Link to="/explore" className="text-link">
              {t("explore.title")}
              <ArrowUpRight className="icon-shift" size={14} aria-hidden="true" />
            </Link>
          </SectionHeading>
          {sections.map((section) => (
            <Reveal key={section.value} className="home-category">
              <div className="home-category-aside">
                <h3>{categoryLabel(section.value, locale)}</h3>
                <span className="home-category-count">
                  {String(section.total).padStart(2, "0")}
                </span>
                <Link
                  to={`/explore?${toExploreParams({ ...EXPLORE_DEFAULTS, category: section.value })}`}
                  className="text-link"
                >
                  {t("home.viewAll")}
                  <ArrowUpRight className="icon-shift" size={14} aria-hidden="true" />
                </Link>
              </div>
              <ul className="home-category-cards">
                {section.items.map((item) => (
                  <li key={item.id}>
                    <ProjectCard item={item} variant="row" showCategory={false} />
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </section>

        <Reveal>
          <section className="home-cta" aria-labelledby="home-cta-title">
            <div className="home-cta-text">
              <span className="kicker kicker-accent">03 / Full index</span>
              <h2 id="home-cta-title">{t("home.ctaTitle")}</h2>
              <p>{t("home.ctaBody")}</p>
            </div>
            <Link to="/explore" className="btn btn-primary">
              {t("home.ctaAction")}
              <ArrowUpRight className="icon-shift" size={18} aria-hidden="true" />
            </Link>
          </section>
        </Reveal>
      </main>
      <SiteFooter />
    </div>
  );
}
