import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const projectsDir = path.join(root, "projects");
const allowedCategories = new Set([
  "ui-components", "saas-dashboard", "hero-sections", "landing-pages",
  "web-applications", "interactions", "creative-web"
]);
const allowedStatuses = new Set(["draft", "published", "archived"]);
const ids = new Set();
let failed = false;

try {
  const entries = await readdir(projectsDir, { withFileTypes: true });
  const directories = entries.filter((entry) => entry.isDirectory());

  for (const entry of directories) {
    const dir = path.join(projectsDir, entry.name);
    const metadataPath = path.join(dir, "project.json");
    try {
      const metadata = JSON.parse(await readFile(metadataPath, "utf8"));
      const errors = [];
      if (metadata.id !== entry.name) errors.push("id 必须与项目目录名一致");
      if (!metadata.id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(metadata.id)) errors.push("id 格式无效");
      if (ids.has(metadata.id)) errors.push("id 重复");
      ids.add(metadata.id);
      if (!metadata.title?.trim()) errors.push("缺少 title");
      if (!metadata.description?.trim()) errors.push("缺少 description");
      if (!allowedCategories.has(metadata.category)) errors.push("category 不在允许列表中");
      if (!allowedStatuses.has(metadata.status)) errors.push("status 不合法");
      if (!Array.isArray(metadata.tags) || !Array.isArray(metadata.technologies)) errors.push("tags 和 technologies 必须为数组");
      if (typeof metadata.featured !== "boolean" || typeof metadata.responsive !== "boolean") errors.push("featured / responsive 必须为布尔值");
      if (!metadata.license) errors.push("缺少 license");
      if (!metadata.thumbnail) errors.push("缺少 thumbnail");
      else {
        const thumbnailPath = path.resolve(dir, metadata.thumbnail);
        if (!thumbnailPath.startsWith(dir + path.sep)) errors.push("thumbnail 路径不得越出项目目录");
        else {
          try { await stat(thumbnailPath); } catch { errors.push("thumbnail 文件不存在"); }
        }
      }
      for (const required of ["README.md"]) {
        try { await stat(path.join(dir, required)); } catch { errors.push(`缺少 ${required}`); }
      }
      if (errors.length) {
        failed = true;
        console.error(`✗ ${entry.name}: ${errors.join("；")}`);
      } else {
        console.log(`✓ ${entry.name}`);
      }
    } catch (error) {
      failed = true;
      console.error(`✗ ${entry.name}: 无法读取 project.json（${error.message}）`);
    }
  }

  if (directories.length === 0) console.log("没有发现项目目录。");
  if (failed) process.exitCode = 1;
  else console.log(`校验通过：${directories.length} 个项目。`);
} catch (error) {
  console.error(`无法读取 projects/：${error.message}`);
  process.exitCode = 1;
}
