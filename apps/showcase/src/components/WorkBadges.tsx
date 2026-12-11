import type { CatalogItem } from "../types";
import { useI18n } from "../i18n";

interface WorkBadgesProps {
  item: CatalogItem;
  /** 详情页同时展示预览的隔离策略。 */
  showTrust?: boolean;
}

/** 作品属性徽章：主题、许可证、响应式，按需附带隔离策略。 */
export function WorkBadges({ item, showTrust = false }: WorkBadgesProps) {
  const { t } = useI18n();
  return (
    <ul className="badge-row" aria-label={t("card.badges")}>
      {item.theme.map((theme) => (
        <li key={theme} className="badge">
          {theme === "dark" ? t("card.themeDark") : t("card.themeLight")}
        </li>
      ))}
      <li className="badge">{item.license}</li>
      <li className="badge">{item.responsive ? t("card.responsive") : t("card.desktopOnly")}</li>
      {showTrust && (
        <li className="badge">
          {item.preview.trust === "isolated" ? t("card.trustIsolated") : t("card.trustTrusted")}
        </li>
      )}
    </ul>
  );
}
