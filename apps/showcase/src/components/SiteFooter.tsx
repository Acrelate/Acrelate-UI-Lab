import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n";

/** 页脚：以墨色收束纸白页面，供各内容页共用。 */
export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <img
            src={`${import.meta.env.BASE_URL}brand/icon-512.png`}
            alt=""
            className="site-footer-logo"
            width="26"
            height="26"
          />
          <span aria-hidden="true">/</span>
          <span>UI LAB</span>
        </div>
        <p>{t("footer.tagline")}</p>
      </div>
      <nav className="site-footer-links" aria-label={t("footer.links")}>
        <a href="https://acrelate.github.io/" target="_blank" rel="noreferrer">
          Acrelate <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a href="https://github.com/Acrelate/Acrelate-UI-Lab" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <Link to="/explore">{t("nav.explore")}</Link>
        <Link to="/about">{t("nav.about")}</Link>
        <a href={`${import.meta.env.BASE_URL}licenses/`} target="_blank" rel="noreferrer">
          Licenses <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </nav>
      <p className="site-footer-credit">{t("footer.credit")}</p>
    </footer>
  );
}
