import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { CatalogItem } from "../types";
import { categoryLabel, thumbnailUrl } from "../lib/catalog";
import { actionLabel, useI18n } from "../i18n";

interface FeaturedHeroProps {
  item: CatalogItem;
}

export function FeaturedHero({ item }: FeaturedHeroProps) {
  const { t, locale } = useI18n();
  return (
    <section className="featured-hero" id="featured" aria-labelledby="featured-title">
      <div className="featured-hero-header">
        <span>01 / Featured study</span>
        <span>Selected by Acrelate UI Lab</span>
      </div>
      {/* 整块图文由 “View study” 的点击层覆盖并进入详情页；Live Preview 抬在其上，两个入口互不嵌套 */}
      <div className="featured-hero-body">
        <div className="featured-hero-media">
          <img
            src={thumbnailUrl(item)}
            alt={`${item.title} ${t("home.demoScreenshotAlt")}`}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="featured-hero-info">
          <span className="featured-hero-label">
            FIG. 001 · {categoryLabel(item.category, locale)}
          </span>
          <h2 className="featured-hero-title" id="featured-title">
            {item.title}
          </h2>
          <p className="featured-hero-description">{item.description}</p>
          <ul className="featured-hero-tags" aria-label={t("card.techStack")}>
            {item.technologies.slice(0, 4).map((tech) => (
              <li key={tech} className="featured-hero-tag">
                {tech}
              </li>
            ))}
          </ul>
          <div className="featured-hero-actions">
            <Link
              to={`/projects/${item.id}`}
              className="featured-hero-action featured-hero-action--primary"
              aria-label={actionLabel(item.title, t("card.openDetail"), locale)}
            >
              {t("home.viewStudyAction")}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link
              to={`/preview/${item.id}`}
              className="featured-hero-action featured-hero-action--preview"
              aria-label={actionLabel(item.title, t("card.openPreview"), locale)}
            >
              {t("home.openLivePreviewAction")}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
      <div className="featured-hero-caption">
        <span>Actual demo screenshot · Static gallery preview</span>
        <span>
          {item.license} · {item.responsive ? t("card.responsive") : t("card.desktopOnly")}
        </span>
      </div>
    </section>
  );
}
