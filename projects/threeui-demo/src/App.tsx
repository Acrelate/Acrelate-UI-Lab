import { useEffect, useState } from "react";
import { CondensationBackground } from "./threeui/CondensationBackground";
import { DotMatrixBackground } from "./threeui/DotMatrixBackground";
import { RibbonFieldBackground } from "./threeui/RibbonFieldBackground";

interface Panel {
  id: string;
  name: string;
  note: string;
  Background: (props: { className?: string }) => JSX.Element;
}

const panels: Panel[] = [
  {
    id: "dot-matrix",
    name: "Dot Matrix",
    note: "指针感应的点阵脉冲网格",
    Background: (props) => <DotMatrixBackground {...props} />,
  },
  {
    id: "ribbon-field",
    name: "Ribbon Field",
    note: "流动的 WebGL 丝带场",
    Background: (props) => <RibbonFieldBackground {...props} />,
  },
  {
    id: "condensation",
    name: "Condensation",
    note: "冷凝结露的透明背景层",
    Background: (props) => <CondensationBackground {...props} opacity={1} />,
  },
];

export function App() {
  const [active, setActive] = useState(panels[0]!.id);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const panel = panels.find((p) => p.id === active) ?? panels[0]!;

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <h1>ThreeUI Selected</h1>
          <p className="tagline">
            来自 ThreeUI Community（MIT）的三个 shader 背景组件精选演示
          </p>
        </div>
        <nav className="tabs" aria-label="组件切换">
          {panels.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`tab${p.id === active ? " is-active" : ""}`}
              onClick={() => setActive(p.id)}
            >
              {p.name}
            </button>
          ))}
        </nav>
      </header>

      <main className="stage">
        <div className="panel" aria-live="polite">
          <panel.Background className="panel-bg" />
          <div className="panel-overlay">
            <h2>{panel.name}</h2>
            <p>{panel.note}</p>
            {reduced ? <p className="notice">系统已开启减少动态效果，动画仍由组件自身驱动。</p> : null}
          </div>
        </div>
      </main>

      <footer className="foot">
        <span>
          组件源码改编自{" "}
          <a
            href="https://github.com/MengTo/threeui/tree/68802d5428071ada5c20db8094b1649e6bb770ed"
            target="_blank"
            rel="noreferrer noopener"
          >
            MengTo/threeui
          </a>{" "}
          · MIT
        </span>
        <span>pointer 交互 · 悬浮于各画布上观察响应</span>
      </footer>
    </div>
  );
}
