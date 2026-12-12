import { expect, test } from "vitest";
import {
  catalog,
  categoryLabel,
  demoUrl,
  categoryOrder,
  filterCatalog,
  getAllTags,
  getCategoryCounts,
  getCategoryOptions,
  getById,
  getFeatured,
  isHeavyCategory,
  matchesQuery,
  relatedItems,
} from "./catalog";

test("catalog is the generated published list and every id resolves", () => {
  expect(catalog.length).toBeGreaterThan(0);
  expect(catalog.every((item) => item.status === "published")).toBe(true);
  for (const item of catalog) {
    expect(getById(item.id)).toBe(item);
  }
  expect(getById("does-not-exist")).toBeUndefined();
  expect(getById(undefined)).toBeUndefined();
});

test("category labels cover every category and fall back to the raw slug", () => {
  for (const value of categoryOrder) {
    expect(categoryLabel(value, "zh-CN")).not.toBe(value);
    expect(categoryLabel(value, "en")).not.toBe(value);
  }
  expect(categoryLabel("creative-web", "zh-CN")).toBe("创意 Web");
  expect(categoryLabel("creative-web", "en")).toBe("Creative Web");
  expect(categoryLabel("not-a-category")).toBe("not-a-category");

  const options = getCategoryOptions("en");
  expect(options[0]).toEqual({ value: "all", label: "All" });
  expect(options.map((option) => option.value)).toEqual(["all", ...categoryOrder]);
});

test("category counts sum back to the catalog and only list known categories", () => {
  const counts = getCategoryCounts();
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  expect(total).toBe(catalog.length);
  expect(Object.keys(counts).sort()).toEqual([...categoryOrder].sort());
});

test("filterCatalog narrows by category, theme and tag", () => {
  const category = catalog[0].category;
  const theme = catalog[0].theme[0];
  const tag = catalog[0].tags[0];

  expect(filterCatalog({ category }).every((item) => item.category === category)).toBe(true);
  expect(filterCatalog({ theme }).every((item) => item.theme.includes(theme))).toBe(true);
  expect(filterCatalog({ tag }).every((item) => item.tags.includes(tag))).toBe(true);
  expect(filterCatalog({ category: "all" })).toEqual(catalog);
  expect(filterCatalog({ tag: "no-such-tag" })).toEqual([]);
});

test("search matches title, description, tags and technologies case-insensitively", () => {
  const item = catalog[0];
  expect(matchesQuery(item, item.title.toUpperCase())).toBe(true);
  expect(matchesQuery(item, item.tags[0].toUpperCase())).toBe(true);
  expect(matchesQuery(item, item.technologies[0].toLowerCase())).toBe(true);
  expect(matchesQuery(item, "   ")).toBe(true);
  expect(matchesQuery(item, "zz-no-match-zz")).toBe(false);
  expect(filterCatalog({ query: item.title }).map((entry) => entry.id)).toContain(item.id);
});

test("sorting by title is locale aware and leaves the shared catalog untouched", () => {
  const before = [...catalog];
  const sorted = filterCatalog({ sortLocale: "zh-CN" });
  expect(sorted.length).toBe(catalog.length);
  expect(sorted.map((item) => item.id)).toEqual(
    [...catalog].sort((a, b) => a.title.localeCompare(b.title, "zh-CN")).map((item) => item.id),
  );
  expect(catalog).toEqual(before);
});

test("tags are listed once each, most used first", () => {
  const tags = getAllTags();
  const names = tags.map((entry) => entry.tag);
  expect(new Set(names).size).toBe(names.length);
  for (let index = 1; index < tags.length; index += 1) {
    expect(tags[index - 1].count).toBeGreaterThanOrEqual(tags[index].count);
  }
  const someTag = names[0];
  expect(tags.find((entry) => entry.tag === someTag)?.count).toBe(
    catalog.filter((item) => item.tags.includes(someTag)).length,
  );
});

test("related works exclude the item, prefer the same category and respect the limit", () => {
  for (const item of catalog) {
    const related = relatedItems(item, 2);
    expect(related.length).toBeLessThanOrEqual(2);
    expect(related.map((other) => other.id)).not.toContain(item.id);
    // 同分类的权重高于任何标签 / 技术栈重合，所以同分类作品排在最前
    const siblings = catalog.filter(
      (other) => other.category === item.category && other.id !== item.id,
    );
    if (siblings.length > 0) {
      const leading = related.slice(0, Math.min(related.length, siblings.length));
      expect(leading.every((other) => other.category === item.category)).toBe(true);
    }
  }
  // 毫无关联的作品不会出现在相关列表里
  const stranger = { ...catalog[0], id: "stranger", category: "ui-components", tags: ["lonely"], technologies: ["none"] };
  expect(relatedItems(stranger as typeof catalog[number], 5).map((other) => other.id)).toEqual(
    catalog.filter((other) => other.category === "ui-components").map((other) => other.id),
  );
});

test("only creative-web needs click-to-load", () => {
  expect(isHeavyCategory("creative-web")).toBe(true);
  expect(categoryOrder.filter(isHeavyCategory)).toEqual(["creative-web"]);
});

test("demoUrl keeps local demos and passes through an absolute preview href", () => {
  const item = catalog[0];
  expect(demoUrl(item)).toContain(`/demos/${item.id}/index.html`);
  expect(demoUrl({ ...item, preview: { ...item.preview, href: "https://example.com/demo/" } })).toBe(
    "https://example.com/demo/",
  );
});

test("exactly the featured items are returned as featured", () => {
  const featured = getFeatured();
  expect(featured?.featured).toBe(true);
  expect(featured).toBe(catalog.find((item) => item.featured));
});
