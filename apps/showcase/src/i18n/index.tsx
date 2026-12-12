import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Locale = "zh-CN" | "en";

const STORAGE_KEY = "uilab-locale";

/**
 * 站点文案字典。zh 为键的唯一定义处，en 必须逐键覆盖（类型层面保证）。
 * 版式小标（如 “01 / Featured study”）是品牌固定的英文编辑层，不进字典。
 */
const zh = {
  // 导航
  "nav.main": "主导航",
  "nav.skip": "跳到主要内容",
  "nav.brand": "Acrelate UI Lab 首页",
  "nav.explore": "探索",
  "nav.about": "关于",
  "nav.github": "GitHub",
  "lang.label": "语言",
  // 首页
  "home.metaDescription": "Acrelate UI Lab Showcase — 浏览网页 UI、SaaS 界面与创意 Web 作品。",
  "home.eyebrow": "Acrelate UI Lab · Interface & interaction index",
  "home.titleA": "Interfaces,",
  "home.titleB": "in the open.",
  "home.publishedCount": "/ Published works",
  "home.intro": "从界面组件到交互实验。这里收录可查看源码、可实际操作、持续打磨的网页作品。",
  "home.browseFeatured": "浏览精选",
  "home.searchPlaceholder": "搜索全部作品、标签或技术…",
  "home.searchLabel": "搜索全部作品",
  "home.searchSubmit": "搜索",
  "home.openLivePreviewAction": "Open live preview",
  "home.viewStudyAction": "View study",
  "home.demoScreenshotAlt": "实际 Demo 截图",
  "home.viewAll": "查看全部",
  "home.ctaTitle": "探索完整索引",
  "home.ctaBody": "按分类、主题、标签与技术栈筛选全部作品。",
  "home.ctaAction": "前往探索",
  // 作品卡片与属性徽章
  "card.techStack": "技术栈",
  "card.badges": "作品属性",
  "card.themeLight": "浅色",
  "card.themeDark": "深色",
  "card.responsive": "响应式",
  "card.desktopOnly": "仅桌面",
  "card.trustIsolated": "独立源",
  "card.trustTrusted": "受信任同源",
  "card.openPreview": "打开 Live Preview",
  "card.openDetail": "查看作品详情",
  // 探索
  "explore.metaDescription": "按分类、主题、标签与技术栈筛选 Acrelate UI Lab 的全部作品索引。",
  "explore.title": "探索全部作品",
  "explore.subtitle": "按分类、主题、标签与技术栈筛选整个作品索引。",
  "explore.searchPlaceholder": "搜索作品、标签或技术…",
  "explore.searchLabel": "搜索作品",
  "explore.clearSearch": "清除搜索",
  "explore.filters": "筛选条件",
  "explore.categories": "分类",
  "explore.theme": "主题",
  "explore.themeAll": "全部主题",
  "explore.themeLight": "浅色",
  "explore.themeDark": "深色",
  "explore.tags": "标签",
  "explore.sort": "排序",
  "explore.sortFeatured": "精选优先",
  "explore.sortTitle": "按标题",
  "explore.density": "视图",
  "explore.densityComfortable": "卡片视图",
  "explore.densityCompact": "列表视图",
  "explore.resultsCount": "个作品",
  "explore.noResults": "没有找到符合条件的作品",
  "explore.clearAll": "清除所有筛选",
  // 作品详情
  "detail.breadcrumb": "面包屑导航",
  "detail.backToExplore": "返回探索",
  "detail.featured": "精选",
  "detail.openPreview": "打开 Live Preview",
  "detail.openDemoTab": "新标签页打开 Demo",
  "detail.overview": "作品概览",
  "detail.tech": "技术栈",
  "detail.tags": "标签",
  "detail.sources": "来源与文件",
  "detail.viewSource": "查看项目源码",
  "detail.viewOriginal": "查看原始来源",
  "detail.viewReadme": "查看项目 README",
  "detail.readmeTitle": "项目说明",
  "detail.readmeUnavailable": "项目说明暂不可用，可直接查看 README 或源码仓库。",
  "detail.related": "相关作品",
  "detail.relatedEmpty": "暂未找到同分类或同标签的其他作品。",
  // 关于
  "about.metaDescription": "Acrelate UI Lab 的使命、收录与授权方法，以及作品索引统计。",
  "about.title": "关于 UI Lab",
  "about.mission": "使命",
  "about.missionBody":
    "Acrelate UI Lab 是 Acrelate 的网页界面与创意 Web 实验室。每个作品保持独立源码、依赖和运行方式。完整网页收录原项目并保留原体验；Showcase 只根据目录和构建产物做发现、说明和预览。",
  "about.method": "收录与授权方法",
  "about.method1": "每个作品独立构建，进入公开索引前必须通过 Schema 校验、可复现构建与产物完整性检查。",
  "about.method2": "第三方代码按固定上游提交收录，保留原许可证文本与署名；无法确认授权的资源不发布。",
  "about.method3": "预览使用显式 sandbox 隔离；重型 WebGL 作品默认点击后再启动。",
  "about.stats": "收录统计",
  "about.categories": "分类",
  "about.works": "个作品",
  "about.publishedWorks": "已发布作品",
  "about.categoriesCovered": "覆盖分类",
  "about.links": "链接",
  "about.openSource": "开源仓库",
  "about.licenses": "许可信息",
  // 页脚
  "footer.tagline": "A curated index of interface & creative interactive studies.",
  "footer.links": "页脚导航",
  "footer.credit": "Built and curated by Acrelate",
  // 404
  "notfound.title": "404",
  "notfound.body": "这个页面或作品不存在。",
  "notfound.workMissing": "作品未找到",
  "notfound.back": "返回 Gallery",
  "notfound.explore": "去探索页",
  // 路由
  "route.loading": "加载中…",
  // Preview（中文文案与 Preview.test.tsx 的断言保持一致）
  "preview.back": "返回 Gallery",
  "preview.newTab": "新标签页",
  "preview.newTabAria": "在新标签页打开 Demo",
  "preview.fullscreen": "全屏",
  "preview.fullscreenAria": "全屏预览",
  "preview.detail": "详情",
  "preview.detailAria": "查看项目详情",
  "preview.frameTitle": "预览",
  "preview.projectInfo": "项目信息",
  "preview.tech": "技术栈",
  "preview.tags": "标签",
  "preview.meta": "元数据",
  "preview.sources": "来源与文件",
  "preview.responsive": "响应式",
  "preview.yes": "是",
  "preview.no": "否",
  "preview.theme": "主题",
  "preview.license": "许可证",
  "preview.trust": "隔离策略",
  "preview.viewSource": "查看项目源码",
  "preview.viewOriginal": "查看原始来源",
  "preview.viewReadme": "查看项目 README",
  "preview.stage": "Demo 预览",
  "preview.viewport": "视口尺寸",
  "preview.viewportDesktop": "桌面视图",
  "preview.viewportTablet": "平板视图",
  "preview.viewportMobile": "移动视图",
  "preview.hint": "视口切换仅改变容器尺寸，不等同真实设备模拟",
  "preview.fullscreenError": "当前浏览器无法进入全屏，请使用新标签页打开 Demo。",
  "preview.clickToLoad": "点击加载 Demo",
  "preview.heavyNote": "该作品包含 WebGL / 重型动画，按需启动",
  "preview.loading": "正在加载 Demo…",
  "preview.loadFailed": "Demo 加载失败",
  "preview.loadFailedBody": "加载超时或资源不可用。请重试，或在新标签页打开。",
  "preview.retry": "重试",
  "preview.retryAria": "重试加载",
  "preview.openInTab": "在新标签页打开",
  "preview.embedBlocked": "该作品不能嵌入预览框。请在新标签页打开原始站点。",
} as const;

