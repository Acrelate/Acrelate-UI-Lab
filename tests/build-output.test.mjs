import test from "node:test";
import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { runScript } from "./pipeline-helpers.mjs";

async function createOutput(root) {
  const dist = path.join(root, "apps", "showcase", "dist");
  const generated = path.join(root, "apps", "showcase", "src", "generated");
  const item = {
    id: "published-project",
    title: "Published project",
    status: "published",
    thumbnail: "public/thumbnail.png",
    projectPath: "/projects/published-project/",
    thumbnailPath: "/projects/published-project/public/thumbnail.png",
  };
  await mkdir(path.join(dist, "assets"), { recursive: true });
  await mkdir(path.join(dist, "demos", "published-project", "assets"), { recursive: true });
  await mkdir(path.join(dist, "projects", "published-project", "public"), { recursive: true });
  await mkdir(generated, { recursive: true });
  await Promise.all([
    writeFile(path.join(generated, "catalog.json"), `${JSON.stringify([item], null, 2)}\n`),
    writeFile(path.join(dist, "index.html"), '<script type="module" src="./assets/index.js"></script><link rel="stylesheet" href = "./assets/index.css">'),
    writeFile(path.join(dist, "assets", "index.js"), "console.log('showcase');"),
    writeFile(path.join(dist, "assets", "index.css"), '.hero { background-image: url("./cover.png"); }'),
    writeFile(path.join(dist, "assets", "cover.png"), "image"),
    writeFile(path.join(dist, "demos", "published-project", "index.html"), '<link rel=canonical href=./><script type="module" src="./assets/demo.js"></script>'),
    writeFile(path.join(dist, "demos", "published-project", "assets", "demo.js"), 'import "./extra.js";\nconsole.log(`import "example/style.css";`);'),
    writeFile(path.join(dist, "demos", "published-project", "assets", "extra.js"), "console.log('extra');"),
    writeFile(path.join(dist, "projects", "published-project", "README.md"), "# Published\n"),
    writeFile(path.join(dist, "projects", "published-project", "public", "thumbnail.png"), "image"),
  ]);
  return dist;
}

test("build output contains exactly the published catalog and its complete static asset graph", async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), "ui-lab-dist-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const dist = await createOutput(root);

  const valid = runScript("verify-build.mjs", root);
  assert.equal(valid.status, 0, valid.stderr || valid.stdout);

  const draftDir = path.join(dist, "demos", "draft-project");
  await mkdir(draftDir, { recursive: true });
  await writeFile(path.join(draftDir, "index.html"), "draft");
  const leaked = runScript("verify-build.mjs", root);
  assert.equal(leaked.status, 1);
  assert.match(leaked.stderr, /draft-project/);
  await rm(draftDir, { recursive: true, force: true });

  const showcaseIndex = path.join(dist, "index.html");
  const outsideFile = path.join(root, "apps", "package.json");
  await writeFile(outsideFile, "{}");
  await writeFile(showcaseIndex, '<script type="module" src="/Acrelate-UI-Lab/../../package.json"></script>');
  const escaped = runScript("verify-build.mjs", root, { BASE_URL: "/Acrelate-UI-Lab/" });
  assert.equal(escaped.status, 1);
  assert.match(escaped.stderr, /越出发布目录/);
  await rm(outsideFile);
  await writeFile(showcaseIndex, '<script type="module" src="./assets/index.js"></script><link rel="stylesheet" href = "./assets/index.css">');

  const demoIndex = path.join(dist, "demos", "published-project", "index.html");
  const demoScript = path.join(dist, "demos", "published-project", "assets", "demo.js");
  await writeFile(demoIndex, '<script type="module" src = assets/demo.js></script>');
  await rm(demoScript);
  const missingAsset = runScript("verify-build.mjs", root);
  assert.equal(missingAsset.status, 1);
  assert.match(missingAsset.stderr, /demo\.js/);

  await writeFile(demoIndex, '<script type="module" src="./assets/demo.js"></script>');
  await writeFile(demoScript, 'import "./extra.js";\nconsole.log("demo");');
  const extraScript = path.join(dist, "demos", "published-project", "assets", "extra.js");
  await rm(extraScript);
  const missingImport = runScript("verify-build.mjs", root);
  assert.equal(missingImport.status, 1);
  assert.match(missingImport.stderr, /extra\.js/);

  await writeFile(extraScript, "console.log('extra');");
  await writeFile(demoScript, 'import("./missing-chunk.js");');
  const missingChunk = runScript("verify-build.mjs", root);
  assert.equal(missingChunk.status, 1);
  assert.match(missingChunk.stderr, /missing-chunk\.js/);

  await writeFile(demoScript, 'import "./extra.js";');
  await rm(path.join(dist, "assets", "cover.png"));
  const missingCssAsset = runScript("verify-build.mjs", root);
  assert.equal(missingCssAsset.status, 1);
  assert.match(missingCssAsset.stderr, /cover\.png/);
});
