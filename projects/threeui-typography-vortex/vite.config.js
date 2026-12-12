import { readFileSync } from "node:fs";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [{
    name: "include-licenses",
    generateBundle() {
      for (const fileName of ["LICENSE", "THIRD_PARTY_NOTICES.md", "ASSET-LICENSES.md", "FONT-LICENSES.md"]) {
        this.emitFile({ type: "asset", fileName, source: readFileSync(fileName) });
      }
    },
  }],
});
