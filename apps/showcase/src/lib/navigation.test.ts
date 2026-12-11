import { afterEach, beforeEach, expect, test, vi } from "vitest";

let scrollY = 0;
const scrollTo = vi.fn((_x: number, y: number) => {
  scrollY = y;
});

const home = { key: "default", pathname: "/", search: "" };
const explore = { key: "k-explore", pathname: "/explore", search: "" };

/** 重新导入模块，让每个用例都从干净的历史记录开始。 */
async function loadNavigation() {
  vi.resetModules();
  return import("./navigation");
}

/** 模拟用户滚动：更新位置并派发 scroll 事件，让模块记录到离开前的位置。 */
function scrollToY(y: number) {
  scrollY = y;
  window.dispatchEvent(new Event("scroll"));
}

/** 模拟一个不是路由器创建的历史条目（例如用户手动输入的地址）。 */
function foreignEntry() {
  window.history.replaceState(null, "", window.location.href);
}

beforeEach(() => {
  scrollY = 0;
  scrollTo.mockClear();
  Object.defineProperty(window, "scrollY", { configurable: true, get: () => scrollY });
  window.scrollTo = scrollTo as unknown as typeof window.scrollTo;
  foreignEntry();
  // 与页面标记一致：main 通过 tabindex 才能被程序聚焦
  document.body.innerHTML = '<main id="main-content" tabindex="-1"></main>';
});

afterEach(() => {
  document.body.innerHTML = "";
});

test("首次加载不干预滚动，只登记当前条目", async () => {
  const navigation = await loadNavigation();
  scrollToY(480);

  navigation.handleNavigation(home, "POP");

  expect(scrollTo).not.toHaveBeenCalled();
  expect(typeof window.history.state?.__uilabEntry).toBe("string");
  // state 为 null 的条目，路由器读到的 idx 是 null；登记后必须保持一致
  expect(window.history.state.idx).toBeNull();
});

test("进入新路径时回到顶部，页面挂载后把焦点交给主内容", async () => {
  const navigation = await loadNavigation();
  navigation.handleNavigation(home, "POP");
  scrollToY(700);

  navigation.handleNavigation(explore, "PUSH");
  navigation.settlePage();

  expect(scrollTo).toHaveBeenLastCalledWith(0, 0);
  expect(document.activeElement).toBe(document.getElementById("main-content"));
});

test("后退时恢复离开该条目时的滚动位置", async () => {
  const navigation = await loadNavigation();
  navigation.handleNavigation(home, "POP");
  scrollToY(700);
  navigation.handleNavigation(explore, "PUSH");
  scrollToY(300);

  navigation.handleNavigation(home, "POP");
  navigation.settlePage();

  expect(scrollTo).toHaveBeenLastCalledWith(0, 700);
  expect(scrollY).toBe(700);
});

test("原地替换（筛选条件写入 URL）保持滚动位置，并把位置带到新条目", async () => {
  const navigation = await loadNavigation();
  navigation.handleNavigation(explore, "PUSH");
  scrollToY(300);

  navigation.handleNavigation({ ...explore, key: "k-replaced", search: "?theme=dark" }, "REPLACE");

  expect(scrollTo).not.toHaveBeenCalled();
  expect(document.activeElement).not.toBe(document.getElementById("main-content"));

  navigation.handleNavigation(home, "PUSH");
  navigation.handleNavigation({ ...explore, key: "k-replaced", search: "?theme=dark" }, "POP");
  navigation.settlePage();

  expect(scrollTo).toHaveBeenLastCalledWith(0, 300);
});

test("手动输入的地址即使与初始条目路径相同，也当作新页面回到顶部", async () => {
  const navigation = await loadNavigation();
  navigation.handleNavigation(home, "POP");
  scrollToY(700);
  navigation.handleNavigation(explore, "PUSH");
  scrollToY(0);

  foreignEntry();
  navigation.handleNavigation(home, "POP");
  navigation.settlePage();

  expect(scrollTo).toHaveBeenLastCalledWith(0, 0);
});

test("离开手动输入的条目后再后退，恢复其位置", async () => {
  const navigation = await loadNavigation();
  navigation.handleNavigation(home, "POP");

  foreignEntry();
  navigation.handleNavigation({ ...explore, key: "default" }, "POP");
  scrollToY(250);
  navigation.handleNavigation({ ...home, key: "k-about", pathname: "/about" }, "PUSH");
  scrollToY(0);

  navigation.handleNavigation({ ...explore, key: "default" }, "POP");
  navigation.settlePage();

  expect(scrollTo).toHaveBeenLastCalledWith(0, 250);
});

test("无法写入 history.state 时退回用路径区分条目", async () => {
  const navigation = await loadNavigation();
  const replaceState = vi
    .spyOn(window.history, "replaceState")
    .mockImplementation(() => {
      throw new DOMException("denied");
    });

  try {
    navigation.handleNavigation(home, "POP");
    scrollToY(120);
    navigation.handleNavigation({ key: "default", pathname: "/about", search: "" }, "POP");
  } finally {
    replaceState.mockRestore();
  }

  expect(scrollTo).toHaveBeenLastCalledWith(0, 0);
});
