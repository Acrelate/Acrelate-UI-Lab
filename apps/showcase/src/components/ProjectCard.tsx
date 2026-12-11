import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { CatalogItem } from "../types";
import { categoryLabel, thumbnailUrl } from "../lib/catalog";
import { actionLabel, useI18n } from "../i18n";
import { WorkBadges } from "./WorkBadges";

type CardVariant = "grid" | "row" | "compact";

interface ProjectCardProps {
  item: CatalogItem;
  /** grid：缩略图在上；row：缩略图与文字并排；compact：描述只留一行、不显示技术栈的紧凑行。 */
  variant?: CardVariant;
  /** 已按分类分组时关闭，避免重复显示分类名。 */
  showCategory?: boolean;
}

export function ProjectCard({ item, variant = "grid", showCategory = true }: ProjectCardProps) {
  const { t, locale } = useI18n();
  return (
    <article className={`project-card project-card--${variant}`}>
      {/* 卡片主体进入作品详情；Live Preview 是并列的第二个入口，链接之间不能互相嵌套 */}
      <Link
        to={`/projects/${item.id}`}
        className="project-card-link"
        aria-label={actionLabel(item.title, t("card.openDetail"), locale)}
      >
        <div className="project-card-media">
          <img
            src={thumbnailUrl(item)}
            alt={`${item.title} ${t("home.demoScreenshotAlt")}`}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="project-card-body">
          <h3 className="project-card-title">
            <span>{item.title}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </h3>
          <p className="project-card-description">{item.description}</p>
        </div>
        <div className="project-card-foot">
          {showCategory && (
            <span className="project-card-meta">{categoryLabel(item.category, locale)}</span>
          )}
          <WorkBadges item={item} />
        </div>
        {variant !== "compact" && (
          <ul className="project-card-tech" aria-label={t("card.techStack")}>
            {item.technologies.slice(0, 3).map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}
      </Link>
      <Link
        to={`/preview/${item.id}`}
        className="project-card-preview"
        aria-label={actionLabel(item.title, t("card.openPreview"), locale)}
      >
        {t("card.openPreview")}
        <ArrowUpRight size={14} aria-hidden="true" />
      </Link>
    </article>
  );
}
