import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { useI18n } from "../i18n";
import { SiteFooter } from "./SiteFooter";
import { SiteNav } from "./SiteNav";
import { SkipLink } from "./SkipLink";

export function NotFound() {
  const { t } = useI18n();
  usePageMeta({ title: t("notfound.title") });

  return (
    <div className="page-surface not-found-page">
      <SkipLink />
      <SiteNav />
      <main className="not-found" id="main-content" tabIndex={-1}>
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h1>{t("notfound.body")}</h1>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            {t("notfound.back")}
          </Link>
          <Link to="/explore" className="btn btn-secondary">
            {t("notfound.explore")}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
