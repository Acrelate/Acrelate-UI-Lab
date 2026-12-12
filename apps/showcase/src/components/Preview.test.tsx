import { act, fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { expect, test, vi } from "vitest";
import catalogData from "../generated/catalog.json";
import { Preview } from "./Preview";

import type { CatalogItem } from "../types";

const rawCatalog = catalogData as CatalogItem[];

function renderPreview(id = "background-paths-hero") {
  const router = createMemoryRouter(
    [
      { path: "/preview/:id", element: <Preview /> },
      { path: "/projects/:id", element: <div>Detail</div> },
      { path: "/", element: <div>Gallery</div> },
    ],
    { initialEntries: [`/preview/${id}`] },
  );
  render(<RouterProvider router={router} />);
  return router;
}

test("Preview applies the project sandbox, exposes source links and marks the selected viewport", () => {
  renderPreview();
  const frame = screen.getByTitle("Background Paths Hero 预览");
  expect(frame.getAttribute("sandbox")).toBe("allow-scripts allow-popups");
  expect(frame.getAttribute("allow")).toBe("fullscreen; unload");
  expect(screen.getByRole("link", { name: "查看项目源码" }).getAttribute("href")).toBe(
    "https://github.com/Acrelate/Acrelate-UI-Lab/tree/main/projects/background-paths-hero",
  );
  expect(screen.getByRole("link", { name: "kokonutUI · MIT · 固定上游提交" })).toBeTruthy();

  expect(document.querySelector('a[href$="/README.md"]')).toBeNull();
  expect(frame.style.width).toBe("100%");
  fireEvent.click(screen.getByRole("button", { name: "平板视图" }));
  expect(frame.style.width).toBe("820px");
  const stage = frame.parentElement!;
  stage.scrollLeft = 144;
  fireEvent.click(screen.getByRole("button", { name: "移动视图" }));
  expect(frame.style.width).toBe("390px");
  expect(stage.scrollLeft).toBe(0);
  expect(screen.getByRole("button", { name: "移动视图" }).getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByRole("button", { name: "桌面视图" }).getAttribute("aria-pressed")).toBe("false");
  fireEvent.load(frame);
  expect(screen.queryByText("正在加载 Demo…")).toBeNull();
});

test("Preview resets loading and isolation state when the project changes", async () => {
  const router = renderPreview();
  fireEvent.load(screen.getByTitle("Background Paths Hero 预览"));
  expect(screen.queryByText("正在加载 Demo…")).toBeNull();

  await act(async () => {
    await router.navigate("/preview/poco-landing");
  });
  const nextFrame = screen.getByTitle("Poco Landing 预览");
  expect(screen.queryByText("正在加载 Demo…")).not.toBeNull();
  expect(nextFrame.getAttribute("sandbox")).toBe("allow-scripts allow-popups");
  fireEvent.load(nextFrame);
  expect(screen.queryByText("正在加载 Demo…")).toBeNull();
});

test("Preview exposes a timeout error and retries with a fresh loading cycle", () => {
  vi.useFakeTimers();
  try {
    renderPreview();
    act(() => {
      vi.advanceTimersByTime(15_001);
    });
    expect(screen.getByRole("alert").textContent).toContain("Demo 加载失败");

    fireEvent.click(screen.getByRole("button", { name: "重试加载" }));
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByText("正在加载 Demo…")).not.toBeNull();
    fireEvent.load(screen.getByTitle("Background Paths Hero 预览"));
    expect(screen.queryByText("正在加载 Demo…")).toBeNull();
  } finally {
    vi.useRealTimers();
  }
});

test("Preview never mounts a heavy iframe during heavy-to-heavy navigation without a new user action", async () => {
  const originalLength = rawCatalog.length;
  rawCatalog.push(
    { ...rawCatalog[0], id: "heavy-one", title: "Heavy One", category: "creative-web" },
    { ...rawCatalog[0], id: "heavy-two", title: "Heavy Two", category: "creative-web" },
  );
  const addedFrames: string[] = [];
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (!(node instanceof HTMLElement)) continue;
        if (node instanceof HTMLIFrameElement) addedFrames.push(node.src);
        node.querySelectorAll("iframe").forEach((frame) => addedFrames.push(frame.src));
      }
    }
  });

  try {
    const router = renderPreview("heavy-one");
    observer.observe(document.body, { childList: true, subtree: true });
    fireEvent.click(screen.getByRole("button", { name: /点击加载 Demo/ }));
    expect(screen.getByTitle("Heavy One 预览")).toBeTruthy();

    await act(async () => {
      await router.navigate("/preview/heavy-two");
    });
    observer.disconnect();
    expect(screen.queryByTitle("Heavy Two 预览")).toBeNull();
    expect(screen.getByRole("button", { name: /点击加载 Demo/ })).toBeTruthy();
    expect(addedFrames.some((src) => src.includes("/demos/heavy-two/"))).toBe(false);
  } finally {
    observer.disconnect();
    rawCatalog.length = originalLength;
  }
});

test("Preview opens an external href in the iframe and skips the iframe when embedding is link-only", async () => {
  const originalLength = rawCatalog.length;
  rawCatalog.push(
    {
      ...rawCatalog[0],
      id: "external-frame",
      title: "External Frame",
      preview: { ...rawCatalog[0].preview, href: "https://example.com/frame/" },
    },
    {
      ...rawCatalog[0],
      id: "external-link",
      title: "External Link",
      preview: { ...rawCatalog[0].preview, href: "https://example.com/site/", embed: "link" },
    },
  );
  try {
    const router = renderPreview("external-frame");
    expect(screen.getByTitle("External Frame 预览").getAttribute("src")).toBe("https://example.com/frame/");
    expect(screen.getByRole("link", { name: "在新标签页打开 Demo" }).getAttribute("href")).toBe(
      "https://example.com/frame/",
    );

    await act(async () => {
      await router.navigate("/preview/external-link");
    });
    expect(screen.queryByTitle("External Link 预览")).toBeNull();
    expect(screen.getByText("该作品不能嵌入预览框。请在新标签页打开原始站点。")).toBeTruthy();
    const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(hrefs).toContain("https://example.com/site/");
  } finally {
    rawCatalog.length = originalLength;
  }
});

test.each([
  ["返回 Gallery", "/"],
  ["查看项目详情", "/projects/poco-landing"],
])("Preview routes %s consistently on direct entry and after visiting details", async (name, path) => {
  const router = renderPreview("poco-landing");
  const follow = async () => {
    await act(async () => {
      fireEvent.click(screen.getByRole("link", { name }));
    });
    expect(router.state.location.pathname).toBe(path);
  };
  await follow();
  await act(async () => {
    await router.navigate("/projects/poco-landing");
    await router.navigate("/preview/poco-landing");
  });
  await follow();
});

test("Preview requests fullscreen on the stage and opens the same demo separately", () => {
  renderPreview();
  const frame = screen.getByTitle("Background Paths Hero 预览");
  const stage = frame.parentElement!;
  stage.requestFullscreen = vi.fn().mockResolvedValue(undefined);
  fireEvent.click(screen.getByRole("button", { name: "全屏预览" }));
  expect(stage.requestFullscreen).toHaveBeenCalledOnce();
  const link = screen.getByRole("link", { name: "在新标签页打开 Demo" });
  expect(link.getAttribute("href")).toBe(frame.getAttribute("src"));
  expect(link.getAttribute("target")).toBe("_blank");
});
