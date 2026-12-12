import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createProject, runScript } from "./pipeline-helpers.mjs";

test("project validation accepts valid metadata and rejects Schema-only violations", async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), "ui-lab-schema-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await createProject(root, "valid-project");

  const valid = runScript("validate-projects.mjs", root);
  assert.equal(valid.status, 0, valid.stderr);

  await createProject(root, "invalid-project", {
    metadata: { unexpected: "not allowed by additionalProperties: false" },
  });
  const invalid = runScript("validate-projects.mjs", root);
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /additional properties/i);
  assert.match(invalid.stderr, /unexpected/);

  await rm(path.join(root, "projects", "invalid-project"), { recursive: true, force: true });
  await createProject(root, "mutable-upstream", {
    metadata: {
      source: {
        repository: "https://github.com/Acrelate/Acrelate-UI-Lab/tree/main/projects/mutable-upstream",
        upstream: "https://github.com/acme/example/blob/main/component.tsx",
      },
    },
  });
  const mutable = runScript("validate-projects.mjs", root);
  assert.equal(mutable.status, 1);
  assert.match(mutable.stderr, /\/source\/upstream/);
});

test("demo builder publishes only published projects and removes stale artifacts", async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), "ui-lab-status-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await createProject(root, "published-project");
  const publishedDir = path.join(root, "projects", "published-project");
  await writeFile(path.join(publishedDir, "LICENSE"), "MIT-0 fixture\n");
  await writeFile(path.join(publishedDir, "README.md"), "# Published\n\n[LICENSE](./LICENSE)\n");
  await createProject(root, "draft-project", {
    metadata: { status: "draft", license: "UNLICENSED" },
  });
  await createProject(root, "archived-project", {
    metadata: { status: "archived" },
  });

  const staleDemo = path.join(root, "apps", "showcase", "public", "demos", "stale-project");
  await mkdir(staleDemo, { recursive: true });
  await writeFile(path.join(staleDemo, "index.html"), "stale");

  const result = runScript("build-demos.mjs", root);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const publicDir = path.join(root, "apps", "showcase", "public");
  assert.ok(existsSync(path.join(publicDir, "demos", "published-project", "index.html")));
  assert.ok(existsSync(path.join(publicDir, "projects", "published-project", "README.md")));
  assert.ok(existsSync(path.join(publicDir, "projects", "published-project", "public", "thumbnail.png")));
  assert.ok(existsSync(path.join(publicDir, "projects", "published-project", "LICENSE")));
  for (const name of ["draft-project", "archived-project", "stale-project"]) {
    assert.equal(existsSync(path.join(publicDir, "demos", name)), false, `${name} must not be published`);
  }

  const emptyRoot = await mkdtemp(path.join(tmpdir(), "ui-lab-empty-"));
  t.after(() => rm(emptyRoot, { recursive: true, force: true }));
  await createProject(emptyRoot, "draft-only", { metadata: { status: "draft" } });
  const emptyStale = path.join(emptyRoot, "apps", "showcase", "public", "demos", "stale-project");
  await mkdir(emptyStale, { recursive: true });
  await writeFile(path.join(emptyStale, "index.html"), "stale");
  const emptyResult = runScript("build-demos.mjs", emptyRoot);
  assert.equal(emptyResult.status, 0, emptyResult.stderr || emptyResult.stdout);
  assert.equal(existsSync(emptyStale), false, "stale output must be removed even with no published projects");
});

test("demo builder skips the local build when preview.href is set", async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), "ui-lab-external-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await createProject(root, "external-project", {
    metadata: {
      preview: {
        trust: "isolated",
        href: "https://example.com/demo/",
        embed: "link",
      },
    },
    buildScript: "process.exit(1);\n",
  });

  const result = runScript("build-demos.mjs", root);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const publicDir = path.join(root, "apps", "showcase", "public");
  assert.equal(existsSync(path.join(publicDir, "demos", "external-project")), false);
  assert.ok(existsSync(path.join(publicDir, "projects", "external-project", "README.md")));
  assert.match(result.stdout, /外部预览 https:\/\/example.com\/demo\//);
});

test("project validation requires an https href when embedding is link-only", async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), "ui-lab-link-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await createProject(root, "link-only", {
    metadata: { preview: { trust: "isolated", embed: "link" } },
  });
  const missing = runScript("validate-projects.mjs", root);
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /preview\.href/);

  await rm(path.join(root, "projects", "link-only"), { recursive: true, force: true });
  await createProject(root, "insecure-href", {
    metadata: { preview: { trust: "isolated", href: "http://example.com/demo" } },
  });
  const insecure = runScript("validate-projects.mjs", root);
  assert.equal(insecure.status, 1);
  assert.match(insecure.stderr, /href/);
});

test("demo builder rejects a no-op build even when a stale dist index exists", async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), "ui-lab-output-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const dir = await createProject(root, "broken-project", {
    buildScript: "await Promise.resolve();\n",
  });
  await mkdir(path.join(dir, "dist"), { recursive: true });
  await writeFile(path.join(dir, "dist", "index.html"), "stale");

  const result = runScript("build-demos.mjs", root);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /dist\/index\.html/);
});
