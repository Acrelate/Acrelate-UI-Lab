import { useMemo, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Maximize,
  Monitor,
  Smartphone,
  Tablet,
  Play,
} from "lucide-react";
import rawCatalog from "../generated/catalog.json";
import type { CatalogItem } from "../types";

const catalog = rawCatalog as unknown as CatalogItem[];
import { NotFound } from "./NotFound";

const categoryLabels: Record<string, string> = {
  "ui-components": "UI 组件",
  "saas-dashboard": "SaaS 面板",
  "hero-sections": "Hero 首屏",
  "landing-pages": "落地页",
  "web-applications": "Web 应用",
  interactions: "交互实验",
  "creative-web": "创意 Web",
};

type Viewport = "desktop" | "tablet" | "mobile";

const viewportWidths: Record<Viewport, string> = {
  desktop: "100%",
  tablet: "820px",
  mobile: "390px",
};

export function Preview() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const iframeContainerRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [loaded, setLoaded] = useState(false);
  const [clickedToLoad, setClickedToLoad] = useState(false);

  const item = useMemo(
    () => catalog.find((p) => p.id === id) as CatalogItem | undefined,
    [id],
  );

  const demoUrl = useMemo(() => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, "");
    return `${base}/demos/${id}/index.html`;
  }, [id]);

  const isHeavy = item?.category === "creative-web";

  if (!item) {
    return <NotFound />;
  }

  const handleFullscreen = async () => {
    const el = iframeContainerRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await el.requestFullscreen();
    } catch {
      // ignore
    }
  };

  return (
    <div className="preview">
      <header className="preview-header">
        <button
          className="preview-back"
          onClick={() => navigate("/")}
          aria-label="返回 Gallery"
        >
          <ArrowLeft size={18} />
          返回
        </button>
        <div className="preview-title">
          <h1>{item.title}</h1>
          <span>{categoryLabels[item.category] ?? item.category}</span>
        </div>
        <div className="preview-actions">
          <a
            href={demoUrl}
            target="_blank"
            rel="noreferrer"
            className="preview-action"
            aria-label="在新标签页打开 Demo"
          >
            <ExternalLink size={18} />
            <span>新标签页</span>
          </a>
          <button
            className="preview-action"
            onClick={handleFullscreen}
            aria-label="全屏预览"
          >
            <Maximize size={18} />
            <span>全屏</span>
          </button>
        </div>
      </header>

      <main className="preview-main">
        <aside className="preview-sidebar" aria-label="项目信息">
          <p className="preview-description">{item.description}</p>

          <div className="preview-section">
            <h2>技术栈</h2>
            <div className="preview-tags">
              {item.technologies.map((tech) => (
                <span key={tech} className="preview-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="preview-section">
            <h2>标签</h2>
            <div className="preview-tags">
              {item.tags.map((tag) => (
                <span key={tag} className="preview-tag preview-tag-muted">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="preview-section">
            <h2>元数据</h2>
            <dl className="preview-meta">
              <dt>响应式</dt>
              <dd>{item.responsive ? "是" : "否"}</dd>
              <dt>主题</dt>
              <dd>{item.theme.join(" / ")}</dd>
              <dt>许可证</dt>
              <dd>{item.license}</dd>
            </dl>
          </div>

          <a
            href={`${import.meta.env.BASE_URL}projects/${item.id}/README.md`}
            target="_blank"
            rel="noreferrer"
            className="preview-readme"
          >
            查看项目 README
          </a>
        </aside>

        <section className="preview-stage" aria-label="Demo 预览">
          <div className="preview-toolbar">
            <div className="preview-viewports" role="group" aria-label="视口尺寸">
              <button
                className={viewport === "desktop" ? "active" : ""}
                onClick={() => setViewport("desktop")}
                aria-label="桌面视图"
              >
                <Monitor size={18} />
              </button>
              <button
                className={viewport === "tablet" ? "active" : ""}
                onClick={() => setViewport("tablet")}
                aria-label="平板视图"
              >
                <Tablet size={18} />
              </button>
              <button
                className={viewport === "mobile" ? "active" : ""}
                onClick={() => setViewport("mobile")}
                aria-label="移动视图"
              >
                <Smartphone size={18} />
              </button>
            </div>
            <span className="preview-hint">
              视口切换仅改变容器尺寸，不等同真实设备模拟
            </span>
          </div>

          <div
            ref={iframeContainerRef}
            className={`preview-frame-container viewport-${viewport}`}
          >
            {(isHeavy && !clickedToLoad) ? (
              <button
                className="preview-load-overlay"
                onClick={() => setClickedToLoad(true)}
              >
                <Play size={40} />
                <span>点击加载 Demo</span>
                <small>该作品包含 WebGL / 重型动画，按需启动</small>
              </button>
            ) : (
              <iframe
                src={demoUrl}
                title={`${item.title} 预览`}
                onLoad={() => setLoaded(true)}
                style={{
                  width: viewportWidths[viewport],
                  opacity: loaded ? 1 : 0,
                }}
                allow="fullscreen"
                loading="lazy"
              />
            )}
            {!loaded && !isHeavy && (
              <div className="preview-loading">
                <span>正在加载 Demo…</span>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
