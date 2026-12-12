import { act, fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { expect, test, vi } from "vitest";
import rawCatalog from "../generated/catalog.json";
import { Preview } from "./Preview";

function renderPreview(id = "background-paths-hero") {
  const router = createMemoryRouter(
    [
      { path: "/preview/:id", element: <Preview /> },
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

  fireEvent.click(screen.getByRole("button", { name: "移动视图" }));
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
    await router.navigate("/preview/hello-hero");
  });
  const nextFrame = screen.getByTitle("Hello Hero 预览");
  expect(screen.queryByText("正在加载 Demo…")).not.toBeNull();
  expect(nextFrame.getAttribute("sandbox")).toBe("allow-scripts allow-popups");
  fireEvent.load(nextFrame);
  expect(screen.queryByText("正在加载 Demo…")).toBeNull();
});

test("Preview exposes a timeout error and retries with a fresh loading cycle", () => {
  vi.useFakeTimers();
  try {
    renderPreview("hello-hero");
    act(() => {
      vi.advanceTimersByTime(15_001);
    });
    expect(screen.getByRole("alert").textContent).toContain("Demo 加载失败");

    fireEvent.click(screen.getByRole("button", { name: "重试加载" }));
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByText("正在加载 Demo…")).not.toBeNull();
    fireEvent.load(screen.getByTitle("Hello Hero 预览"));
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
