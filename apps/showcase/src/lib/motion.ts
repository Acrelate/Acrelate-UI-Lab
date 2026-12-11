import type { CSSProperties } from "react";

/** 入场动画的阶梯延迟，配合 .rise 使用。 */
export function staggerDelay(ms: number): CSSProperties {
  return { "--delay": `${ms}ms` } as CSSProperties;
}
