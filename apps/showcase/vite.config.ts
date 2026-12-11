import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Support GitHub Pages subpath via env override; default to relative for local dev.
  base: process.env.BASE_URL || "./",
});
