import { readdir, readFile, cp, rm, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";

const root = process.cwd();
const projectsDir = path.join(root, "projects");
const demosDir = path.join(root, "apps", "showcase", "public", "demos");

function run(command, args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      stdio: "inherit",
      shell: true,
    });
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`命令退出码 ${code}: ${command} ${args.join(" ")}`));
    });
  });
}

async function main() {
  const entries = await readdir(projectsDir, { withFileTypes: true });
  const projectDirs = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(projectsDir, entry.name));

  const buildable = [];
  for (const dir of projectDirs) {
    const pkgPath = path.join(dir, "package.json");
    try {
      await stat(pkgPath);
      const pkg = JSON.parse(await readFile(pkgPath, "utf8"));
      if (pkg.scripts?.build) buildable.push({ dir, name: path.basename(dir) });
    } catch {
      // 无 package.json 或 build 脚本则跳过
    }
  }

  if (buildable.length === 0) {
    console.log("没有发现可构建的项目。");
    return;
  }

  // 清空旧的 demos 产物和项目资源
  const projectsPublicDir = path.join(root, "apps", "showcase", "public", "projects");
  try {
    await rm(demosDir, { recursive: true, force: true });
    await rm(projectsPublicDir, { recursive: true, force: true });
  } catch {
    // ignore
  }
  await mkdir(demosDir, { recursive: true });

  for (const { dir, name } of buildable) {
    console.log(`\n▶ 构建 ${name} ...`);
    const hasLockfile = await stat(path.join(dir, "package-lock.json"))
      .then(() => true)
      .catch(() => false);
    // Use npm ci when a lockfile exists to guarantee reproducible, isolated installs.
    // Otherwise fall back to npm install and clean node_modules first.
    if (hasLockfile) {
      await run("npm", ["ci"], dir);
    } else {
      try {
        await rm(path.join(dir, "node_modules"), { recursive: true, force: true });
      } catch {
        // ignore
      }
      await run("npm", ["install"], dir);
    }
    await run("npm", ["run", "build"], dir);

    const distDir = path.join(dir, "dist");
    const targetDir = path.join(demosDir, name);
    try {
      await stat(distDir);
    } catch {
      console.warn(`  ⚠ ${name} 构建后未生成 dist/，已跳过。`);
      continue;
    }

    await cp(distDir, targetDir, { recursive: true, force: true });
    console.log(`  ✓ 已复制到 apps/showcase/public/demos/${name}/`);

    // Copy thumbnail and README so gallery cards and preview links work under the base path.
    try {
      const metadata = JSON.parse(
        await readFile(path.join(dir, "project.json"), "utf8"),
      );
      const publicTarget = path.join(root, "apps", "showcase", "public", "projects", name);
      if (metadata.thumbnail) {
        const src = path.join(dir, metadata.thumbnail);
        const dest = path.join(publicTarget, metadata.thumbnail);
        await mkdir(path.dirname(dest), { recursive: true });
        await cp(src, dest, { force: true });
      }
      await mkdir(publicTarget, { recursive: true });
      await cp(path.join(dir, "README.md"), path.join(publicTarget, "README.md"), {
        force: true,
      });
    } catch {
      console.warn(`  ⚠ ${name} 封面/README 复制失败，已跳过。`);
    }
  }

  console.log("\nDemo 构建完成。");
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
