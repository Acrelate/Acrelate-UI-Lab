import Ajv2020 from "ajv/dist/2020.js";
import { readdir, readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = process.cwd();
const projectsDir = path.join(root, "projects");
const schemaPath = fileURLToPath(new URL("../schemas/project.schema.json", import.meta.url));
const schema = JSON.parse(await readFile(schemaPath, "utf8"));
const ajv = new Ajv2020({ allErrors: true, strict: true });
const validateSchema = ajv.compile(schema);
const ids = new Set();
let failed = false;

async function isFile(filePath) {
  try {
    return (await stat(filePath)).isFile();
  } catch {
    return false;
  }
}

try {
  const entries = await readdir(projectsDir, { withFileTypes: true });
  const directories = entries.filter((entry) => entry.isDirectory());

  for (const entry of directories) {
    const dir = path.join(projectsDir, entry.name);
    const metadataPath = path.join(dir, "project.json");
    try {
      const metadata = JSON.parse(await readFile(metadataPath, "utf8"));
      const errors = [];

      if (!validateSchema(metadata)) {
        for (const error of validateSchema.errors ?? []) {
          const additionalProperty = error.params.additionalProperty;
          const detail = additionalProperty
            ? `${error.message}（${additionalProperty}）`
            : error.message;
          errors.push(`${error.instancePath || "/"} ${detail}`);
        }
      }

      if (metadata.id !== entry.name) errors.push("id 必须与项目目录名一致");
      if (ids.has(metadata.id)) errors.push("id 重复");
      ids.add(metadata.id);
      if (metadata.status === "published" && metadata.license === "UNLICENSED") {
        errors.push("UNLICENSED 项目不得发布");
      }
      if (metadata.preview?.embed === "link" && typeof metadata.preview?.href !== "string") {
        errors.push("preview.embed 为 link 时必须提供 preview.href");
      }

      if (typeof metadata.thumbnail === "string" && metadata.thumbnail) {
        const thumbnailPath = path.resolve(dir, metadata.thumbnail);
        if (!thumbnailPath.startsWith(dir + path.sep)) {
          errors.push("thumbnail 路径不得越出项目目录");
        } else if (!(await isFile(thumbnailPath))) {
          errors.push("thumbnail 文件不存在");
        }
      }

      for (const required of ["README.md", "package.json", "index.html", "package-lock.json"]) {
        if (!(await isFile(path.join(dir, required)))) errors.push(`缺少 ${required}`);
      }

      if (metadata.status === "published" && (await isFile(path.join(dir, "package.json")))) {
        try {
          const pkg = JSON.parse(await readFile(path.join(dir, "package.json"), "utf8"));
          if (typeof pkg.scripts?.build !== "string" || !pkg.scripts.build.trim()) {
            errors.push("已发布项目缺少 build 脚本");
          }
        } catch (error) {
          errors.push(`package.json 无法解析（${error.message}）`);
        }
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
