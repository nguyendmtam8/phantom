#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const scanRoots = ["static", path.join("mini-app", "dist")];

const forbiddenExtensions = new Set([
  ".zip",
  ".tar",
  ".gz",
  ".tgz",
  ".sql",
  ".bak",
  ".dump",
]);

const forbiddenBasenames = [
  /^\.env(?:\..*)?$/i,
  /^dot-env(?:\..*)?$/i,
  /^turnserver\.conf$/i,
];

const forbiddenPathSegments = [
  /^backups?$/i,
  /^backup-.*/i,
];

const secretMarkers = [
  "BOT_TOKEN=",
  "DATABASE_URL=",
  "REDIS_URL=",
  "TURN_SHARED_SECRET=",
  "static-auth-secret=",
  "POSTGRES_PASSWORD=",
];

const textLikeExtensions = new Set([
  ".css",
  ".html",
  ".js",
  ".json",
  ".map",
  ".svg",
  ".txt",
  ".xml",
]);

const findings = [];

function relative(filePath) {
  return path.relative(root, filePath).replaceAll(path.sep, "/");
}

function shouldScanContents(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!textLikeExtensions.has(ext)) return false;
  const stat = fs.statSync(filePath);
  return stat.size <= 5 * 1024 * 1024;
}

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    const rel = relative(fullPath);

    if (entry.isDirectory()) {
      if (forbiddenPathSegments.some((pattern) => pattern.test(entry.name))) {
        findings.push(`${rel}: forbidden backup directory in deploy artifact`);
      }
      walk(fullPath);
      continue;
    }

    if (!entry.isFile()) continue;

    const ext = path.extname(entry.name).toLowerCase();
    if (forbiddenExtensions.has(ext)) {
      findings.push(`${rel}: forbidden file extension`);
    }

    if (forbiddenBasenames.some((pattern) => pattern.test(entry.name))) {
      findings.push(`${rel}: forbidden secret/config filename`);
    }

    if (shouldScanContents(fullPath)) {
      const content = fs.readFileSync(fullPath, "utf8");
      for (const marker of secretMarkers) {
        if (content.includes(marker)) {
          findings.push(`${rel}: contains secret marker ${marker}`);
        }
      }
    }
  }
}

for (const scanRoot of scanRoots) {
  walk(path.join(root, scanRoot));
}

if (findings.length > 0) {
  console.error("Unsafe deploy artifacts detected:");
  for (const finding of findings) {
    console.error(`- ${finding}`);
  }
  process.exit(1);
}

console.log("Deploy artifact check passed.");
