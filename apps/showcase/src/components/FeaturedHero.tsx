import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { CatalogItem } from "../types";

interface FeaturedHeroProps {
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

export function FeaturedHero({ item }: FeaturedHeroProps) {
  return (
    <section className="featured-hero" aria-label="精选作品">
      <div className="featured-hero-media">
        <img src={item.thumbnailPath} alt={`${item.title} 封面`} />
        <span className="featured-hero-category">
          {categoryLabels[item.category] ?? item.category}
        </span>
      </div>
      <div className="featured-hero-content">
        <span className="featured-hero-eyebrow">Featured</span>
        <h2 className="featured-hero-title">{item.title}</h2>
        <p className="featured-hero-description">{item.description}</p>
        <div className="featured-hero-tech">
          {item.technologies.slice(0, 5).map((tech) => (
            <span key={tech} className="featured-hero-tag">
              {tech}
            </span>
          ))}
        </div>
        <Link to={`/preview/${item.id}`} className="featured-hero-cta">
          查看作品
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
