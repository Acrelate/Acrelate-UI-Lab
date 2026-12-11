import { afterEach, expect, test, vi } from "vitest";
import { runWhenIdle } from "./idle";

const idleKey = "requestIdleCallback";
const cancelKey = "cancelIdleCallback";
const originalIdle = Object.getOwnPropertyDescriptor(window, idleKey);
const originalCancel = Object.getOwnPropertyDescriptor(window, cancelKey);
const absent = { configurable: true, writable: true, value: undefined };

function stubIdleCallback() {
  const request = vi.fn<(callback: IdleRequestCallback, options?: IdleRequestOptions) => number>(
    () => 77,
  );
  const cancel = vi.fn<(handle: number) => void>();
  Object.defineProperty(window, idleKey, { ...absent, value: request });
  Object.defineProperty(window, cancelKey, { ...absent, value: cancel });
  return { request, cancel };
}

function removeIdleCallback() {
  Object.defineProperty(window, idleKey, absent);
  Object.defineProperty(window, cancelKey, absent);
}

function restore() {
  Object.defineProperty(window, idleKey, originalIdle ?? absent);
  Object.defineProperty(window, cancelKey, originalCancel ?? absent);
}

/** 模拟浏览器报告空闲。 */
function reportIdle(callback: IdleRequestCallback) {
  callback({ didTimeout: false, timeRemaining: () => 50 });
}

afterEach(() => {
  restore();
  vi.useRealTimers();
});

test("uses requestIdleCallback when the browser provides it", () => {
  const { request, cancel } = stubIdleCallback();
  const task = vi.fn();

  const cancelTask = runWhenIdle(task);

  expect(request).toHaveBeenCalledTimes(1);
  expect(request.mock.calls[0][1]).toEqual({ timeout: 2000 });
  expect(task).not.toHaveBeenCalled();

  reportIdle(request.mock.calls[0][0]);
  expect(task).toHaveBeenCalledTimes(1);

  cancelTask();
  expect(cancel).toHaveBeenCalledWith(77);
});

test("a cancelled idle task never runs, even if its callback was already queued", () => {
  const { request, cancel } = stubIdleCallback();
  const task = vi.fn();

  const cancelTask = runWhenIdle(task);
  cancelTask();

  reportIdle(request.mock.calls[0][0]);
  expect(task).not.toHaveBeenCalled();
  expect(cancel).toHaveBeenCalledWith(77);
});

test("falls back to a timer where requestIdleCallback is missing", () => {
  vi.useFakeTimers();
  removeIdleCallback();
  const task = vi.fn();

  runWhenIdle(task);

  vi.advanceTimersByTime(1999);
  expect(task).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  expect(task).toHaveBeenCalledTimes(1);
});

test("the timer fallback can be cancelled before it fires", () => {
  vi.useFakeTimers();
  removeIdleCallback();
  const task = vi.fn();

  const cancelTask = runWhenIdle(task);
  cancelTask();

  vi.advanceTimersByTime(5000);
  expect(task).not.toHaveBeenCalled();
});
