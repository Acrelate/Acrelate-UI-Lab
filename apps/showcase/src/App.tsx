import { lazy, Suspense, useEffect, useLayoutEffect } from "react";
import {
  HashRouter,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import { I18nProvider, useI18n } from "./i18n";
import { runWhenIdle } from "./lib/idle";
import { handleNavigation } from "./lib/navigation";
import { Gallery } from "./components/Gallery";
import { NotFound } from "./components/NotFound";
import { Preview } from "./components/Preview";

const ExplorePage = lazy(() =>
  import("./pages/ExplorePage").then((module) => ({ default: module.ExplorePage })),
);
const ProjectDetailPage = lazy(() =>
  import("./pages/ProjectDetailPage").then((module) => ({ default: module.ProjectDetailPage })),
);
const AboutPage = lazy(() =>
  import("./pages/AboutPage").then((module) => ({ default: module.AboutPage })),
);

/** 在条目变化的那次提交里安排滚动与焦点，早于页面自身的布局效果。 */
function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  // 依赖只取 location 上的稳定值；非路由器条目的 key 恒为 "default"，需靠路径区分
  const { key, pathname, search } = location;

  useLayoutEffect(() => {
    handleNavigation(location, navigationType);
    // navigationType 只在条目变化的那次提交里有意义，故不列入依赖
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, pathname, search]);

  return null;
}

function RouteFallback() {
  const { t } = useI18n();
  return (
    <p className="route-loading" role="status">
      {t("route.loading")}
    </p>
  );
}

/** 详情页是首页与探索页卡片的首要去向：空闲时预取分包，点击时不必等首次加载。 */
function RoutePrefetch() {
  useEffect(
    () =>
      runWhenIdle(() => {
        import("./pages/ProjectDetailPage").catch(() => {
          // 预取失败不影响使用，真正导航时懒加载会重试
        });
      }),
    [],
  );
  return null;
}

export function App() {
  return (
    <I18nProvider>
      <HashRouter>
        <ScrollManager />
        <RoutePrefetch />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Gallery />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/preview/:id" element={<Preview />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </HashRouter>
    </I18nProvider>
  );
}
