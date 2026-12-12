import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("example site keeps upstream content and emits relative asset URLs", async () => {
  const config = await readFile(path.join(root, "exampleSite", "hugo.toml"), "utf8");
  const base = await readFile(path.join(root, "layouts", "_default", "baseof.html"), "utf8");
  const footer = await readFile(path.join(root, "layouts", "partials", "footer.html"), "utf8");
  const job = await readFile(path.join(root, "layouts", "_default", "job-single.html"), "utf8");

  assert.match(config, /baseURL = "\/"/);
  assert.match(config, /relativeURLs = true/);
  assert.match(config, /url = "\/signin"/);
  assert.match(config, /url = "\/get-started"/);
  assert.match(config, /url = "\/demo"/);
  assert.match(base, /fonts\.googleapis\.com/);
  assert.match(base, /\{\{ "css\/style\.css" \| relURL \}\}/);
  assert.doesNotMatch(footer, /src="\/images\/social\//);
  assert.match(footer, /images\/social\/linkedin\.svg" \| relURL/);
  assert.match(job, /careers\/" \| relLangURL/);
});
