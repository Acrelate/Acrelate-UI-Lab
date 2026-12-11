import { Link } from "react-router-dom";
import type { CatalogItem } from "../types";

interface ProjectCardProps {
  item: CatalogItem;
}

const categoryLabels: Record<string, string> = {
  "ui-components": "UI 组件",
  "saas-dashboard": "SaaS 面板",
  "hero-sections": "Hero 首屏",
  "landing-pages": "落地页",
  "web-applications": "Web 应用",
  interactions: "交互实验",
  "creative-web": "创意 Web",
};

export function ProjectCard({ item }: ProjectCardProps) {
  const thumbnailUrl = `${import.meta.env.BASE_URL.replace(/\/$/, "")}${item.thumbnailPath}`;
  return (
    <article className="project-card">
      <Link to={`/preview/${item.id}`} className="project-card-link">
        <div className="project-card-media">
          <img
            src={thumbnailUrl}
            alt={`${item.title} 封面`}
            loading="lazy"
          />
        </div>
        <div className="project-card-info">
          <h2 className="project-card-title">{item.title}</h2>
          <span className="project-card-meta">
            {categoryLabels[item.category] ?? item.category}
          </span>
        </div>
      </Link>
    </article>
  );
}
