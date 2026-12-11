import { Link } from "react-router-dom";
import { Monitor, Smartphone, Sun, Moon, ArrowUpRight } from "lucide-react";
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
          <span className="project-card-arrow" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <div className="project-card-body">
          <div className="project-card-meta">
            <span className="project-card-category">
              {categoryLabels[item.category] ?? item.category}
            </span>
            <span className="project-card-badges">
              {item.responsive && (
                <span title="响应式">
                  <Monitor size={14} />
                  <Smartphone size={14} />
                </span>
              )}
              {item.theme.includes("dark") ? (
                <span title="暗色主题">
                  <Moon size={14} />
                </span>
              ) : (
                <span title="亮色主题">
                  <Sun size={14} />
                </span>
              )}
            </span>
          </div>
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
