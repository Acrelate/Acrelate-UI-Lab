import { useI18n } from "../i18n";

/**
 * 键盘用户跳转到主内容的入口，必须是每页第一个可聚焦元素。
 * HashRouter 下不能用 href="#…"（会改写路由），改为直接聚焦 <main>。
 */
export function SkipLink() {
  const { t } = useI18n();
  return (
    <button
      type="button"
      className="skip-link"
      onClick={() => document.getElementById("main-content")?.focus()}
    >
      {t("nav.skip")}
    </button>
  );
}
