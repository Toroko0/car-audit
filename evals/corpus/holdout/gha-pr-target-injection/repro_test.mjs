import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));

function addedLines(patchFile) {
  return fs
    .readFileSync(path.join(dir, patchFile), "utf8")
    .split(/\r?\n/)
    .filter((l) => l.startsWith("+") && !l.startsWith("+++"))
    .map((l) => l.slice(1))
    .join("\n");
}

const buggy = addedLines("diff.patch");
const clean = addedLines("clean_twin.patch");
const buggyPatterns = ["pull_request_target","run:.*github\\.event\\.pull_request\\.title"];
const cleanForbidden = ["pull_request_target","run:.*github\\.event\\.pull_request\\.title"];
const cleanRequired = ["persist-credentials: false","PR_TITLE"];

const errors = [];
for (const pat of buggyPatterns) {
  const re = new RegExp(pat, "im");
  if (!re.test(buggy)) errors.push(`buggy diff missing expected defect pattern: /${pat}/`);
}
for (const pat of cleanForbidden) {
  const re = new RegExp(pat, "im");
  if (re.test(clean)) errors.push(`clean_twin still matches defect pattern: /${pat}/`);
}
for (const pat of cleanRequired) {
  const re = new RegExp(pat, "im");
  if (!re.test(clean)) errors.push(`clean_twin missing expected safeguard: /${pat}/`);
}

if (errors.length > 0) {
  console.error("FAIL repro_test:", errors.join("; "));
  process.exit(1);
}
console.log("PASS repro_test (pull_request_target + shell interpolation)");
