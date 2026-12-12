import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");
const skip = new Set([
  "dist",
  "node_modules",
  "public",
  "build.mjs",
  "package.json",
  "package-lock.json",
  "project.json",
  "README.md",
  "THIRD_PARTY_NOTICES.txt",
]);

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

for (const entry of await readdir(root, { withFileTypes: true })) {
  if (skip.has(entry.name) || entry.name.startsWith(".")) continue;
  await cp(path.join(root, entry.name), path.join(dist, entry.name), { recursive: true });
}
