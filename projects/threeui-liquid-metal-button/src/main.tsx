import { useState } from "react";
import { createRoot } from "react-dom/client";
import { LiquidMetalButton } from "./liquid-metal-button/LiquidMetalButton";
import "./layout.css";
import "./work.css";

const choices = [
  ["pill", "Pill"],
  ["circle", "Circle"],
  ["play", "Play"],
] as const;

function Demo() {
  const [variant, setVariant] = useState<(typeof choices)[number][0]>(choices[0][0]);
  const [count, setCount] = useState(0);

  return (
    <>
      <LiquidMetalButton key={variant} variant={variant} onClick={() => setCount(n => n + 1)} />
      <div className="controls" role="group" aria-label="Liquid Metal Button 样式">
        {choices.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={variant === value}
            onClick={() => {
              if (variant !== value) setCount(0);
              setVariant(value);
            }}
          >
            {label}
          </button>
        ))}
        <output>激活 {count} 次</output>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Demo />);
