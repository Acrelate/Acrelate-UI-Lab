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
  const thumbnailUrl = `${import.meta.env.BASE_URL.replace(/\/$/, "")}${item.thumbnailPath}`;
  return (
    <article className="project-card">
      <Link
        to={`/preview/${item.id}`}
        className="project-card-link"
        aria-label={`${item.title}：打开 Live Preview`}
      >
        <div className="project-card-media">
          <img
            src={thumbnailUrl}
            alt={`${item.title} 实际 Demo 截图`}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="project-card-info">
          <div>
            <h3 className="project-card-title">
              {item.title}
              <ArrowUpRight size={16} />
            </h3>
            <p className="project-card-description">{item.description}</p>
          </div>
          <span className="project-card-meta">
            {categoryLabels[item.category] ?? item.category}
          </span>
        </div>
        <div className="project-card-technologies" aria-label="技术栈">
          {item.technologies.slice(0, 3).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </Link>
    </article>
  );
}
