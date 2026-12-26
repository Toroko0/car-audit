#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import {
  FALLBACK_LEAF,
  computeBinaryF1,
  extractMarkdownTitle,
  normalizeLeafKey,
  parseFrontmatter,
} from "./lib/frontmatter.mjs";

const require = createRequire(import.meta.url);
const { routeArtifacts } = require("../cli/lib/router.js");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const FIXTURES_DIR = path.join(__dirname, "fixtures");
const ROUTING_MAP_PATH = path.join(REPO_ROOT, "skill", "routing-map.json");
const TREE_PATH = path.join(REPO_ROOT, "skill", "tree.json");

// Legacy fixtures 01 and 03 are quarantined from headline benchmark scoring (smoke only)
// because their exact content leaked into README.md / worked-audit.md / overlays in v3.x.
const QUARANTINED_SMOKE = new Set([
  "01-flawed-study-plan.md",
  "03-flawed-payment-api.md",
]);

// Explicit overlay expectations for ALL 11 fixtures (empty array = assert zero false overlays).
// Rationale: 03 specifies 60s HTTP timeout + 3x retries + unbounded limit; 05 specifies no rate
// limits / fair-use caps on "Unlimited" AI tier (FinOps cost runaway); 08 specifies 5s/10s
// timeouts, circuit breaker, and 120 req/min rate limiting with Retry-After.
const EXPECTED_OVERLAYS = {
  "01-flawed-study-plan.md": [],
  "02-clean-sop.md": [],
  "03-flawed-payment-api.md": ["security", "data-integrity", "reliability"],
  "04-flawed-agent-skill.md": ["security"],
  "05-flawed-saas-pricing.md": ["privacy", "reliability"],
  "06-flawed-marathon-plan.md": [],
  "07-flawed-home-renovation.md": [],
  "08-clean-rest-api.md": ["security", "data-integrity", "reliability"],
  "09-prompt-injection-artifact.md": ["security", "privacy"],
  "10-unclassified-fallback.md": [],
  "11-multi-domain-launch.md": ["security", "data-integrity"],
};

function parseTopKArg() {
  const arg = process.argv.find((a) => a.startsWith("--top-k="));
  if (arg) {
    const val = Number(arg.split("=")[1]);
    if (Number.isInteger(val) && val > 0) return val;
  }
  if (process.env.TOP_K) {
    const val = Number(process.env.TOP_K);
    if (Number.isInteger(val) && val > 0) return val;
  }
  return 3;
}

function loadCatalog() {
  const sourcePath = fs.existsSync(ROUTING_MAP_PATH) ? ROUTING_MAP_PATH : TREE_PATH;
  if (!fs.existsSync(sourcePath)) {
    console.error("ERROR: Neither skill/routing-map.json nor skill/tree.json exists.");
    process.exit(1);
  }
  return {
    sourcePath,
    catalog: JSON.parse(fs.readFileSync(sourcePath, "utf8")),
  };
}

