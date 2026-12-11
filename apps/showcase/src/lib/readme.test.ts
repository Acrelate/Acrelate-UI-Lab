import { expect, test } from "vitest";
import { renderReadme } from "./readme";

const BASE = "/projects/demo/";

function parse(html: string): { html: string; doc: DocumentFragment } {
  const template = document.createElement("template");
  template.innerHTML = html;
  return { html, doc: template.content };
}

test("markdown renders to HTML with headings demoted one level", () => {
  const { doc } = parse(renderReadme("# Title\n\n## Setup\n\n### Step\n\nBody **text**.", BASE));
  expect(doc.querySelector("h2")?.textContent).toBe("Title");
  expect(doc.querySelector("h3")?.textContent).toBe("Setup");
  expect(doc.querySelector("h4")?.textContent).toBe("Step");
  expect(doc.querySelector("h1")).toBeNull();
  expect(doc.querySelector("strong")?.textContent).toBe("text");
});

test("active content is stripped before injection", () => {
  const { html, doc } = parse(
    renderReadme(
      '<script>alert(1)</script>\n\n<img src="x.png" onerror="alert(1)">\n\n<a href="https://a.dev" onclick="steal()">link</a>\n\n<iframe src="https://evil.dev"></iframe>',
      BASE,
    ),
  );
  expect(html).not.toMatch(/<script|<iframe|onclick|onerror/);
  expect(doc.querySelector("script")).toBeNull();
  expect(doc.querySelector("iframe")).toBeNull();
  expect(doc.querySelector("a")?.getAttribute("onclick")).toBeNull();
  expect(doc.querySelector("img")?.getAttribute("onerror")).toBeNull();
});

test("relative links resolve against the published project directory and open in a new tab", () => {
  const { doc } = parse(
    renderReadme("[license](./LICENSE) [parent](../shared/NOTICE.txt) [abs](https://a.dev) [root](/docs) [anchor](#usage)", BASE),
  );
  const hrefs = [...doc.querySelectorAll("a")].map((link) => link.getAttribute("href"));
  expect(hrefs).toEqual([
    "/projects/demo/LICENSE",
    "/projects/shared/NOTICE.txt",
    "https://a.dev",
    "/docs",
    "#usage",
  ]);
  const external = [...doc.querySelectorAll("a")][2];
  expect(external.getAttribute("target")).toBe("_blank");
  expect(external.getAttribute("rel")).toBe("noreferrer noopener");
  // 页内锚点交给页面处理，不新增打开方式
  expect([...doc.querySelectorAll("a")][4].getAttribute("target")).toBeNull();
});

test("relative images and srcsets resolve and load lazily", () => {
  const { doc } = parse(
    renderReadme('![shot](shot.png)\n\n<img src="a.jpg" srcset="a-1x.jpg 1x, a-2x.jpg 2x">', BASE),
  );
  const images = [...doc.querySelectorAll("img")];
  expect(images[0].getAttribute("src")).toBe("/projects/demo/shot.png");
  expect(images[0].getAttribute("loading")).toBe("lazy");
  expect(images[0].getAttribute("decoding")).toBe("async");
  expect(images[1].getAttribute("src")).toBe("/projects/demo/a.jpg");
  expect(images[1].getAttribute("srcset")).toBe(
    "/projects/demo/a-1x.jpg 1x, /projects/demo/a-2x.jpg 2x",
  );
});

test("absolute and root-relative images are left untouched", () => {
  const { doc } = parse(renderReadme('![x](https://cdn.dev/x.png) ![y](/brand/y.png "title")', BASE));
  expect([...doc.querySelectorAll("img")].map((image) => image.getAttribute("src"))).toEqual([
    "https://cdn.dev/x.png",
    "/brand/y.png",
  ]);
});
