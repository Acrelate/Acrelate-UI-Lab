import { expect, test } from "vitest";
import {
  EXPLORE_DEFAULTS,
  isDefaultExploreState,
  readExploreState,
  toExploreParams,
  type ExploreState,
} from "./explore";

test("default state produces an empty query string", () => {
  expect(toExploreParams(EXPLORE_DEFAULTS).toString()).toBe("");
  expect(isDefaultExploreState(EXPLORE_DEFAULTS)).toBe(true);
});

test("state round-trips through the URL", () => {
  const state: ExploreState = {
    query: "shader ui",
    category: "creative-web",
    theme: "dark",
    tag: "webgl",
    sort: "title",
    density: "compact",
  };
  const params = toExploreParams(state);
  expect(params.toString()).toBe("q=shader+ui&category=creative-web&theme=dark&tag=webgl&sort=title&view=compact");
  expect(readExploreState(params)).toEqual(state);
});

test("defaults are omitted so shared links stay short", () => {
  const params = toExploreParams({ ...EXPLORE_DEFAULTS, category: "hero-sections" });
  expect(params.toString()).toBe("category=hero-sections");
  expect(isDefaultExploreState(readExploreState(params))).toBe(false);
});

test("unknown or malformed values fall back to defaults", () => {
  const state = readExploreState(
    new URLSearchParams("category=boom&theme=neon&sort=random&view=zzz"),
  );
  expect(state).toEqual(EXPLORE_DEFAULTS);
});

test("a whitespace-only query counts as no filter", () => {
  const state = { ...EXPLORE_DEFAULTS, query: "   " };
  expect(toExploreParams(state).toString()).toBe("");
  expect(isDefaultExploreState(state)).toBe(true);
  // 非空查询里的空格原样保留，输入过程中不会被改写
  expect(toExploreParams({ ...EXPLORE_DEFAULTS, query: "shader ui " }).get("q")).toBe("shader ui ");
});

test("free-text values are preserved verbatim", () => {
  const state = readExploreState(new URLSearchParams("q=%E6%9E%81%E5%85%89&tag=framer-motion"));
  expect(state.query).toBe("极光");
  expect(state.tag).toBe("framer-motion");
});
