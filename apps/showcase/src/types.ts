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
    /** 绝对 https 地址。设置后预览指向该地址，构建流水线不再要求本地 dist。 */
    href?: string;
    /** link 时只提供新标签页入口，不挂 iframe。默认 iframe。 */
    embed?: "iframe" | "link";
  };
  projectPath: string;
  thumbnailPath: string;
}
