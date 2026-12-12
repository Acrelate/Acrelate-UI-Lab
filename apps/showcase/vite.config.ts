import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { defineConfig, type Connect, type Plugin, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Hugo / static demos use pretty URLs (`/about/`, `/portfolio/foo/`).
 * Vite's SPA fallback would otherwise serve Showcase index.html for those
 * directories. Rewrite to the directory's index.html when it exists.
 */
function publicDirectoryIndex(): Plugin {
  function attach(middlewares: Connect.Server, root: string) {
    middlewares.use((req, _res, next) => {
      const raw = req.url;
      if (!raw || raw.startsWith("/@") || raw.startsWith("/node_modules")) {
        next();
        return;
      }

      const queryIndex = raw.indexOf("?");
      const pathname = queryIndex === -1 ? raw : raw.slice(0, queryIndex);
      const search = queryIndex === -1 ? "" : raw.slice(queryIndex);
      if (path.posix.extname(pathname)) {
        next();
        return;
      }

      const relative = decodeURIComponent(pathname).replace(/^\/+|\/+$/g, "");
      if (!relative) {
        next();
        return;
      }

      const indexFile = path.join(root, relative, "index.html");
      if (existsSync(indexFile) && statSync(indexFile).isFile()) {
        const withSlash = pathname.endsWith("/") ? pathname : `${pathname}/`;
        req.url = `${withSlash}index.html${search}`;
      }
      next();
    });
  }

  return {
    name: "public-directory-index",
    configureServer(server: ViteDevServer) {
      attach(server.middlewares, server.config.publicDir);
    },
    configurePreviewServer(server) {
      attach(server.middlewares, path.resolve(server.config.root, server.config.build.outDir));
    },
  };
}

export default defineConfig({
  plugins: [react(), publicDirectoryIndex()],
  // Sandboxed demos have opaque origins, so local module scripts need CORS too.
  server: { cors: true },
  preview: { cors: true },
  // Support GitHub Pages subpath via env override; default to relative for local dev.
  base: process.env.BASE_URL || "./",
});
