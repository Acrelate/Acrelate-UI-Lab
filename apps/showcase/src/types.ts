export interface CatalogItem {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  technologies: string[];
  thumbnail: string;
  featured: boolean;
  status: "draft" | "published" | "archived";
  responsive: boolean;
  theme: ("light" | "dark")[];
  license: string;
  source: {
    repository: string;
    upstream?: string;
    upstreamLabel?: string;
  };
  preview: {
    trust: "isolated" | "trusted";
    allowPopups?: boolean;
    timeoutMs?: number;
  };
  projectPath: string;
  thumbnailPath: string;
}
