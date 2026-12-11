import { mkdir, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

export const repositoryRoot = fileURLToPath(new URL("../", import.meta.url));

export const successfulBuild = `
import { mkdir, writeFile } from "node:fs/promises";
await mkdir("dist/assets", { recursive: true });
await writeFile("dist/index.html", '<!doctype html><script type="module" src="./assets/app.js"></script>');
await writeFile("dist/assets/app.js", 'console.log("ok");');
`;

export async function createProject(root, name, options = {}) {
  const dir = path.join(root, "projects", name);
  await mkdir(path.join(dir, "public"), { recursive: true });
  const metadata = {
    id: name,
    title: name,
    description: `Fixture for ${name}`,
    category: "hero-sections",
    tags: ["fixture"],
    technologies: ["HTML"],
    thumbnail: "public/thumbnail.png",
    featured: false,
    status: "published",
    responsive: true,
    theme: ["light"],
    license: "MIT-0",
    source: {
      repository: `https://github.com/Acrelate/Acrelate-UI-Lab/tree/main/projects/${name}`,
    },
    preview: {
      trust: "isolated",
    },
    ...options.metadata,
  };
  const packageJson = {
    name,
    private: true,
    version: "1.0.0",
    type: "module",
    scripts: { build: "node build.mjs" },
  };
  const lockfile = {
    name,
    version: "1.0.0",
    lockfileVersion: 3,
    requires: true,
    packages: {
      "": { name, version: "1.0.0" },
    },
  };

  await Promise.all([
    writeFile(path.join(dir, "project.json"), `${JSON.stringify(metadata, null, 2)}\n`),
    writeFile(path.join(dir, "package.json"), `${JSON.stringify(packageJson, null, 2)}\n`),
    writeFile(path.join(dir, "README.md"), `# ${name}\n`),
    writeFile(path.join(dir, "index.html"), "<!doctype html>\n"),
    writeFile(path.join(dir, "public", "thumbnail.png"), "fixture"),
    writeFile(path.join(dir, "build.mjs"), options.buildScript ?? successfulBuild),
  ]);
  if (options.lockfile !== false) {
    await writeFile(path.join(dir, "package-lock.json"), `${JSON.stringify(lockfile, null, 2)}\n`);
  }
  return dir;
}

export function runScript(script, cwd, env = {}) {
  return spawnSync(process.execPath, [path.join(repositoryRoot, "scripts", script)], {
    cwd,
    encoding: "utf8",
    env: { ...process.env, MSYS_NO_PATHCONV: "1", ...env },
    timeout: 30_000,
  });
}
