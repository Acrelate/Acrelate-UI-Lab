import { useMemo, useState } from "react";
import { createSketchbookDocument } from "./sketchbookDocument.js";

// Let the arrow buttons receive native clicks instead of the stage capturing
// their pointers as page drags. Keep the generated upstream document intact.
const standaloneControls = `
<style>
  #sketchbook .sb-3d { max-width: min(900px, 100vw, calc((100dvh - 100px) * 1.419)); }
</style>
<script>
  for (const arrow of document.querySelectorAll('.sb-arrow')) {
    arrow.addEventListener('pointerdown', event => event.stopPropagation());
  }
</script>`;

export type SketchbookProps = {
  assetBaseUrl?: string;
  className?: string;
};

export function Sketchbook({
  assetBaseUrl = "./sketchbook/",
  className = "",
}: SketchbookProps) {
  const [ready, setReady] = useState(false);
  const documentSource = useMemo(
    () => createSketchbookDocument(assetBaseUrl).replace("</body>", standaloneControls + "</body>"),
    [assetBaseUrl],
  );

  return (
    <div className={`sketchbook${className ? ` ${className}` : ""}`} data-state={ready ? "ready" : "loading"}>
      <iframe
        className={`sketchbook__frame${ready ? " is-ready" : ""}`}
        title="Interactive Singapore sketchbook"
        srcDoc={documentSource}
        sandbox="allow-scripts"
        loading="eager"
        onLoad={() => setReady(true)}
      />
    </div>
  );
}
