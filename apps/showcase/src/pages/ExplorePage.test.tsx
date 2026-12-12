import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { I18nProvider } from "../i18n";
import { catalog, filterCatalog, getAllTags } from "../lib/catalog";
import { ExplorePage } from "./ExplorePage";

// 语言偏好存在 localStorage 里，用例之间不能互相串用
beforeEach(() => localStorage.clear());
afterEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

/** 测试环境默认是 1024px 宽屏；按需把媒体查询桩成窄屏。 */
function stubNarrowViewport() {
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }) as unknown as MediaQueryList,
  );
}

function renderExplore(url = "/explore") {
  const router = createMemoryRouter(
    [{ path: "/explore", element: <I18nProvider><ExplorePage /></I18nProvider> }],
    { initialEntries: [url] },
  );
  render(<RouterProvider router={router} />);
  return router;
}

function workTitles() {
  return screen
    .getAllByRole("article")
    .map((article) => within(article).getByRole("heading", { level: 3 }).textContent);
}

test("Explore shows every published work when no filters are set", () => {
  renderExplore();
  expect(workTitles().sort()).toEqual(catalog.map((item) => item.title).sort());
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("探索全部作品");
});

test("typing in search filters the list and writes the query to the URL", async () => {
  const user = userEvent.setup();
  const router = renderExplore();

  await user.type(screen.getByRole("searchbox"), "zzz-no-match");

  expect(router.state.location.search).toBe("?q=zzz-no-match");
  expect(screen.queryByRole("article")).toBeNull();
  expect(screen.getByText("没有找到符合条件的作品")).toBeTruthy();

  await user.click(screen.getByRole("button", { name: "清除搜索" }));
  expect(router.state.location.search).toBe("");
  expect(screen.getAllByRole("article")).toHaveLength(catalog.length);
});

test("theme filter narrows the results and is reflected in the URL", async () => {
  const user = userEvent.setup();
  const router = renderExplore();

  const themeGroup = screen.getByRole("group", { name: "主题" });
  await user.click(within(themeGroup).getByRole("button", { name: "深色" }));

  const dark = filterCatalog({ theme: "dark" });
  expect(router.state.location.search).toBe("?theme=dark");
  expect(workTitles().sort()).toEqual(dark.map((item) => item.title).sort());
  expect(within(themeGroup).getByRole("button", { name: "深色" }).getAttribute("aria-pressed")).toBe("true");
});

test("filters read from a shared URL are applied on load", () => {
  renderExplore("/explore?category=hero-sections&view=compact");
  expect(workTitles().sort()).toEqual(
    filterCatalog({ category: "hero-sections" }).map((item) => item.title).sort(),
  );
  expect(screen.getByRole("button", { name: "列表视图" }).getAttribute("aria-pressed")).toBe("true");
});

test("unknown filter values in the URL fall back to the defaults", () => {
  renderExplore("/explore?category=boom&theme=neon&sort=random");
  expect(screen.getAllByRole("article")).toHaveLength(catalog.length);
});

test("clearing all filters restores the full list from either clear button", async () => {
  const user = userEvent.setup();
  // 没有结果时分节标题与空状态各有一个「清除所有筛选」
  const empty = renderExplore("/explore?theme=dark&q=zzz");
  const clearButtons = screen.getAllByRole("button", { name: "清除所有筛选" });
  expect(clearButtons.length).toBeGreaterThanOrEqual(1);

  await user.click(clearButtons[0]);

  expect(empty.state.location.search).toBe("");
  expect(screen.getAllByRole("article")).toHaveLength(catalog.length);
});

test("clear all filters keeps results on screen when they were already filtered", async () => {
  const user = userEvent.setup();
  const router = renderExplore("/explore?theme=dark");

  await user.click(screen.getByRole("button", { name: "清除所有筛选" }));

  expect(router.state.location.search).toBe("");
  expect(screen.getAllByRole("article")).toHaveLength(catalog.length);
  expect(screen.queryByRole("button", { name: "清除所有筛选" })).toBeNull();
});

