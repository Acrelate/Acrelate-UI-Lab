import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ExternalLink,
  Maximize,
  Monitor,
  Smartphone,
  Tablet,
  Play,
  RotateCcw,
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
type LoadState = "idle" | "loading" | "loaded" | "error";

const viewportWidths: Record<Viewport, string> = {
  desktop: "100%",
  tablet: "820px",
  mobile: "390px",
};

const viewportOptions = [
  { value: "desktop", label: "桌面视图", Icon: Monitor },
  { value: "tablet", label: "平板视图", Icon: Tablet },
  { value: "mobile", label: "移动视图", Icon: Smartphone },
] as const;

export function Preview() {
  const { id } = useParams<{ id: string }>();
  if (!id) return <NotFound />;
  return <PreviewContent key={id} id={id} />;
}

function PreviewContent({ id }: { id: string }) {
  const navigate = useNavigate();
  const iframeContainerRef = useRef<HTMLDivElement>(null);
  const item = useMemo(
    () => catalog.find((p) => p.id === id) as CatalogItem | undefined,
    [id],
  );
  const isHeavy = item?.category === "creative-web";
  const timeoutMs = item?.preview.timeoutMs ?? 15_000;
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [loadState, setLoadState] = useState<LoadState>(isHeavy ? "idle" : "loading");
  const [clickedToLoad, setClickedToLoad] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [fullscreenError, setFullscreenError] = useState("");

  const demoUrl = useMemo(() => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, "");
    return `${base}/demos/${id}/index.html`;
  }, [id]);

  const sandbox = useMemo(() => {
    const flags = ["allow-scripts"];
    if (item?.preview.trust === "trusted") flags.push("allow-same-origin");
    if (item?.preview.allowPopups) flags.push("allow-popups");
    return flags.join(" ");
  }, [item]);

  useEffect(() => {
    if (loadState !== "loading") return;
    const timer = window.setTimeout(() => setLoadState("error"), timeoutMs);
    return () => window.clearTimeout(timer);
  }, [attempt, id, loadState, timeoutMs]);

  if (!item) {
    return <NotFound />;
  }

  const handleFullscreen = async () => {
    const el = iframeContainerRef.current;
    if (!el) return;
    setFullscreenError("");
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await el.requestFullscreen();
    } catch {
      setFullscreenError("当前浏览器无法进入全屏，请使用新标签页打开 Demo。");
    }
  };

  const startLoading = () => {
    setClickedToLoad(true);
    setLoadState("loading");
  };

  const retry = () => {
    setAttempt((value) => value + 1);
    setLoadState("loading");
  };

  return (
    <div className="preview">
      <header className="preview-header">
        <button
          type="button"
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
            type="button"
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
              <dt>隔离策略</dt>
              <dd>{item.preview.trust === "isolated" ? "独立源" : "受信任同源"}</dd>
            </dl>
          </div>

          <div className="preview-section">
            <h2>来源与文件</h2>
            <div className="preview-source-links">
              <a
                href={item.source.repository}
                target="_blank"
                rel="noreferrer"
                className="preview-readme"
              >
                查看项目源码
              </a>
              {item.source.upstream && (
                <a
                  href={item.source.upstream}
                  target="_blank"
                  rel="noreferrer"
                  className="preview-readme"
                >
                  {item.source.upstreamLabel ?? "查看原始来源"}
                </a>
              )}
              <a
                href={`${import.meta.env.BASE_URL}projects/${item.id}/README.md`}
                target="_blank"
                rel="noreferrer"
                className="preview-readme"
              >
                查看项目 README
              </a>
            </div>
          </div>
        </aside>

        <section className="preview-stage" aria-label="Demo 预览">
          <div className="preview-toolbar">
            <div className="preview-viewports" role="group" aria-label="视口尺寸">
              {viewportOptions.map(({ value, label, Icon }) => (
                <button
                  type="button"
                  key={value}
                  className={viewport === value ? "active" : ""}
                  onClick={() => setViewport(value)}
                  aria-label={label}
                  aria-pressed={viewport === value}
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
            <span className="preview-hint">
              视口切换仅改变容器尺寸，不等同真实设备模拟
            </span>
            {fullscreenError && (
              <span className="preview-fullscreen-error" role="status">
                {fullscreenError}
              </span>
            )}
          </div>

          <div
            ref={iframeContainerRef}
            className={`preview-frame-container viewport-${viewport}`}
            aria-busy={loadState === "loading"}
          >
            {isHeavy && !clickedToLoad ? (
              <button
                type="button"
                className="preview-load-overlay"
                onClick={startLoading}
              >
                <Play size={40} />
                <span>点击加载 Demo</span>
                <small>该作品包含 WebGL / 重型动画，按需启动</small>
              </button>
            ) : (
              <iframe
                key={`${item.id}:${attempt}`}
                src={demoUrl}
                title={`${item.title} 预览`}
                onLoad={() => setLoadState("loaded")}
                onError={() => setLoadState("error")}
                style={{
                  width: viewportWidths[viewport],
                  opacity: loadState === "loaded" ? 1 : 0,
                }}
                allow="fullscreen"
                sandbox={sandbox}
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            )}
            {loadState === "loading" && (
              <div className="preview-loading" role="status">
                <span>正在加载 Demo…</span>
              </div>
            )}
            {loadState === "error" && (
              <div className="preview-error" role="alert">
                <AlertCircle size={32} />
                <h2>Demo 加载失败</h2>
                <p>加载超时或资源不可用。请重试，或在新标签页打开。</p>
                <div className="preview-error-actions">
                  <button type="button" onClick={retry} aria-label="重试加载">
                    <RotateCcw size={16} />
                    重试
                  </button>
                  <a href={demoUrl} target="_blank" rel="noreferrer">
                    在新标签页打开
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
