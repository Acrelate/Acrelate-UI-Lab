/** 简化版 folio-2025 Ticker：固定步进 + 帧回调队列 */
export class Ticker {
  elapsed = 0;
  delta = 1 / 60;
  private readonly maxDelta = 1 / 30;
  private readonly steps = new Map<number, Array<(dt: number) => void>>();
  private waits: Array<{ frames: number; fn: () => void }> = [];

  on(step: number, fn: (dt: number) => void) {
    const list = this.steps.get(step) ?? [];
    list.push(fn);
    this.steps.set(step, list);
  }

  wait(frames: number, fn: () => void) {
    this.waits.push({ frames, fn });
  }

  update(timeMs: number) {
    const sec = timeMs / 1000;
    this.delta = Math.min(sec - this.elapsed, this.maxDelta);
    if (this.delta < 0) this.delta = 0;
    this.elapsed = sec;

    for (let i = this.waits.length - 1; i >= 0; i--) {
      this.waits[i].frames--;
      if (this.waits[i].frames <= 0) {
        this.waits[i].fn();
        this.waits.splice(i, 1);
      }
    }

    const order = [...this.steps.keys()].sort((a, b) => a - b);
    for (const step of order) {
      for (const fn of this.steps.get(step)!) fn(this.delta);
    }
  }
}
