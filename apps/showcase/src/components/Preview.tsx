import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ExternalLink,
  FileText,
  Maximize,
  Monitor,
  Play,
  RotateCcw,
  Smartphone,
  Tablet,
} from "lucide-react";
import { categoryLabel, demoUrl, getById, isHeavyCategory, readmeUrl } from "../lib/catalog";
import { usePageMeta } from "../hooks/usePageMeta";
import { usePageReady } from "../hooks/usePageReady";
import { useI18n } from "../i18n";
import { NotFound } from "./NotFound";
import { SkipLink } from "./SkipLink";

type Viewport = "desktop" | "tablet" | "mobile";
type LoadState = "idle" | "loading" | "loaded" | "error";

const viewportWidths: Record<Viewport, string> = {
  desktop: "100%",
  tablet: "820px",
  mobile: "390px",
};

const viewportOptions = [
  { value: "desktop", label: "preview.viewportDesktop", Icon: Monitor },
  { value: "tablet", label: "preview.viewportTablet", Icon: Tablet },
  { value: "mobile", label: "preview.viewportMobile", Icon: Smartphone },
] as const;

export function Preview() {
  const { id } = useParams<{ id: string }>();
  if (!id) return <NotFound />;
  return <PreviewContent key={id} id={id} />;
}

function PreviewContent({ id }: { id: string }) {
  const { t, locale } = useI18n();
  const navigate = useNavigate();
  const iframeContainerRef = useRef<HTMLDivElement>(null);
  const item = useMemo(() => getById(id), [id]);
  const isHeavy = item ? isHeavyCategory(item.category) : false;
  const linkOnly = item?.preview.embed === "link";
  const timeoutMs = item?.preview.timeoutMs ?? 15_000;
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [loadState, setLoadState] = useState<LoadState>(isHeavy || linkOnly ? "idle" : "loading");
  const [clickedToLoad, setClickedToLoad] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [fullscreenError, setFullscreenError] = useState("");

  const demoUrlValue = useMemo(() => (item ? demoUrl(item) : ""), [item]);
  usePageMeta({ title: item ? item.title : t("notfound.title"), description: item?.description });
  usePageReady();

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
      setFullscreenError(t("preview.fullscreenError"));
    }
  };

  // 站内进入时后退一步即可恢复来源页的滚动位置；直接打开本页则回到 Gallery
  const historyIndex = window.history.state?.idx;
  const goBack = () => {
    if (typeof historyIndex === "number" && historyIndex > 0) navigate(-1);
    else navigate("/");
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
    <div className="page-surface preview">
      <SkipLink />
      <header className="preview-header">
        <button type="button" className="preview-back" onClick={goBack} aria-label={t("preview.back")}>
          <ArrowLeft size={18} aria-hidden="true" />
          <span>{t("preview.back")}</span>
        </button>
        <div className="preview-title">
          <h1>{item.title}</h1>
          <span>{categoryLabel(item.category, locale)}</span>
        </div>
        <div className="preview-actions">
          <Link
            to={`/projects/${item.id}`}
            className="preview-action preview-action-primary"
            aria-label={t("preview.detailAria")}
          >
            <FileText size={18} aria-hidden="true" />
            <span>{t("preview.detail")}</span>
          </Link>
          <a
            href={demoUrlValue}
            target="_blank"
            rel="noreferrer"
            className="preview-action"
            aria-label={t("preview.newTabAria")}
          >
            <ExternalLink size={18} aria-hidden="true" />
            <span>{t("preview.newTab")}</span>
          </a>
          <button
            type="button"
            className="preview-action"
            onClick={handleFullscreen}
            aria-label={t("preview.fullscreenAria")}
          >
            <Maximize size={18} aria-hidden="true" />
            <span>{t("preview.fullscreen")}</span>
          </button>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="preview-main">
        <aside className="preview-sidebar" aria-label={t("preview.projectInfo")}>
          <p className="preview-description">{item.description}</p>

          <div className="preview-section">
            <h2>{t("preview.tech")}</h2>
            <ul className="preview-tags">
              {item.technologies.map((tech) => (
                <li key={tech} className="preview-tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="preview-section">
            <h2>{t("preview.tags")}</h2>
            <ul className="preview-tags">
              {item.tags.map((tag) => (
                <li key={tag} className="preview-tag preview-tag-muted">
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="preview-section">
            <h2>{t("preview.meta")}</h2>
            <dl className="preview-meta">
              <dt>{t("preview.responsive")}</dt>
              <dd>{item.responsive ? t("preview.yes") : t("preview.no")}</dd>
              <dt>{t("preview.theme")}</dt>
              <dd>{item.theme.join(" / ")}</dd>
              <dt>{t("preview.license")}</dt>
              <dd>{item.license}</dd>
              <dt>{t("preview.trust")}</dt>
              <dd>
                {item.preview.trust === "isolated" ? t("card.trustIsolated") : t("card.trustTrusted")}
              </dd>
            </dl>
          </div>

          <div className="preview-section">
            <h2>{t("preview.sources")}</h2>
            <div className="preview-source-links">
              <a
                href={item.source.repository}
                target="_blank"
                rel="noreferrer"
                className="preview-readme"
              >
                {t("preview.viewSource")}
              </a>
              {item.source.upstream && (
                <a
                  href={item.source.upstream}
                  target="_blank"
                  rel="noreferrer"
                  className="preview-readme"
                >
                  {item.source.upstreamLabel ?? t("preview.viewOriginal")}
                </a>
              )}
              <a
                href={readmeUrl(item)}
                target="_blank"
                rel="noreferrer"
                className="preview-readme"
              >
                {t("preview.viewReadme")}
              </a>
            </div>
          </div>
        </aside>

        <section className="preview-stage" aria-label={t("preview.stage")}>
          <div className="preview-toolbar">
            <div className="preview-viewports" role="group" aria-label={t("preview.viewport")}>
              {viewportOptions.map(({ value, label, Icon }) => (
                <button
                  type="button"
                  key={value}
                  className={viewport === value ? "active" : ""}
                  onClick={() => setViewport(value)}
                  aria-label={t(label)}
                  aria-pressed={viewport === value}
                >
                  <Icon size={18} aria-hidden="true" />
                </button>
              ))}
            </div>
            <span className="preview-hint">{t("preview.hint")}</span>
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
            {linkOnly ? (
              <div className="preview-external">
                <ExternalLink size={32} aria-hidden="true" />
                <p>{t("preview.embedBlocked")}</p>
                <a href={demoUrlValue} target="_blank" rel="noreferrer">
                  {t("preview.openInTab")}
                </a>
              </div>
            ) : isHeavy && !clickedToLoad ? (
              <button type="button" className="preview-load-overlay" onClick={startLoading}>
                <Play size={40} aria-hidden="true" />
                <span>{t("preview.clickToLoad")}</span>
                <small>{t("preview.heavyNote")}</small>
              </button>
            ) : (
              <iframe
                key={`${item.id}:${attempt}`}
                src={demoUrlValue}
                title={`${item.title} ${t("preview.frameTitle")}`}
                onLoad={() => setLoadState("loaded")}
                onError={() => setLoadState("error")}
                style={{
                  width: viewportWidths[viewport],
                  opacity: loadState === "loaded" ? 1 : 0,
                }}
                allow="fullscreen; unload"
                sandbox={sandbox}
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            )}
            {loadState === "loading" && (
              <div className="preview-loading" role="status">
                <span>{t("preview.loading")}</span>
              </div>
            )}
            {loadState === "error" && (
              <div className="preview-error" role="alert">
                <AlertCircle size={32} aria-hidden="true" />
                <h2>{t("preview.loadFailed")}</h2>
                <p>{t("preview.loadFailedBody")}</p>
                <div className="preview-error-actions">
                  <button type="button" onClick={retry} aria-label={t("preview.retryAria")}>
                    <RotateCcw size={16} aria-hidden="true" />
                    {t("preview.retry")}
                  </button>
                  <a href={demoUrlValue} target="_blank" rel="noreferrer">
                    {t("preview.openInTab")}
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