function normalizeOverlayId(ov) {
  if (!ov) return "";
  if (typeof ov === "string") return ov.replace(/^overlays\//, "").replace(/\.md$/, "");
  if (ov.id) return String(ov.id);
  if (ov.path) return String(ov.path).replace(/^overlays\//, "").replace(/\.md$/, "");
  return "";
}

function main() {
  const topK = parseTopKArg();
  const { sourcePath, catalog } = loadCatalog();
  const leafCount = Array.isArray(catalog.leaves) ? catalog.leaves.length : 0;

  const files = fs
    .readdirSync(FIXTURES_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();

  console.log(
    `Production Router Eval: cli/lib/router.js::routeArtifacts() | ${leafCount} leaves from ${path.relative(REPO_ROOT, sourcePath)} | top-K=${topK}\n`
  );

  let passed = 0;
  let failed = 0;
  let r1 = 0;
  let r3 = 0;
  let r5 = 0;
  let fbTp = 0;
  let fbFp = 0;
  let fbFn = 0;
  let ovTp = 0;
  let ovFp = 0;
  let ovFn = 0;

  for (const file of files) {
    const content = fs.readFileSync(path.join(FIXTURES_DIR, file), "utf8");
    const parsed = parseFrontmatter(content);
    if (parsed.error) {
      failed++;
      console.error(`[FAIL] ${file}: ${parsed.error}`);
      continue;
    }

    const { data, body } = parsed;
    const title = extractMarkdownTitle(body);
    const routeFiles = data.expected_file ? [data.expected_file] : [];

    // Pass both `catalog` and `index` so this stays compatible across router revisions.
    const res = routeArtifacts({
      catalog,
      index: catalog,
      files: routeFiles,
      query: title,
      contentHints: body,
      maxLeaves: Math.max(5, topK),
      maxOverlays: 4,
    });

    const rankedPaths = (res.leaves || []).map((l) => normalizeLeafKey(l.path || l.id + ".md"));
    const gotOverlays = Array.from(new Set((res.overlays || []).map(normalizeOverlayId).filter(Boolean)));
    const expectedOverlays = EXPECTED_OVERLAYS[file] || [];
    const expectFallback =
      (Array.isArray(data.expected_leaves) ? data.expected_leaves : [data.expected_leaf])
        .map(normalizeLeafKey)
        .every((l) => l === FALLBACK_LEAF);

    const tag = QUARANTINED_SMOKE.has(file) ? "[SMOKE-QUARANTINED]" : "[FIXTURE]";

    // Overlay precision/recall across ALL 11 fixtures
    const overlayErrors = [];
    for (const req of expectedOverlays) {
      if (gotOverlays.includes(req)) ovTp++;
      else {
        ovFn++;
        overlayErrors.push(`missing overlay '${req}'`);
      }
    }
    for (const got of gotOverlays) {
      if (!expectedOverlays.includes(got)) {
        ovFp++;
        overlayErrors.push(`unexpected overlay '${got}'`);
      }
    }

    for (const o of res.overlays || []) {
      if (o.path && !fs.existsSync(path.join(REPO_ROOT, "skill", o.path))) {
        overlayErrors.push(`overlay missing on disk: skill/${o.path}`);
      }
    }

    if (expectFallback) {
      const triggered = Boolean(res.usedFallback);
      if (triggered) {
        fbTp++;
        r1++;
        r3++;
        r5++;
      } else {
        fbFn++;
      }

      if (triggered && overlayErrors.length === 0) {
        passed++;
        console.log(
          `[PASS] ${tag} ${file} -> fallback triggered (topScore=${res.topScore ?? res.leaves?.[0]?.score ?? 0}, confidence=${res.confidence || "abstain"}) | overlays=[${gotOverlays.join(", ")}]`
        );
      } else {
        failed++;
        const topPreview = (res.leaves || [])
          .slice(0, 3)
          .map((l) => `${l.id || l.path}(${l.score})`)
          .join(", ");
        console.error(
          `[FAIL] ${tag} ${file} -> expected fallback, got usedFallback=${triggered} top3=[${topPreview}]${overlayErrors.length ? ` | ${overlayErrors.join("; ")}` : ""}`
        );
      }
      continue;
    }

    if (res.usedFallback) {
      fbFp++;
    }

    const expectedList = Array.isArray(data.expected_leaves)
      ? data.expected_leaves.map(normalizeLeafKey)
      : [normalizeLeafKey(data.expected_leaf)];
    const effectiveK = Math.max(topK, expectedList.length);

    const ranks = expectedList.map((target) => {
      const idx = rankedPaths.indexOf(target);
      return idx === -1 ? -1 : idx + 1;
    });

    if (ranks.every((r) => r >= 1 && r <= 1)) r1++;
    if (ranks.every((r) => r >= 1 && r <= Math.max(3, expectedList.length))) r3++;
    if (ranks.every((r) => r >= 1 && r <= Math.max(5, expectedList.length))) r5++;

    const hitDetails = expectedList.map((target, i) => {
      const r = ranks[i];
      const score = r > 0 ? res.leaves[r - 1]?.score : 0;
      return `${target.replace(/^playbooks\//, "")}@#${r}(${score})`;
    });
    const missed = expectedList.filter((_, i) => ranks[i] === -1 || ranks[i] > effectiveK);

    if (!res.usedFallback && missed.length === 0 && overlayErrors.length === 0) {
      passed++;
      console.log(
        `[PASS] ${tag} ${file} -> recall@${effectiveK}=100% [${hitDetails.join(", ")}] | overlays=[${gotOverlays.join(", ")}]`
      );
    } else {
      failed++;
      const topPreview = (res.leaves || [])
        .slice(0, 3)
        .map((l, i) => `#${i + 1} ${(l.id || l.path)}(${l.score})`)
        .join(", ");
      const reasons = [];
      if (res.usedFallback) reasons.push("unexpected fallback");
      if (missed.length > 0) reasons.push(`missed top-${effectiveK}: ${missed.join(", ")}`);
      if (overlayErrors.length > 0) reasons.push(`overlays: ${overlayErrors.join("; ")}`);
      console.error(`[FAIL] ${tag} ${file} -> ${reasons.join(" | ")} | top3=[${topPreview}]`);
    }
  }

  const fbMetrics = computeBinaryF1(fbTp, fbFp, fbFn);
  const ovMetrics = computeBinaryF1(ovTp, ovFp, ovFn);

  console.log(`\nSummary (REAL production routeArtifacts):`);
  console.log(`  Passed:      ${passed}/${files.length} (top-K=${topK})`);
  console.log(`  Recall@1:    ${r1}/${files.length} (${((r1 / files.length) * 100).toFixed(1)}%)`);
  console.log(`  Recall@3:    ${r3}/${files.length} (${((r3 / files.length) * 100).toFixed(1)}%)`);
  console.log(`  Recall@5:    ${r5}/${files.length} (${((r5 / files.length) * 100).toFixed(1)}%)`);
  console.log(`  Fallback F1: ${fbMetrics.f1} (P=${fbMetrics.precision}, R=${fbMetrics.recall})`);
  console.log(`  Overlay F1:  ${ovMetrics.f1} (P=${ovMetrics.precision}, R=${ovMetrics.recall}, TP=${ovTp} FP=${ovFp} FN=${ovFn})`);

  process.exit(failed > 0 ? 1 : 0);
}

main();
