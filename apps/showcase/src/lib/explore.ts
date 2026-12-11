import { categoryOrder } from "./catalog";

export type SortMode = "featured" | "title";
export type Density = "comfortable" | "compact";

export interface ExploreState {
  query: string;
  category: string;
  theme: "" | "light" | "dark";
  tag: string;
  sort: SortMode;
  density: Density;
}

export const EXPLORE_DEFAULTS: ExploreState = {
  query: "",
  category: "all",
  theme: "",
  tag: "",
  sort: "featured",
  density: "comfortable",
};

function oneOf<T extends string>(value: string | null, allowed: readonly T[], fallback: T): T {
  return value !== null && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
}

/** 从 URL 读取筛选状态；无法识别的取值回退到默认值。 */
export function readExploreState(params: URLSearchParams): ExploreState {
  return {
    query: params.get("q") ?? "",
    category: oneOf(params.get("category"), ["all", ...categoryOrder], EXPLORE_DEFAULTS.category),
    theme: oneOf(params.get("theme"), ["light", "dark"], EXPLORE_DEFAULTS.theme),
    tag: params.get("tag") ?? "",
    sort: oneOf(params.get("sort"), ["featured", "title"], EXPLORE_DEFAULTS.sort),
    density: oneOf(params.get("view"), ["comfortable", "compact"], EXPLORE_DEFAULTS.density),
  };
}

/** 默认值不写入 URL，保持链接干净。空白查询等同于没有查询。 */
export function toExploreParams(state: ExploreState): URLSearchParams {
  const params = new URLSearchParams();
  if (state.query.trim()) params.set("q", state.query);
  if (state.category !== EXPLORE_DEFAULTS.category) params.set("category", state.category);
  if (state.theme) params.set("theme", state.theme);
  if (state.tag) params.set("tag", state.tag);
  if (state.sort !== EXPLORE_DEFAULTS.sort) params.set("sort", state.sort);
  if (state.density !== EXPLORE_DEFAULTS.density) params.set("view", state.density);
  return params;
}

export function isDefaultExploreState(state: ExploreState): boolean {
  return toExploreParams(state).toString() === "";
}
