import { useMemo } from "react";
import { ArrowUpRight, BookOpen, Layers, ShieldCheck } from "lucide-react";
import {
  catalog,
  categoryLabel,
  getCategoryCounts,
  getCategoriesWithItems,
} from "../lib/catalog";
import { usePageMeta } from "../hooks/usePageMeta";
import { usePageReady } from "../hooks/usePageReady";
import { useI18n, type TranslationKey } from "../i18n";
import { SectionHeading } from "../components/SectionHeading";
import { SiteFooter } from "../components/SiteFooter";
import { SiteNav } from "../components/SiteNav";
import { SkipLink } from "../components/SkipLink";
import "../styles/about.css";

const methods: { Icon: typeof Layers; key: TranslationKey }[] = [
  { Icon: Layers, key: "about.method1" },
  { Icon: ShieldCheck, key: "about.method2" },
  { Icon: BookOpen, key: "about.method3" },
];

export function AboutPage() {
  const { t, locale } = useI18n();
  usePageMeta({ title: t("about.title"), description: t("about.metaDescription") });
  usePageReady();

  const counts = useMemo(() => getCategoryCounts(), []);
  const categories = useMemo(() => getCategoriesWithItems(), []);

  return (
    <div className="page-surface about">
      <SkipLink />
      <SiteNav />
      <main id="main-content" tabIndex={-1} className="page-main about-main">
        <header className="page-header">
          <span className="kicker kicker-accent">Acrelate UI Lab</span>
          <h1>{t("about.title")}</h1>
        </header>

        <section className="about-section" aria-labelledby="about-mission-title">
          <SectionHeading id="about-mission-title" index="01" title={t("about.mission")} />
          <p className="about-lede">{t("about.missionBody")}</p>
        </section>

        <section className="about-section" aria-labelledby="about-method-title">
          <SectionHeading id="about-method-title" index="02" title={t("about.method")} />
          <ol className="about-methods" role="list">
            {methods.map(({ Icon, key }) => (
              <li key={key}>
                <Icon size={18} aria-hidden="true" />
                <span>{t(key)}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-section" aria-labelledby="about-stats-title">
          <SectionHeading id="about-stats-title" index="03" title={t("about.stats")} />
          <div className="about-stats">
            <p className="about-stat">
              <span className="about-stat-value">{String(catalog.length).padStart(2, "0")}</span>
              <span className="about-stat-label">{t("about.publishedWorks")}</span>
            </p>
            <p className="about-stat">
              <span className="about-stat-value">{String(categories.length).padStart(2, "0")}</span>
              <span className="about-stat-label">{t("about.categoriesCovered")}</span>
            </p>
          </div>
          <table className="about-table">
            <caption>{t("about.categories")}</caption>
            <tbody>
              {categories.map((value) => (
                <tr key={value}>
                  <th scope="row">{categoryLabel(value, locale)}</th>
                  <td>
                    {counts[value] ?? 0} {t("about.works")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="about-section" aria-labelledby="about-links-title">
          <SectionHeading id="about-links-title" index="04" title={t("about.links")} />
          <ul className="about-links">
            <li>
              <a href="https://github.com/Acrelate/Acrelate-UI-Lab" target="_blank" rel="noreferrer" className="btn btn-secondary">
                {t("about.openSource")}
                <ArrowUpRight className="icon-shift" size={16} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={`${import.meta.env.BASE_URL}licenses/`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                {t("about.licenses")}
                <ArrowUpRight className="icon-shift" size={16} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
