#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { computeBinaryF1, normalizeLeafKey } from "./lib/frontmatter.mjs";

const require = createRequire(import.meta.url);
const { routeArtifacts } = require("../cli/lib/router.js");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const BENCHMARK_PATH = path.join(__dirname, "routing-benchmark.json");
const ROUTING_MAP_PATH = path.join(REPO_ROOT, "skill", "routing-map.json");

const GATES = {
  recallAt1: 0.9,
  recallAt3: 0.97,
  fallbackF1: 0.9,
  overlayF1: 0.85,
  substringTrapFpRate: 0.05,
};

function normalizeOverlayId(ov) {
  if (!ov) return "";
  if (typeof ov === "string") return ov.replace(/^overlays\//, "").replace(/\.md$/, "");
  if (ov.id) return String(ov.id);
  if (ov.path) return String(ov.path).replace(/^overlays\//, "").replace(/\.md$/, "");
  return "";
}

function main() {
  const asJson = process.argv.includes("--json");
  const strict = process.argv.includes("--strict");
  const showAllMisses = process.argv.includes("--verbose");

  if (!fs.existsSync(ROUTING_MAP_PATH)) {
    console.error("ERROR: Missing skill/routing-map.json");
    process.exit(1);
  }
  const catalog = JSON.parse(fs.readFileSync(ROUTING_MAP_PATH, "utf8"));
  const bench = JSON.parse(fs.readFileSync(BENCHMARK_PATH, "utf8"));
  const cases = bench.cases || [];

  let nonFallbackTotal = 0;
  let r1 = 0;
  let r3 = 0;
  let r5 = 0;
  let mrrSum = 0;
  let fbTp = 0;
  let fbFp = 0;
  let fbFn = 0;
  let ovTp = 0;
  let ovFp = 0;
  let ovFn = 0;
  let trapTotal = 0;
  let trapFp = 0;
  let diffNegTotal = 0;
  let diffNegPass = 0;

  const byCategory = {};
  const misses = [];

  for (const c of cases) {
    const res = routeArtifacts({
      catalog,
      index: catalog,
      files: c.files || [],
      query: c.query || "",
      contentHints: c.contentHints || "",
      diff: c.diff || "",
      maxLeaves: 5,
      maxOverlays: 4,
    });

    const rankedIds = (res.leaves || []).map((l) =>
      normalizeLeafKey(l.path || `${l.id}.md`).replace(/^playbooks\//, "").replace(/\.md$/, "")
    );
    const gotOverlays = Array.from(new Set((res.overlays || []).map(normalizeOverlayId).filter(Boolean)));
    const expectedOverlays = c.expected_overlays || [];

    byCategory[c.category] = byCategory[c.category] || { total: 0, r1: 0, r3: 0, ovExact: 0 };
    byCategory[c.category].total++;

    // Overlay precision / recall across ALL cases
    let ovOk = true;
    for (const req of expectedOverlays) {
      if (gotOverlays.includes(req)) ovTp++;
      else {
        ovFn++;
        ovOk = false;
      }
    }
    for (const got of gotOverlays) {
      if (!expectedOverlays.includes(got)) {
        ovFp++;
        ovOk = false;
      }
    }
    if (ovOk) byCategory[c.category].ovExact++;

    if (c.category === "substring-trap") {
      trapTotal++;
      if (gotOverlays.length > 0) trapFp++;
    }
    if (c.category === "diff-negation") {
      diffNegTotal++;
      if (ovOk) diffNegPass++;
    }

    if (c.expect_fallback) {
      if (res.usedFallback) {
        fbTp++;
        byCategory[c.category].r1++;
        byCategory[c.category].r3++;
      } else {
        fbFn++;
        misses.push({
          id: c.id,
          category: c.category,
          reason: `expected fallback, got usedFallback=false top3=${rankedIds.slice(0, 3).map((id, i) => `${id}(${res.leaves[i]?.score})`).join(", ")}`,
        });
      }
      continue;
    }

    nonFallbackTotal++;
    if (res.usedFallback) {
      fbFp++;
      misses.push({
        id: c.id,
        category: c.category,
        reason: `unexpected fallback (expected any of ${c.expected_leaves.join(", ")})`,
      });
      continue;
    }

    // For leaf accuracy, a case counts as hitting if ANY acceptable expected leaf matches top-K.
    const expectedSet = new Set(
      (c.expected_leaves || []).map((l) => l.replace(/^playbooks\//, "").replace(/\.md$/, ""))
    );
    let bestRank = Infinity;
    for (let i = 0; i < rankedIds.length; i++) {
      if (expectedSet.has(rankedIds[i])) {
        bestRank = i + 1;
        break;
      }
    }

    const hit1 = bestRank === 1;
    const hit3 = bestRank <= 3;
    const hit5 = bestRank <= 5;
    if (hit1) {
      r1++;
      byCategory[c.category].r1++;
    }
    if (hit3) {
      r3++;
      byCategory[c.category].r3++;
    }
    if (hit5) r5++;
    if (Number.isFinite(bestRank)) mrrSum += 1 / bestRank;

    if (!hit3 || !ovOk) {
      misses.push({
        id: c.id,
        category: c.category,
        bestRank: Number.isFinite(bestRank) ? bestRank : -1,
        expectedLeaves: [...expectedSet],
        top3: rankedIds.slice(0, 3).map((id, i) => `${id}(${res.leaves[i]?.score})`),
        expectedOverlays,
        gotOverlays,
      });
    }
  }

  const fallback = computeBinaryF1(fbTp, fbFp, fbFn);
  const overlay = computeBinaryF1(ovTp, ovFp, ovFn);
  const metrics = {
    totalCases: cases.length,
    nonFallbackCases: nonFallbackTotal,
    fallbackCases: cases.length - nonFallbackTotal,
    recallAt1: Number((r1 / Math.max(1, nonFallbackTotal)).toFixed(4)),
    recallAt3: Number((r3 / Math.max(1, nonFallbackTotal)).toFixed(4)),
    recallAt5: Number((r5 / Math.max(1, nonFallbackTotal)).toFixed(4)),
    mrr: Number((mrrSum / Math.max(1, nonFallbackTotal)).toFixed(4)),
    fallback,
    overlay,
    substringTrapFpRate: Number((trapFp / Math.max(1, trapTotal)).toFixed(4)),
    diffNegationAccuracy: Number((diffNegPass / Math.max(1, diffNegTotal)).toFixed(4)),
    byCategory,
    misses,
  };

  const gatesPassed =
    metrics.recallAt1 >= GATES.recallAt1 &&
    metrics.recallAt3 >= GATES.recallAt3 &&
    metrics.fallback.f1 >= GATES.fallbackF1 &&
    metrics.overlay.f1 >= GATES.overlayF1 &&
    metrics.substringTrapFpRate <= GATES.substringTrapFpRate;

  metrics.gates = GATES;
  metrics.gatesPassed = gatesPassed;

  if (asJson) {
    console.log(JSON.stringify(metrics, null, 2));
    process.exit(strict && !gatesPassed ? 1 : 0);
  }

  console.log(`Adversarial Routing Benchmark (${cases.length} cases: ${nonFallbackTotal} mapped, ${metrics.fallbackCases} fallback)`);
  console.log(`  Recall@1:               ${(metrics.recallAt1 * 100).toFixed(1)}% (${r1}/${nonFallbackTotal}) [gate >= ${GATES.recallAt1 * 100}%]`);
  console.log(`  Recall@3:               ${(metrics.recallAt3 * 100).toFixed(1)}% (${r3}/${nonFallbackTotal}) [gate >= ${GATES.recallAt3 * 100}%]`);
  console.log(`  Recall@5:               ${(metrics.recallAt5 * 100).toFixed(1)}% (${r5}/${nonFallbackTotal})`);
  console.log(`  MRR:                    ${metrics.mrr}`);
  console.log(`  Fallback F1:            ${fallback.f1} (P=${fallback.precision}, R=${fallback.recall}, TP=${fbTp} FP=${fbFp} FN=${fbFn}) [gate >= ${GATES.fallbackF1}]`);
  console.log(`  Overlay F1:             ${overlay.f1} (P=${overlay.precision}, R=${overlay.recall}, TP=${ovTp} FP=${ovFp} FN=${ovFn}) [gate >= ${GATES.overlayF1}]`);
  console.log(`  Substring-Trap FP Rate: ${(metrics.substringTrapFpRate * 100).toFixed(1)}% (${trapFp}/${trapTotal}) [gate <= ${GATES.substringTrapFpRate * 100}%]`);
  console.log(`  Diff-Negation Accuracy: ${(metrics.diffNegationAccuracy * 100).toFixed(1)}% (${diffNegPass}/${diffNegTotal})`);
  console.log(`\nBy Category:`);
  for (const [cat, s] of Object.entries(byCategory).sort()) {
    console.log(`  ${cat.padEnd(20)} R@1=${s.r1}/${s.total}  R@3=${s.r3}/${s.total}  ovExact=${s.ovExact}/${s.total}`);
  }
  const limit = showAllMisses ? misses.length : 15;
  if (misses.length > 0) {
    console.log(`\nMisses (${misses.length} total, showing ${Math.min(limit, misses.length)}):`);
    for (const m of misses.slice(0, limit)) {
      if (m.reason) {
        console.log(`  - [${m.category}] ${m.id}: ${m.reason}`);
      } else {
        console.log(
          `  - [${m.category}] ${m.id}: rank=${m.bestRank} expected=[${m.expectedLeaves.join(", ")}] top3=[${m.top3.join(", ")}] ov=${JSON.stringify(m.gotOverlays)} (exp ${JSON.stringify(m.expectedOverlays)})`
        );
      }
    }
  }
  console.log(`\nRouting Gates: ${gatesPassed ? "PASS" : "FAIL"}`);
  process.exit(strict && !gatesPassed ? 1 : 0);
}

main();
