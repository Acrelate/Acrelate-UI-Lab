import { lazy, Suspense, useState } from "react";
import { createRoot } from "react-dom/client";
import { ModernToggle } from "./skeuomorphic-toggle/ModernToggle";
import "./layout.css";

const GlassToggle = lazy(() =>
  import("./skeuomorphic-toggle/GlassToggle").then(({ GlassToggle }) => ({ default: GlassToggle })),
);
const ShaderToggle = lazy(() =>
  import("./skeuomorphic-toggle/ShaderToggle").then(({ ShaderToggle }) => ({ default: ShaderToggle })),
);
const toggles = { Modern: ModernToggle, Glass: GlassToggle, Shader: ShaderToggle };

const choices = [
  ["Modern", "Modern"],
  ["Glass", "Glass"],
  ["Shader", "Shader"],
] as const;

function Demo() {
  const [variant, setVariant] = useState<(typeof choices)[number][0]>(choices[0][0]);
  const [mode, setMode] = useState<"dark" | "light">("dark");
  const Toggle = toggles[variant];

  return (
    <>
      <Suspense fallback={<p role="status">正在加载开关…</p>}>
        <Toggle mode={mode} />
      </Suspense>
      <div className="controls" role="group" aria-label="Skeuomorphic Toggle 样式">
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
