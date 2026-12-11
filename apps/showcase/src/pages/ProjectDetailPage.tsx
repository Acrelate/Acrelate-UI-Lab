import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, FileText, Play } from "lucide-react";
import type { CatalogItem } from "../types";
import {
  categoryLabel,
  demoUrl,
  getById,
  projectBaseUrl,
  readmeUrl,
  relatedItems,
  thumbnailUrl,
} from "../lib/catalog";
import { renderReadme } from "../lib/readme";
import { usePageMeta } from "../hooks/usePageMeta";
import { usePageReady } from "../hooks/usePageReady";
import { actionLabel, useI18n } from "../i18n";
import { NotFound } from "../components/NotFound";
import { SectionHeading } from "../components/SectionHeading";
import { SiteFooter } from "../components/SiteFooter";
import { SiteNav } from "../components/SiteNav";
import { SkipLink } from "../components/SkipLink";
import { WorkBadges } from "../components/WorkBadges";
import "../styles/detail.css";

type ReadmeState =
  | { status: "loading" }
  | { status: "ready"; html: string }
  | { status: "error" };

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useI18n();
  const item = getById(id);

  usePageMeta({
    title: item ? item.title : t("notfound.workMissing"),
    description: item?.description,
    type: item ? "article" : "website",
    image: item?.thumbnailPath,
  });
  usePageReady();

  if (!item) return <NotFound />;
  return <DetailContent key={item.id} item={item} />;
}

function DetailContent({ item }: { item: CatalogItem }) {
  const { t, locale } = useI18n();
  const [readme, setReadme] = useState<ReadmeState>({ status: "loading" });
  const related = useMemo(() => relatedItems(item, 3), [item]);

  useEffect(() => {
    let cancelled = false;
    setReadme({ status: "loading" });
    fetch(readmeUrl(item))
      .then((response) => {
        if (!response.ok) throw new Error(`README request failed: ${response.status}`);
        return response.text();
      })
      .then((markdown) => {
        if (!cancelled) {
          setReadme({ status: "ready", html: renderReadme(markdown, projectBaseUrl(item)) });
        }
      })
      .catch(() => {
        if (!cancelled) setReadme({ status: "error" });
      });
    return () => {
      cancelled = true;
    };
  }, [item]);

  // README 里的页内锚点不能改写 location.hash：HashRouter 会把它当成路由跳转
  function handleReadmeClick(event: MouseEvent<HTMLDivElement>) {
    const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;
    event.preventDefault();
    try {
      const id = decodeURIComponent((anchor.getAttribute("href") ?? "").slice(1));
      document.getElementById(id)?.scrollIntoView?.({ block: "start" });
    } catch {
      // 非法的锚点编码，保持当前页面
    }
  }

  const previewLabel = actionLabel(item.title, t("card.openPreview"), locale);

  return (
    <div className="page-surface detail">
      <SkipLink />
      <SiteNav />
      <main id="main-content" tabIndex={-1} className="page-main detail-main">
        <nav className="breadcrumb" aria-label={t("detail.breadcrumb")}>
          <Link to="/explore" className="text-link text-link-button">
            <ArrowLeft size={15} aria-hidden="true" />
            {t("detail.backToExplore")}
          </Link>
        </nav>

        <header className="detail-header">
          <div className="detail-header-text">
            <span className="kicker kicker-accent">
              {item.featured ? `${t("detail.featured")} · ` : ""}
              {categoryLabel(item.category, locale)}
            </span>
            <h1>{item.title}</h1>
            <p className="detail-description">{item.description}</p>
            <WorkBadges item={item} showTrust />
            <div className="detail-actions">
              <Link to={`/preview/${item.id}`} className="btn btn-primary">
                <Play size={16} aria-hidden="true" />
                {t("detail.openPreview")}
              </Link>
              <a href={demoUrl(item)} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <ArrowUpRight className="icon-shift" size={16} aria-hidden="true" />
                {t("detail.openDemoTab")}
              </a>
            </div>
          </div>
          <Link to={`/preview/${item.id}`} className="detail-media" aria-label={previewLabel}>
            <img
              src={thumbnailUrl(item)}
              alt={`${item.title} ${t("home.demoScreenshotAlt")}`}
              fetchPriority="high"
              decoding="async"
            />
          </Link>
        </header>

        <section className="detail-facts" aria-label={t("detail.overview")}>
          <div className="detail-fact">
            <h2>{t("detail.tech")}</h2>
            <ul className="chip-list">
              {item.technologies.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          <div className="detail-fact">
            <h2>{t("detail.tags")}</h2>
            <ul className="chip-list">
              {item.tags.map((tag) => (
                <li key={tag} className="chip chip-muted">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          <div className="detail-fact">
            <h2>{t("detail.sources")}</h2>
            <ul className="detail-sources">
              <li>
                <a href={item.source.repository} target="_blank" rel="noreferrer" className="text-link">
                  {t("detail.viewSource")}
                  <ArrowUpRight className="icon-shift" size={14} aria-hidden="true" />
                </a>
              </li>
              {item.source.upstream && (
                <li>
                  <a href={item.source.upstream} target="_blank" rel="noreferrer" className="text-link">
                    {item.source.upstreamLabel ?? t("detail.viewOriginal")}
                    <ArrowUpRight className="icon-shift" size={14} aria-hidden="true" />
                  </a>
                </li>
              )}
              <li>
                <a href={readmeUrl(item)} target="_blank" rel="noreferrer" className="text-link">
                  <FileText size={14} aria-hidden="true" />
                  {t("detail.viewReadme")}
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section className="detail-section" aria-labelledby="detail-readme-title">
          <SectionHeading id="detail-readme-title" index="01" title={t("detail.readmeTitle")}>
            <a href={readmeUrl(item)} target="_blank" rel="noreferrer" className="text-link">
              {t("detail.viewReadme")}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </SectionHeading>
          <div className="detail-readme" onClick={handleReadmeClick}>
            {readme.status === "loading" && (
              <p className="detail-status" role="status">
                {t("route.loading")}
              </p>
            )}
            {readme.status === "error" && (
              <p className="detail-status" role="status">
                {t("detail.readmeUnavailable")}
              </p>
            )}
            {readme.status === "ready" && (
              // README 为仓库内第一方内容，renderReadme 已净化并解析相对链接
              <div className="markdown-body" dangerouslySetInnerHTML={{ __html: readme.html }} />
            )}
          </div>
        </section>

        <section className="detail-section" aria-labelledby="detail-related-title">
          <SectionHeading id="detail-related-title" index="02" title={t("detail.related")} />
          {related.length > 0 ? (
            <ul className="detail-related">
              {related.map((other) => (
                <li key={other.id}>
                  <Link to={`/projects/${other.id}`} className="detail-related-card">
                    <span className="detail-related-media">
                      <img
                        src={thumbnailUrl(other)}
                        alt={`${other.title} ${t("home.demoScreenshotAlt")}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="detail-related-info">
                      <span className="detail-related-title">
                        {other.title}
                        <ArrowUpRight className="icon-shift" size={14} aria-hidden="true" />
                      </span>
                      <span className="detail-related-meta">
                        {categoryLabel(other.category, locale)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="detail-status">{t("detail.relatedEmpty")}</p>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
