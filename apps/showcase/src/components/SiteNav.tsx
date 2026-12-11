import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Languages } from "lucide-react";
import { actionLabel, useI18n, type Locale, type TranslationKey } from "../i18n";

const PAGE_LINKS: { to: string; key: TranslationKey }[] = [
  { to: "/explore", key: "nav.explore" },
  { to: "/about", key: "nav.about" },
];

const LOCALES: { value: Locale; label: string }[] = [
  { value: "zh-CN", label: "中文" },
  { value: "en", label: "English" },
];

/** 顶部导航：纸白编辑式 chrome，供各内容页共用。 */
export function SiteNav() {
  const { t, locale, setLocale } = useI18n();
  const location = useLocation();
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const langButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setLangOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!langOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!langRef.current?.contains(event.target as Node)) setLangOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setLangOpen(false);
      langButtonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [langOpen]);

  function chooseLocale(next: Locale) {
    setLocale(next);
    setLangOpen(false);
    langButtonRef.current?.focus();
  }

  return (
    <nav className="site-nav" aria-label={t("nav.main")}>
      <Link to="/" className="site-nav-brand" aria-label={t("nav.brand")}>
        <img
          src={`${import.meta.env.BASE_URL}brand/icon-512.png`}
          alt=""
          className="site-nav-logo"
          width="26"
          height="26"
        />
        <span className="site-nav-wordmark">ACRELATE</span>
        <span className="site-nav-divider" aria-hidden="true">
          /
        </span>
        <span className="site-nav-wordmark site-nav-wordmark-sub">UI LAB</span>
      </Link>

      <span className="site-nav-caption" aria-hidden="true">
        Interface &amp; interaction studies
      </span>

      <div className="site-nav-right">
        <div className="site-nav-links">
          {PAGE_LINKS.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className="site-nav-link"
                aria-current={active ? "page" : undefined}
              >
                {t(link.key)}
              </Link>
            );
          })}
        </div>

        <div className="site-lang" ref={langRef}>
          <button
            type="button"
            ref={langButtonRef}
            className="site-lang-button"
            aria-label={actionLabel(t("lang.label"), locale === "en" ? "English" : "中文", locale)}
            aria-expanded={langOpen}
            aria-haspopup="menu"
            onClick={() => setLangOpen((open) => !open)}
          >
            <Languages size={15} aria-hidden="true" />
            <span>{locale === "en" ? "EN" : "中文"}</span>
          </button>
          {langOpen && (
            <div className="site-lang-menu" role="menu" aria-label={t("lang.label")}>
              {LOCALES.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  role="menuitemradio"
                  aria-checked={locale === value}
                  className={locale === value ? "active" : ""}
                  onClick={() => chooseLocale(value)}
                >
                  <span lang={value}>{label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <a
          href="https://github.com/Acrelate/Acrelate-UI-Lab"
          className="site-nav-link site-nav-external"
          target="_blank"
          rel="noreferrer"
        >
          <span>{t("nav.github")}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </nav>
  );
}
