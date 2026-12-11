import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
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
  return (
    <article className="project-card">
      <Link to={`/preview/${item.id}`} className="project-card-link">
        <div className="project-card-media">
          <img
            src={item.thumbnailPath}
            alt={`${item.title} 封面`}
            loading="lazy"
          />
          <span className="project-card-category">
            {categoryLabels[item.category] ?? item.category}
          </span>
          <div className="project-card-overlay" aria-hidden="true">
            <span className="project-card-view">
              查看作品
              <ArrowUpRight size={16} />
            </span>
          </div>
        </div>
        <div className="project-card-body">
          <h2 className="project-card-title">{item.title}</h2>
          <p className="project-card-description">{item.description}</p>
          <div className="project-card-tags">
            {item.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="project-card-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