test("switching the language translates the page and updates <html lang>", async () => {
  const user = userEvent.setup();
  renderExplore();

  await user.click(screen.getByRole("button", { name: "语言：中文" }));
  await user.click(screen.getByRole("menuitemradio", { name: "English" }));

  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Explore all works");
  expect(screen.getByRole("searchbox").getAttribute("aria-label")).toBe("Search works");
  expect(document.documentElement.lang).toBe("en");
  expect(localStorage.getItem("uilab-locale")).toBe("en");
  expect(screen.queryByRole("menu")).toBeNull();
});

test("tag filters stay expanded on wide screens", () => {
  renderExplore();
  expect(screen.getByRole("button", { name: "标签" }).getAttribute("aria-expanded")).toBe("true");
  const tags = screen.getByRole("group", { name: "标签" });
  expect(within(tags).getAllByRole("button").length).toBeGreaterThan(0);
  // 标签与计数在可访问名称里用空格分开。
  const { tag, count } = getAllTags()[0];
  expect(within(tags).getByRole("button", { name: `${tag} ${count}` })).toBeTruthy();
  expect(screen.getByRole("button", { name: `全部 ${catalog.length}` })).toBeTruthy();
});

test("tag filters stay collapsed on narrow screens and expand on demand", async () => {
  const user = userEvent.setup();
  stubNarrowViewport();
  const router = renderExplore();
  const toggle = screen.getByRole("button", { name: "标签" });
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByRole("group", { name: "标签" })).toBeNull();

  await user.click(toggle);

  const { tag: label, count } = getAllTags()[0];
  const tag = within(screen.getByRole("group", { name: "标签" })).getByRole("button", { name: `${label} ${count}` });
  await user.click(tag);
  expect(tag.getAttribute("aria-pressed")).toBe("true");
  expect(router.state.location.search).toBe(`?tag=${encodeURIComponent(label)}`);
});

test("a tag filter opened from a shared URL keeps the tag list visible", () => {
  stubNarrowViewport();
  renderExplore("/explore?tag=hero");
  expect(screen.getByRole("button", { name: "标签" }).getAttribute("aria-expanded")).toBe("true");
  const tags = screen.getByRole("group", { name: "标签" });
  expect(within(tags).getByRole("button", { name: /hero/ }).getAttribute("aria-pressed")).toBe("true");
  expect(screen.getAllByRole("article")).toHaveLength(filterCatalog({ tag: "hero" }).length);
});

test("a collapsed tag filter shows which tag is still applied", async () => {
  const user = userEvent.setup();
  stubNarrowViewport();
  renderExplore("/explore?tag=hero");

  await user.click(screen.getByRole("button", { name: "标签" }));

  expect(screen.queryByRole("group", { name: "标签" })).toBeNull();
  expect(screen.getByRole("button", { name: "标签 hero" }).getAttribute("aria-expanded")).toBe("false");
  // 收起不会丢掉筛选
  expect(screen.getAllByRole("article")).toHaveLength(filterCatalog({ tag: "hero" }).length);
});

// 链接互相嵌套是无效 HTML，键盘与读屏器也无法分别到达两个入口
function expectCardEntries(url: string) {
  renderExplore(url);
  for (const item of catalog) {
    const detail = screen.getByRole("link", { name: `${item.title}：查看作品详情` });
    const article = detail.closest("article");
    if (!article) throw new Error(`card for ${item.title} is not an article`);
    const preview = within(article).getByRole("link", { name: `${item.title}：打开 Live Preview` });
    expect(detail.getAttribute("href")).toBe(`/projects/${item.id}`);
    expect(preview.getAttribute("href")).toBe(`/preview/${item.id}`);
    expect(detail.contains(preview)).toBe(false);
    expect(within(article).getAllByRole("link")).toHaveLength(2);
  }
}

test.each(["/explore", "/explore?view=compact"])(
  "every card in %s opens the detail page and keeps Live Preview as a separate link",
  expectCardEntries,
);
