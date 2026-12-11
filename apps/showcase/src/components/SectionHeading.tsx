import type { ReactNode } from "react";

interface SectionHeadingProps {
  /** 被分节 aria-labelledby 引用的元素 id。 */
  id: string;
  /** 版式编号，例如 "02"。 */
  index: string;
  title: string;
  /** 标题行右侧的操作或链接。 */
  children?: ReactNode;
}

/** 编辑式分节标题：细线 + 等宽小标 + 编号。 */
export function SectionHeading({ id, index, title, children }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2 id={id}>
        <span>{index} /</span> {title}
      </h2>
      {children}
    </div>
  );
}
