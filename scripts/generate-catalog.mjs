import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const projectsDir = path.join(root, "projects");
const outputDir = path.join(root, "apps/showcase/src/generated");
const projects = [];

for (const entry of await readdir(projectsDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const metadataPath = path.join(projectsDir, entry.name, "project.json");
  try {
    const metadata = JSON.parse(await readFile(metadataPath, "utf8"));
    if (metadata.status !== "published") continue;
    projects.push({
      ...metadata,
      projectPath: `/projects/${entry.name}/`,
      thumbnailPath: `/projects/${entry.name}/${metadata.thumbnail}`
    });
  } catch (error) {
    throw new Error(`读取 ${entry.name}/project.json 失败：${error.message}`);
  }
}

projects.sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title, "zh-CN"));
await mkdir(outputDir, { recursive: true });
await writeFile(path.join(outputDir, "catalog.json"), JSON.stringify(projects, null, 2) + "\n");
console.log(`已生成 Catalog：${projects.length} 个已发布项目。`);
