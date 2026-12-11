import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { expect, test } from "vitest";
import { getFeatured } from "../lib/catalog";
import { I18nProvider } from "../i18n";
import { FeaturedHero } from "./FeaturedHero";

const featured = getFeatured();
if (!featured) throw new Error("catalog has no featured work");
const item = featured;

function renderHero() {
  const router = createMemoryRouter([
    { path: "/", element: <I18nProvider><FeaturedHero item={item} /></I18nProvider> },
  ]);
  render(<RouterProvider router={router} />);
  return screen.getByRole("region", { name: item.title });
}

test("featured hero opens the detail page and offers Live Preview as a second entry", () => {
  const hero = renderHero();
  const detail = within(hero).getByRole("link", { name: `${item.title}：查看作品详情` });
  const preview = within(hero).getByRole("link", { name: `${item.title}：打开 Live Preview` });
  expect(detail.getAttribute("href")).toBe(`/projects/${item.id}`);
  expect(preview.getAttribute("href")).toBe(`/preview/${item.id}`);
  expect(detail.textContent).toContain("View study");
  expect(preview.textContent).toContain("Open live preview");
  // 两个入口并列：嵌套链接是无效 HTML
  expect(detail.contains(preview)).toBe(false);
  expect(within(hero).getAllByRole("link")).toHaveLength(2);
  // 标题仍是标题，可被读屏器的标题导航定位
  expect(within(hero).getByRole("heading", { level: 2 }).textContent).toBe(item.title);
});

test("featured hero caption still reports licence and responsive support", () => {
  const hero = renderHero();
  const caption = hero.querySelector(".featured-hero-caption");
  expect(caption?.textContent).toContain(item.license);
  expect(caption?.textContent).toContain(item.responsive ? "响应式" : "仅桌面");
});
