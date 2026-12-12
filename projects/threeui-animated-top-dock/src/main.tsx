import { useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatedTopDock, ANIMATED_TOP_DOCK_VARIANTS, type AnimatedTopDockVariant } from "./animated-top-dock/AnimatedTopDock";
import "./layout.css";
import "./work.css";

function Demo() {
  const [variant, setVariant] = useState<AnimatedTopDockVariant>("sable");

  return (
    <>
      <AnimatedTopDock key={variant} variant={variant} />
      <div className="controls" role="group" aria-label="导航样式">
        {ANIMATED_TOP_DOCK_VARIANTS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={variant === name}
            onClick={() => setVariant(name)}
          >
            {name}
          </button>
        ))}
      </div>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Demo />);
