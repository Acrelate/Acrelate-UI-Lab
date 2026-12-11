type IdleTask = () => void;

/**
 * 浏览器空闲时执行一次低优先级任务（如预取分包），不与首屏渲染争抢主线程。
 * Safari 等没有 requestIdleCallback 的环境退化为延时执行；返回取消函数，
 * 取消的保证由本函数自己兜底：已经排进队列的回调也不会再执行任务。
 */
export function runWhenIdle(task: IdleTask, timeout = 2000): () => void {
  if (typeof window === "undefined") return () => {};
  let cancelled = false;
  const run = () => {
    if (!cancelled) task();
  };
  if (typeof window.requestIdleCallback !== "function") {
    const timer = window.setTimeout(run, timeout);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }
  const handle = window.requestIdleCallback(run, { timeout });
  return () => {
    cancelled = true;
    window.cancelIdleCallback(handle);
  };
}
