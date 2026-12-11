import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { expect, test } from "vitest";
import { catalog } from "../lib/catalog";
import { I18nProvider } from "../i18n";
import { ProjectCard } from "./ProjectCard";

const item = catalog[0];

function renderCard(variant: "grid" | "row" | "compact") {
  const router = createMemoryRouter([
    { path: "/", element: <I18nProvider><ProjectCard item={item} variant={variant} /></I18nProvider> },
  ]);
  render(<RouterProvider router={router} />);
  return screen.getByRole("article");
}

// 链接互相嵌套是无效 HTML，键盘与读屏器也无法分别到达两个入口
function expectSeparateEntries(container: HTMLElement) {
  const detail = within(container).getByRole("link", { name: `${item.title}：查看作品详情` });
  const preview = within(container).getByRole("link", { name: `${item.title}：打开 Live Preview` });
  expect(detail.getAttribute("href")).toBe(`/projects/${item.id}`);
  expect(preview.getAttribute("href")).toBe(`/preview/${item.id}`);
  expect(detail.contains(preview)).toBe(false);
  expect(preview.contains(detail)).toBe(false);
  expect(within(container).getAllByRole("link")).toHaveLength(2);
  return { detail, preview };
}

test.each(["grid", "row", "compact"] as const)(
  "%s card opens the detail page from its body and offers Live Preview as a separate link",
  (variant) => {
    const article = renderCard(variant);
    const { preview } = expectSeparateEntries(article);
    // Live Preview 的可见文案不是只靠图标或颜色表达的
    expect(preview.textContent).toContain("打开 Live Preview");
    expect(within(article).getByRole("heading", { level: 3 }).textContent).toContain(item.title);
  },
);

test("the compact card drops the tech list but keeps both entries", () => {
  const article = renderCard("compact");
  expectSeparateEntries(article);
  expect(within(article).queryByRole("list", { name: "技术栈" })).toBeNull();
});

test("cards grouped under a category heading can hide the repeated category name", () => {
  const router = createMemoryRouter([
    {
      path: "/",
      element: (
        <I18nProvider>
          <ProjectCard item={item} variant="row" showCategory={false} />
        </I18nProvider>
      ),
    },
  ]);
  render(<RouterProvider router={router} />);
  const article = screen.getByRole("article");
  expectSeparateEntries(article);
  expect(article.querySelector(".project-card-meta")).toBeNull();
});
