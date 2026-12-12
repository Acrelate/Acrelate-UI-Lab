import { useState } from "react";
import { createRoot } from "react-dom/client";
import { TextPathStudies } from "./text-path-studies/TextPathStudies";
import "./layout.css";
import "./work.css";

const choices = [
  ["globe-study", "Globe"],
  ["outline-typeflow", "Outline"],
  ["morphing-glyph-cloud", "Cloud"],
  ["cloth-study", "Cloth"],
  ["ripple-study", "Ripple"],
  ["ball-study", "Ball"],
] as const;

function Demo() {
  const [variant, setVariant] = useState<(typeof choices)[number][0]>(choices[0][0]);
  const [mode, setMode] = useState<"dark" | "light">("dark");

  return (
    <>
      <TextPathStudies variant={variant} mode={mode} />
      <div className="controls" role="group" aria-label="Text Path Studies 样式">
        {choices.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={variant === value}
            onClick={() => setVariant(value)}
          >
            {label}
          </button>
        ))}
        <button type="button" onClick={() => setMode(mode === "dark" ? "light" : "dark")}>
          {mode === "dark" ? "浅色" : "深色"}
        </button>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Demo />);
