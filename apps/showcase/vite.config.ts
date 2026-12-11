import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Sandboxed demos have opaque origins, so local module scripts need CORS too.
  server: { cors: true },
  preview: { cors: true },
  // Support GitHub Pages subpath via env override; default to relative for local dev.
  base: process.env.BASE_URL || "./",
});
