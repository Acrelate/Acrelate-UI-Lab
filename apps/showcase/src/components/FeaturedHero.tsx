import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { CatalogItem } from "../types";

interface FeaturedHeroProps {
  item: CatalogItem;
}

export function FeaturedHero({ item }: FeaturedHeroProps) {
  const thumbnailUrl = `${import.meta.env.BASE_URL.replace(/\/$/, "")}${item.thumbnailPath}`;
  return (
    <section className="featured-hero" id="featured" aria-labelledby="featured-title">
      <div className="featured-hero-header">
        <span>01 / Featured study</span>
        <span>Selected by Acrelate UI Lab</span>
      </div>
      <Link
        to={`/preview/${item.id}`}
        className="featured-hero-link"
        aria-label={`${item.title}：打开 Live Preview`}
      >
        <div className="featured-hero-media">
          <img
            src={thumbnailUrl}
            alt={`${item.title} 实际 Demo 截图`}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="featured-hero-info">
          <span className="featured-hero-label">FIG. 001 · {item.category}</span>
          <h2 className="featured-hero-title" id="featured-title">
            {item.title}
          </h2>
          <p className="featured-hero-description">{item.description}</p>
          <div className="featured-hero-tags" aria-label="技术栈">
            {item.technologies.slice(0, 4).map((tech) => (
              <span key={tech} className="featured-hero-tag">
                {tech}
              </span>
            ))}
          </div>
          <span className="featured-hero-action">
            Open live preview
            <ArrowUpRight size={18} />
          </span>
        </div>
      </Link>
      <div className="featured-hero-caption">
        <span>Actual demo screenshot · Static gallery preview</span>
        <span>{item.license} · {item.responsive ? "Responsive" : "Desktop only"}</span>
      </div>
    </section>
  );
}
