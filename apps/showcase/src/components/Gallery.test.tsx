import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { expect, test } from "vitest";
import { catalog, categoryOrder, getFeatured } from "../lib/catalog";
import { Gallery } from "./Gallery";
import { I18nProvider } from "../i18n";

function renderHome() {
  const router = createMemoryRouter(
    [
      { path: "/", element: <I18nProvider><Gallery /></I18nProvider> },
      { path: "/projects/:id", element: <div>project detail</div> },
      { path: "/preview/:id", element: <div>preview</div> },
    ],
    { initialEntries: ["/"] },
  );
  render(<RouterProvider router={router} />);
  return router;
}

test("home shows up to three non-featured works per category with full counts and Explore links", () => {
  renderHome();
  const featured = getFeatured();
  const displayed = featured ? [featured] : [];
  const sections = Array.from(document.querySelectorAll(".home-category"));
  for (const category of categoryOrder) {
    const all = catalog.filter((item) => item.category === category);
    const picks = all.filter((item) => item !== featured).slice(0, 3);
    if (!picks.length) continue;
    const section = sections.shift()!;
    expect(section.querySelector(".home-category-count")?.textContent).toBe(
      String(all.length).padStart(2, "0"),
    );
    expect(section.querySelector(".home-category-aside a")?.getAttribute("href")).toBe(
      `/explore?category=${category}`,
    );
    expect(Array.from(section.querySelectorAll(".project-card-link"), (link) => link.getAttribute("href")))
      .toEqual(picks.map((item) => `/projects/${item.id}`));
    displayed.push(...picks);
  }
  expect(sections).toHaveLength(0);
  for (const item of displayed) {
    const detail = screen.getByRole("link", { name: `${item.title}：查看作品详情` });
    expect(detail.getAttribute("href")).toBe(`/projects/${item.id}`);
    const preview = screen.getByRole("link", { name: `${item.title}：打开 Live Preview` });
    expect(preview.getAttribute("href")).toBe(`/preview/${item.id}`);
  }
  // 链接互相嵌套是无效 HTML，键盘与读屏器也无法分别到达两个入口
  expect(document.querySelectorAll("a a")).toHaveLength(0);
});

test("activating a work card opens the project detail page", async () => {
  const user = userEvent.setup();
  const router = renderHome();
  const item = catalog[0];

  await user.click(screen.getByRole("link", { name: `${item.title}：查看作品详情` }));

  expect(router.state.location.pathname).toBe(`/projects/${item.id}`);
  expect(screen.getByText("project detail")).toBeTruthy();
});

test("the Live Preview link on a card opens the preview page instead", async () => {
  const user = userEvent.setup();
  const router = renderHome();
  const item = catalog[0];

  await user.click(screen.getByRole("link", { name: `${item.title}：打开 Live Preview` }));

  expect(router.state.location.pathname).toBe(`/preview/${item.id}`);
  expect(screen.getByText("preview")).toBeTruthy();
});
