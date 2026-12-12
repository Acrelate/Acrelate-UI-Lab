import { spawn } from "node:child_process";
import { rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import hugo from "hugo-bin";
const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");

await rm(dist, { recursive: true, force: true });

const args = [
  "--source",
  path.join(root, "exampleSite"),
  "--themesDir",
  path.join(root, ".."),
  "--destination",
  dist,
  "--gc",
  "--minify",
];

await new Promise((resolve, reject) => {
  const child = spawn(hugo, args, {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, HUGO_ENVIRONMENT: "production" },
    shell: false,
  });
  child.on("error", reject);
  child.on("close", (code) => {
    if (code === 0) resolve();
    else reject(new Error(`hugo 退出码 ${code}`));
  });
});
