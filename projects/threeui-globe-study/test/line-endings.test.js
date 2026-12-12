import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

// Exercise the real adapter with both checkout formats, regardless of host OS.
async function renderVariants(eol) {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    plugins: [{
      name: "fixture-line-endings",
      enforce: "pre",
      load(id) {
        if (!id.endsWith(".html?raw")) return;
        const raw = readFileSync(id.split("?")[0], "utf8").replace(/\r?\n/g, eol);
        return "export default " + JSON.stringify(raw);
      },
    }],
  });
  try {
    const { TextPathStudies } = await server.ssrLoadModule("/src/text-path-studies/TextPathStudies.tsx");
    const variants = ["globe-study", "outline-typeflow", "morphing-glyph-cloud", "cloth-study", "ripple-study", "ball-study"];
    return variants.flatMap(variant => ["dark", "light"].map(mode =>
      renderToStaticMarkup(createElement(TextPathStudies, { variant, mode })),
    ));
  } finally {
    await server.close();
  }
}

test("Text Path Studies generates identical iframe documents for LF and CRLF", async () => {
  const lf = await renderVariants("\n");
  const crlf = await renderVariants("\r\n");
  for (const [i, markup] of lf.entries()) {
    assert.ok(markup.includes('sandbox="allow-scripts"'));
    assert.ok(markup === crlf[i], "document " + i + " differs between checkouts");
  }
  assert.ok(lf.slice(-4).every(markup => markup.includes("var cell = size * 0.02860")));
});
