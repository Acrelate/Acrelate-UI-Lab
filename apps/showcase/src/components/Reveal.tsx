import type { ReactNode } from "react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

/** 滚动到视口内时淡入上浮；减少动态偏好下直接显示。 */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { ref, revealed } = useRevealOnScroll<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal${revealed ? " is-visible" : ""}${className ? ` ${className}` : ""}`}>
      {children}
    </div>
  );
}
