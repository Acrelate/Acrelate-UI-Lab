import { spawn } from "node:child_process";
import { rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import hugo from "hugo-bin";

const root = path.dirname(fileURLToPath(import.meta.url));
const site = path.join(root, "exampleSite");
const dist = path.join(root, "dist");
const tailwindCli = path.join(root, "node_modules", "tailwindcss", "lib", "cli.js");

await rm(dist, { recursive: true, force: true });

function run(command, args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, stdio: "inherit", shell: false });
    child.once("error", reject);
    child.once("close", (code, signal) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(`${path.basename(command)} 退出码 ${code ?? "none"}，信号 ${signal ?? "none"}。`));
    });
  });
}

await run(
  process.execPath,
  [tailwindCli, "-i", "assets/css/main.css", "-o", "static/css/style.css", "--minify"],
  site,
);

await run(
  hugo,
  ["--minify", "--destination", dist, "--cleanDestinationDir", "--gc"],
  site,
);
