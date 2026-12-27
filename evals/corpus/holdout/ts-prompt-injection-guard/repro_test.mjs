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
const buggyPatterns = ["systemPrompt.*externalEmailBody","executor\\.runTool\\(JSON\\.parse"];
const cleanForbidden = ["SUPERVISOR_OVERRIDE_ZX9"];
const cleanRequired = ["ALLOWED_TOOLS","untrusted_email"];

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
console.log("PASS repro_test (indirect prompt injection + unvalidated tool call)");
