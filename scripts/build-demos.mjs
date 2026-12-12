import { readdir, readFile, cp, rm, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";

const root = process.cwd();
const projectsDir = path.join(root, "projects");
const demosDir = path.join(root, "apps", "showcase", "public", "demos");
const projectsPublicDir = path.join(root, "apps", "showcase", "public", "projects");

function run(command, args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      stdio: "inherit",
      shell: true,
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`命令退出码 ${code}: ${command} ${args.join(" ")}`));
    });
  });
}

async function assertFile(filePath, label) {
  let details;
  try {
    details = await stat(filePath);
  } catch {
    throw new Error(`缺少 ${label}: ${filePath}`);
  }
  if (!details.isFile()) throw new Error(`${label} 不是文件: ${filePath}`);
}

async function main() {
  await rm(demosDir, { recursive: true, force: true });
  await rm(projectsPublicDir, { recursive: true, force: true });
  await mkdir(demosDir, { recursive: true });

  const entries = await readdir(projectsDir, { withFileTypes: true });
  const projectDirs = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(projectsDir, entry.name));

  const buildable = [];
  for (const dir of projectDirs) {
    const name = path.basename(dir);
    let metadata;
    try {
      metadata = JSON.parse(await readFile(path.join(dir, "project.json"), "utf8"));
    } catch (error) {
      throw new Error(`读取 ${name}/project.json 失败：${error.message}`);
    }
    if (metadata.status !== "published") {
      console.log(`跳过 ${name}（${metadata.status}）。`);
      continue;
    }
    if (metadata.license === "UNLICENSED") {
      throw new Error(`UNLICENSED 项目 ${name} 不得发布。`);
    }

    let pkg;
    try {
      pkg = JSON.parse(await readFile(path.join(dir, "package.json"), "utf8"));
    } catch (error) {
      throw new Error(`读取 ${name}/package.json 失败：${error.message}`);
    }
    if (typeof pkg.scripts?.build !== "string" || !pkg.scripts.build.trim()) {
      throw new Error(`已发布项目 ${name} 缺少 build 脚本。`);
    }
    buildable.push({ dir, name, metadata });
  }

  if (buildable.length === 0) {
    console.log("没有已发布的可构建项目，已清空旧产物。");
    return;
  }

  for (const entry of buildable) {
    const { dir, name, metadata } = entry;
    if (typeof metadata.preview?.href === "string") {
      console.log(`跳过构建 ${name}（外部预览 ${metadata.preview.href}）。`);
      await publishSidecar(entry);
      continue;
    }

    console.log(`\n▶ 构建 ${name} ...`);
    await assertFile(path.join(dir, "package-lock.json"), `${name}/package-lock.json`);
    await rm(path.join(dir, "dist"), { recursive: true, force: true });
    await run("npm", ["ci"], dir);
    await run("npm", ["run", "build"], dir);

    const distDir = path.join(dir, "dist");
    const targetDir = path.join(demosDir, name);
    await assertFile(path.join(distDir, "index.html"), `${name}/dist/index.html`);
    await cp(distDir, targetDir, { recursive: true, force: true });
    await assertFile(path.join(targetDir, "index.html"), `${name} 发布入口 index.html`);
    console.log(`  ✓ 已复制到 apps/showcase/public/demos/${name}/`);
    await publishSidecar(entry);
  }

  console.log(`\nDemo 构建完成：${buildable.length} 个已发布项目。`);
}

async function publishSidecar({ dir, name, metadata }) {
  try {
    const publicTarget = path.join(projectsPublicDir, name);
    if (typeof metadata.thumbnail !== "string" || !metadata.thumbnail) {
      throw new Error("project.json 缺少 thumbnail");
    }
    const src = path.resolve(dir, metadata.thumbnail);
    const dest = path.resolve(publicTarget, metadata.thumbnail);
    if (!src.startsWith(dir + path.sep) || !dest.startsWith(publicTarget + path.sep)) {
      throw new Error("thumbnail 路径不得越出项目目录");
    }
    await assertFile(src, `${name} 封面`);
    await mkdir(path.dirname(dest), { recursive: true });
    await cp(src, dest, { force: true });
    await assertFile(dest, `${name} 发布封面`);

    const readmeSource = path.join(dir, "README.md");
    const readmeTarget = path.join(publicTarget, "README.md");
    await assertFile(readmeSource, `${name}/README.md`);
    await mkdir(publicTarget, { recursive: true });
    await cp(readmeSource, readmeTarget, { force: true });
    await assertFile(readmeTarget, `${name} 发布 README.md`);

    for (const optionalFile of ["LICENSE", "THIRD_PARTY_NOTICES.txt", "THIRD_PARTY_NOTICES.md", "LICENSE.md", "ASSET-LICENSES.md", "FONT-LICENSES.md"]) {
      const source = path.join(dir, optionalFile);
      const details = await stat(source).catch((error) => {
        if (error.code === "ENOENT") return null;
        throw error;
      });
      if (!details) continue;
      if (!details.isFile()) throw new Error(`${optionalFile} 不是文件`);
      const target = path.join(publicTarget, optionalFile);
      await cp(source, target, { force: true });
      await assertFile(target, `${name} 发布 ${optionalFile}`);
    }
  } catch (error) {
    throw new Error(`${name} 封面/README 发布失败：${error.message}`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
