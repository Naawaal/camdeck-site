import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

test("release metadata requires HTTPS and the exact signed artifact digest", (t) => {
  const root = mkdtempSync(join(tmpdir(), "camdeck-site-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "data"));
  mkdirSync(join(root, "scripts"));
  writeFileSync(join(root, "data/changelog.json"), "{}");
  const script = join(root, "scripts/apply-release.mjs");
  copyFileSync(new URL("./apply-release.mjs", import.meta.url), script);
  const run = (url, hash) => spawnSync(process.execPath, [
    script, "--version", "1.3.0", "--version-code", "18", "--apk-url", url, "--sha256", hash
  ]).status;
  const hash = "ab".repeat(32);
  assert.equal(run("http://example.org/update.apk", hash), 1);
  assert.equal(run("https://example.org/update.apk", "bad"), 1);
  assert.equal(run("https://example.org/update.apk", hash), 0);
  for (const name of ["version.json", "data/latest.json"]) {
    assert.equal(JSON.parse(readFileSync(join(root, name))).sha256, hash);
  }
});
