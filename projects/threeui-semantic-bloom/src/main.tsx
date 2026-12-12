import { useState } from "react";
import { createRoot } from "react-dom/client";
import { SemanticBloom } from "./semantic-bloom/SemanticBloom";
import "./layout.css";
import "./work.css";

function Demo() {
  const [text, setText] = useState("Codex");
  const [light, setLight] = useState(false);

  return (
    <>
      <SemanticBloom text={text} mode={light ? "light" : "dark"} />
      <div className="controls">
        <input
          aria-label="粒子文字"
          value={text}
          maxLength={72}
          placeholder="Codex"
          onChange={(event) => setText(event.target.value)}
        />
        <button type="button" onClick={() => setLight(!light)}>
          {light ? "深色" : "浅色"}
        </button>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Demo />);
