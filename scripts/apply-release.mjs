#!/usr/bin/env node
/**
 * Updates public release metadata after a private-repo build.
 *
 * Usage:
 *   node scripts/apply-release.mjs \
 *     --version 1.0.0 \
 *     --version-code 15 \
 *     --apk-url https://github.com/Naawaal/camdeck-site/releases/download/v1.0.0/camdeck-1.0.0.apk \
 *     --sha256 "<64 hex characters>" \
 *     --notes-file /tmp/notes.txt \
 *     [--force] \
 *     [--min-supported 1] \
 *     [--page-url https://camdeck.pages.dev/]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

function arg(name, fallback = undefined) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  return process.argv[i + 1] ?? fallback;
}

function flag(name) {
  return process.argv.includes(`--${name}`);
}

const version = arg("version");
const versionCode = Number(arg("version-code"));
const apkUrl = arg("apk-url");
const sha256 = arg("sha256");
if (!/^https:\/\//i.test(apkUrl ?? "") || !/^[a-f0-9]{64}$/i.test(sha256 ?? "")) {
  throw new Error("An HTTPS --apk-url and --sha256 digest are required");
}
const url = new URL(apkUrl);
if (!url.hostname || url.username || url.password) throw new Error("Invalid APK URL");
const notesFile = arg("notes-file");
const pageUrl = arg("page-url", "https://camdeck.pages.dev/");
const minSupportedVersionCode = Number(arg("min-supported", "1"));
const forceUpdate = flag("force");

if (!version || !Number.isFinite(versionCode) || !apkUrl) {
  console.error("Required: --version --version-code --apk-url");
  process.exit(1);
}

const changelogLines = notesFile
  ? fs
      .readFileSync(notesFile, "utf8")
      .split(/\r?\n/)
      .map((l) => l.replace(/^[-*]\s+/, "").trim())
      .filter(Boolean)
  : [`CamDeck ${version}`];

const publishedAt = new Date().toISOString();
const latest = {
  version,
  versionCode,
  minSupportedVersionCode,
  apkUrl,
  sha256,
  pageUrl,
  changelog: changelogLines.slice(0, 12),
  forceUpdate,
  publishedAt,
};

const changelogPath = path.join(root, "data", "changelog.json");
const history = JSON.parse(fs.readFileSync(changelogPath, "utf8"));
const releases = Array.isArray(history.releases) ? history.releases : [];
const nextRelease = {
  version,
  versionCode,
  date: publishedAt.slice(0, 10),
  notes: changelogLines,
};
const withoutDup = releases.filter((r) => r.version !== version);
history.releases = [nextRelease, ...withoutDup];

fs.writeFileSync(path.join(root, "version.json"), `${JSON.stringify(latest, null, 2)}\n`);
fs.writeFileSync(path.join(root, "data", "latest.json"), `${JSON.stringify(latest, null, 2)}\n`);
fs.writeFileSync(changelogPath, `${JSON.stringify(history, null, 2)}\n`);

console.log(`Updated public metadata for v${version}+${versionCode}`);
