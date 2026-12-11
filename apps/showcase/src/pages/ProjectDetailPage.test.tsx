import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { I18nProvider } from "../i18n";
import { catalog } from "../lib/catalog";
import { ProjectDetailPage } from "./ProjectDetailPage";

const item = catalog.find((entry) => entry.id === "hello-hero") ?? catalog[0];

function renderDetail(id: string) {
  const router = createMemoryRouter(
    [{ path: "/projects/:id", element: <I18nProvider><ProjectDetailPage /></I18nProvider> }],
    { initialEntries: [`/projects/${id}`] },
  );
  render(<RouterProvider router={router} />);
  return router;
}

function mockReadme(markdown: string) {
  return vi.fn().mockResolvedValue({ ok: true, text: () => Promise.resolve(markdown) });
}

beforeEach(() => {
  document.head.innerHTML = '<meta property="og:type" content="website">';
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test("detail page shows the work's metadata, actions and sources", () => {
  vi.stubGlobal("fetch", mockReadme(`# ${item.title}\n\nNotes.`));
  renderDetail(item.id);

  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(item.title);
  expect(screen.getByRole("link", { name: `${item.title}：打开 Live Preview` }).getAttribute("href")).toBe(
    `/preview/${item.id}`,
  );
  expect(screen.getByRole("link", { name: "查看项目源码" }).getAttribute("href")).toBe(item.source.repository);
  // 来源列表与 README 分节标题各有一个指向原始 README 的链接
  const readmeLinks = screen.getAllByRole("link", { name: /查看项目 README/ });
  expect(readmeLinks.length).toBeGreaterThanOrEqual(1);
  for (const link of readmeLinks) {
    expect(link.getAttribute("href")).toBe(`/projects/${item.id}/README.md`);
  }
  for (const tech of item.technologies) {
    expect(screen.getByText(tech)).toBeTruthy();
  }
  expect(document.title).toBe(`${item.title} · Acrelate UI Lab`);
  expect(document.querySelector('meta[property="og:type"]')?.getAttribute("content")).toBe("article");
});

test("the project README is fetched from the published project directory and rendered", async () => {
  const fetchMock = mockReadme(
      `# Notes\n\nRead the [license](./LICENSE).\n\n<script>alert(1)</script>`,
  );
  vi.stubGlobal("fetch", fetchMock);
  renderDetail(item.id);

  const heading = await screen.findByRole("heading", { level: 2, name: "Notes" });
  expect(heading.tagName).toBe("H2");
  expect(screen.getByRole("link", { name: "license" }).getAttribute("href")).toBe(
    `/projects/${item.id}/LICENSE`,
  );
  expect(screen.getByRole("link", { name: "license" }).getAttribute("target")).toBe("_blank");
  expect(document.querySelector(".markdown-body script")).toBeNull();
  expect(fetchMock).toHaveBeenCalledWith(`/projects/${item.id}/README.md`);
});

test("a failed README request shows an unavailable note instead of breaking the page", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 404, text: () => Promise.resolve("") }));
  renderDetail(item.id);

  expect(await screen.findByText(/项目说明暂不可用/)).toBeTruthy();
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(item.title);
});

test("related works link to other project pages", () => {
  vi.stubGlobal("fetch", mockReadme("Notes."));
  renderDetail(item.id);
  const related = screen.getByRole("heading", { name: /相关作品/ }).closest("section");
  const links = within(related as HTMLElement).getAllByRole("link");
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    expect(link.getAttribute("href")).toMatch(/^\/projects\//);
    expect(link.getAttribute("href")).not.toBe(`/projects/${item.id}`);
  }
});

test("an unknown work shows the not-found page", () => {
  renderDetail("does-not-exist");
  expect(screen.getByText("这个页面或作品不存在。")).toBeTruthy();
  expect(screen.getByRole("link", { name: "返回 Gallery" }).getAttribute("href")).toBe("/");
  expect(screen.getByRole("link", { name: "去探索页" }).getAttribute("href")).toBe("/explore");
});