export type TranslationKey = keyof typeof zh;

const en: Record<TranslationKey, string> = {
  "nav.main": "Main navigation",
  "nav.skip": "Skip to main content",
  "nav.brand": "Acrelate UI Lab home",
  "nav.explore": "Explore",
  "nav.about": "About",
  "nav.github": "GitHub",
  "lang.label": "Language",
  "home.metaDescription": "Acrelate UI Lab Showcase — browse web UI, SaaS interfaces and creative web works.",
  "home.eyebrow": "Acrelate UI Lab · Interface & interaction index",
  "home.titleA": "Interfaces,",
  "home.titleB": "in the open.",
  "home.publishedCount": "/ Published works",
  "home.intro":
    "From interface components to interaction experiments. A curated index of web works you can read, run and keep polishing.",
  "home.browseFeatured": "Browse featured",
  "home.searchPlaceholder": "Search all works, tags or technologies…",
  "home.searchLabel": "Search all works",
  "home.searchSubmit": "Search",
  "home.openLivePreviewAction": "Open live preview",
  "home.viewStudyAction": "View study",
  "home.demoScreenshotAlt": "actual demo screenshot",
  "home.viewAll": "View all",
  "home.ctaTitle": "Explore the full index",
  "home.ctaBody": "Filter every work by category, theme, tag and technology.",
  "home.ctaAction": "Open Explore",
  "card.techStack": "Tech stack",
  "card.badges": "Work attributes",
  "card.themeLight": "Light",
  "card.themeDark": "Dark",
  "card.responsive": "Responsive",
  "card.desktopOnly": "Desktop only",
  "card.trustIsolated": "Isolated origin",
  "card.trustTrusted": "Trusted same-origin",
  "card.openPreview": "Open Live Preview",
  "card.openDetail": "View project details",
  "explore.metaDescription": "Filter the complete Acrelate UI Lab index by category, theme, tag and technology.",
  "explore.title": "Explore all works",
  "explore.subtitle": "Filter the full index by category, theme, tag and technology.",
  "explore.searchPlaceholder": "Search works, tags or technologies…",
  "explore.searchLabel": "Search works",
  "explore.clearSearch": "Clear search",
  "explore.filters": "Filters",
  "explore.categories": "Category",
  "explore.theme": "Theme",
  "explore.themeAll": "All themes",
  "explore.themeLight": "Light",
  "explore.themeDark": "Dark",
  "explore.tags": "Tags",
  "explore.sort": "Sort",
  "explore.sortFeatured": "Featured first",
  "explore.sortTitle": "By title",
  "explore.density": "View",
  "explore.densityComfortable": "Card view",
  "explore.densityCompact": "List view",
  "explore.resultsCount": "works",
  "explore.noResults": "No works match the current filters",
  "explore.clearAll": "Clear all filters",
  "detail.breadcrumb": "Breadcrumb",
  "detail.backToExplore": "Back to Explore",
  "detail.featured": "Featured",
  "detail.openPreview": "Open Live Preview",
  "detail.openDemoTab": "Open demo in new tab",
  "detail.overview": "Overview",
  "detail.tech": "Tech stack",
  "detail.tags": "Tags",
  "detail.sources": "Sources & files",
  "detail.viewSource": "View project source",
  "detail.viewOriginal": "View original source",
  "detail.viewReadme": "View project README",
  "detail.readmeTitle": "Project notes",
  "detail.readmeUnavailable": "Project notes are unavailable; read the README or the source repository instead.",
  "detail.related": "Related works",
  "detail.relatedEmpty": "No related works share this category or tags yet.",
  "about.metaDescription": "The mission, inclusion and licensing method, and index statistics of Acrelate UI Lab.",
  "about.title": "About UI Lab",
  "about.mission": "Mission",
  "about.missionBody":
    "Acrelate UI Lab is Acrelate's web interface and creative web laboratory. Each work keeps its own source, dependencies and build. Complete sites are included as the original and keep that experience; Showcase discovers, documents and previews them from the catalog and build output.",
  "about.method": "Inclusion & licensing",
  "about.method1":
    "Each work builds independently and must pass schema validation, a reproducible build and dist integrity checks before entering the public index.",
  "about.method2":
    "Third-party code is pinned to an upstream commit with its license text and attribution preserved; assets with unverifiable rights are never published.",
  "about.method3":
    "Previews run in an explicit sandbox; heavy WebGL works wait for a click before starting.",
  "about.stats": "Index stats",
  "about.categories": "Category",
  "about.works": "works",
  "about.publishedWorks": "Published works",
  "about.categoriesCovered": "Categories covered",
  "about.links": "Links",
  "about.openSource": "Open-source repository",
  "about.licenses": "Licenses",
  "footer.tagline": "A curated index of interface & creative interactive studies.",
  "footer.links": "Footer navigation",
  "footer.credit": "Built and curated by Acrelate",
  "notfound.title": "404",
  "notfound.body": "This page or work does not exist.",
  "notfound.workMissing": "Work not found",
  "notfound.back": "Back to Gallery",
  "notfound.explore": "Go to Explore",
  "route.loading": "Loading…",
  "preview.back": "Back to Gallery",
  "preview.newTab": "New tab",
  "preview.newTabAria": "Open demo in a new tab",
  "preview.fullscreen": "Fullscreen",
  "preview.fullscreenAria": "Fullscreen preview",
  "preview.detail": "Details",
  "preview.detailAria": "View project details",
  "preview.frameTitle": "preview",
  "preview.projectInfo": "Project information",
  "preview.tech": "Tech stack",
  "preview.tags": "Tags",
  "preview.meta": "Metadata",
  "preview.sources": "Sources & files",
  "preview.responsive": "Responsive",
  "preview.yes": "Yes",
  "preview.no": "No",
  "preview.theme": "Theme",
  "preview.license": "License",
  "preview.trust": "Sandbox policy",
  "preview.viewSource": "View project source",
  "preview.viewOriginal": "View original source",
  "preview.viewReadme": "View project README",
  "preview.stage": "Demo preview",
  "preview.viewport": "Viewport size",
  "preview.viewportDesktop": "Desktop view",
  "preview.viewportTablet": "Tablet view",
  "preview.viewportMobile": "Mobile view",
  "preview.hint": "Viewport switching only resizes the container; it is not a real device emulation",
  "preview.fullscreenError": "Fullscreen is unavailable in this browser. Open the demo in a new tab instead.",
  "preview.clickToLoad": "Click to load demo",
  "preview.heavyNote": "This work includes WebGL / heavy animation and starts on demand",
  "preview.loading": "Loading demo…",
  "preview.loadFailed": "Demo failed to load",
  "preview.loadFailedBody": "The request timed out or a resource is unavailable. Retry, or open in a new tab.",
  "preview.retry": "Retry",
  "preview.retryAria": "Retry loading",
  "preview.openInTab": "Open in a new tab",
  "preview.embedBlocked": "This work cannot be embedded. Open the original site in a new tab.",
};

const dictionaries: Record<Locale, Record<TranslationKey, string>> = { "zh-CN": zh, en };

export interface I18nContextValue {
  locale: Locale;
  t: (key: TranslationKey) => string;
  setLocale: (locale: Locale) => void;
}

// 未提供 Provider 时回退到中文，保证组件可以单独渲染和测试。
const fallbackValue: I18nContextValue = {
  locale: "zh-CN",
  t: (key) => zh[key],
  setLocale: () => {},
};

const I18nContext = createContext<I18nContextValue>(fallbackValue);

function detectLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "zh-CN") return stored;
  } catch {
    // 存储不可用时使用默认语言
  }
  return "zh-CN";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // 持久化失败时仅保留本次会话的语言选择
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({ locale, t: (key) => dictionaries[locale][key], setLocale }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}

/** 无障碍标签「作品标题：动作」，冒号随语言变化。 */
export function actionLabel(title: string, action: string, locale: Locale): string {
  return locale === "en" ? `${title}: ${action}` : `${title}：${action}`;
}
