#!/usr/bin/env node
import { spawnSync } from "node:child_process";

const result = spawnSync(process.execPath, [
  "--import",
  "tsx",
  "--test",
  "tests/protocol-vectors.test.ts",
], {
  cwd: process.cwd(),
  stdio: "inherit",
});

if (result.error) {
  console.error(result.error.message);
}

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

console.log("Protocol vectors check passed.");
