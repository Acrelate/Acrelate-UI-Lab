import { Link } from "react-router-dom";
import type { CatalogItem } from "../types";

interface FeaturedHeroProps {
  item: CatalogItem;
}

export function FeaturedHero({ item }: FeaturedHeroProps) {
  const thumbnailUrl = `${import.meta.env.BASE_URL.replace(/\/$/, "")}${item.thumbnailPath}`;
  return (
    <section className="featured-hero" aria-label="精选作品">
      <Link to={`/preview/${item.id}`} className="featured-hero-link">
        <div className="featured-hero-media">
          <img src={thumbnailUrl} alt={`${item.title} 封面`} />
        </div>
        <div className="featured-hero-info">
          <span className="featured-hero-label">Featured</span>
          <h2 className="featured-hero-title">{item.title}</h2>
          <p className="featured-hero-description">{item.description}</p>
          <div className="featured-hero-tags">
            {item.technologies.slice(0, 4).map((tech) => (
              <span key={tech} className="featured-hero-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </section>
  );
}
