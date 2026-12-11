/**
 * 路由滚动与焦点管理。
 * - 进入新路径：回到顶部，页面挂载后把焦点移到主内容。
 * - 前进 / 后退：恢复离开该条目时的滚动位置。
 * - 原地替换（筛选条件写入 URL）：保持滚动位置与焦点不变。
 *
 * 滚动位置在滚动过程中持续记录：路由变化时文档可能已经变矮，
 * 此时读取 window.scrollY 只会得到被钳制后的值。
 */

/** 写入 history.state 的条目标记字段；路由器只读取 usr / key / idx，不会与之冲突。 */
const ENTRY_MARKER = "__uilabEntry";

const scrollPositions = new Map<string, number>();
/** 页面内容仍在加载时恢复滚动的最长重试时间。 */
const RESTORE_TIMEOUT = 1500;

let latestScrollY = 0;
let previousEntry: string | null = null;
let pendingRestore: number | null = null;
let restoreStartedAt = 0;
let focusPending = false;
let entryCounter = 0;

if (typeof window !== "undefined") {
  window.addEventListener(
    "scroll",
    () => {
      latestScrollY = window.scrollY;
    },
    { passive: true },
  );
}

interface HistoryEntry {
  key: string;
  pathname: string;
  search: string;
}

/**
 * 当前历史条目的身份，尚未登记过时返回 null。
 *
 * 路由器创建的条目带有唯一 key；其余条目（首次加载、用户在地址栏手动输入的地址）
 * key 恒为 "default"，彼此无法区分，因此由本模块在首次见到时写入一个标记。
 */
function currentEntryId(location: HistoryEntry): string | null {
  if (location.key !== "default") return location.key;
  const stamped = window.history.state?.[ENTRY_MARKER];
  return typeof stamped === "string" ? stamped : null;
}

/**
 * 给当前条目登记身份；无法写入 history.state 时退回用路径区分。
 * state 为 null 的条目路由器读到的 idx 是 null，这里保持一致，避免改变它的条目序号计算。
 */
function registerEntry(location: HistoryEntry): string {
  const id = `entry-${++entryCounter}`;
  try {
    window.history.replaceState(
      { idx: null, ...window.history.state, [ENTRY_MARKER]: id },
      "",
    );
    return id;
  } catch {
    return `path:${location.pathname}${location.search}`;
  }
}

/** 由路由管理器在条目变化的那次提交里调用，早于页面自身的布局效果。 */
export function handleNavigation(location: HistoryEntry, type: "POP" | "PUSH" | "REPLACE") {
  const previousScroll = latestScrollY;
  const from = previousEntry;
  let to = currentEntryId(location);
  const firstSeen = to === null;
  if (to === null) to = registerEntry(location);

  if (from === null) {
    // 首次加载：沿用浏览器自身的滚动恢复
    previousEntry = to;
    latestScrollY = window.scrollY;
    return;
  }

  if (type === "REPLACE") {
    // 原地替换：继承原位置的记录，之后返回时仍能恢复
    scrollPositions.set(to, scrollPositions.get(from) ?? previousScroll);
    previousEntry = to;
    return;
  }

  scrollPositions.set(from, previousScroll);
  restoreStartedAt = performance.now();

  if (type === "POP" && !firstSeen) {
    // 返回到离开过的条目：恢复位置。首次见到的条目（如手动输入的地址）回到顶部
    pendingRestore = scrollPositions.get(to) ?? 0;
  } else {
    pendingRestore = null;
  }
  window.scrollTo(0, pendingRestore ?? 0);

  focusPending = true;
  latestScrollY = window.scrollY;
  previousEntry = to;
}

/** 每个页面挂载后调用：延迟加载的页面此时才参与布局。 */
export function settlePage() {
  if (pendingRestore !== null) tryRestore();
  if (!focusPending) return;
  focusPending = false;
  // 路由变化后把键盘焦点交给主内容，避免焦点停留在旧页面或文档顶部
  document.getElementById("main-content")?.focus({ preventScroll: true });
}

function tryRestore() {
  const target = pendingRestore;
  if (target === null) return;
  if (window.scrollY !== target) window.scrollTo(0, target);
  if (window.scrollY === target || performance.now() - restoreStartedAt > RESTORE_TIMEOUT) {
    pendingRestore = null;
    return;
  }
  // README、字体等尚未加载完，页面高度不足时下一帧再试
  requestAnimationFrame(tryRestore);
}
