#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { approxTokens, walkFiles } from "./lib/frontmatter.mjs";
import { matchFinding } from "./run-ab.mjs";

const require = createRequire(import.meta.url);
const { routeArtifacts } = require("../cli/lib/router.js");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const BASELINE_PATH = path.join(__dirname, "baselines", "v3.1-baseline.json");
const CORPUS_DIR = path.join(__dirname, "corpus", "holdout");
const BENCH_ROUTING_PATH = path.join(__dirname, "routing-benchmark.json");

function tryRequire(relPath) {
  try {
    return require(path.join(REPO_ROOT, relPath));
  } catch {
    return null;
  }
}

function fileBytes(relPath) {
  const full = path.join(REPO_ROOT, relPath);
  return fs.existsSync(full) ? fs.statSync(full).size : 0;
}

function measureAtlas() {
  const playbooksDir = path.join(REPO_ROOT, "skill", "playbooks");
  const leafFiles = walkFiles(
    playbooksDir,
    (_full, name) => name.endsWith(".md") && name !== "_index.md" && name !== "_first-principles-fallback.md"
  );
  const partShards = leafFiles.filter((f) => /-part-\d+\.md$/.test(f)).length;
  const sizes = leafFiles.map((f) => fs.statSync(f).size).sort((a, b) => a - b);
  const swSizes = leafFiles
    .filter((f) => f.replace(/\\/g, "/").includes("/technology/software/"))
    .map((f) => fs.statSync(f).size)
    .sort((a, b) => a - b);

  let over180L = 0;
  let over8KB = 0;
  let over12LEC = 0;
  let controlChars = 0;
  let maxLineLen = 0;

  for (const f of leafFiles) {
    const raw = fs.readFileSync(f, "utf8");
    const lines = raw.split(/\r?\n/);
    if (lines.length > 180) over180L++;
    if (Buffer.byteLength(raw, "utf8") > 8192) over8KB++;
    if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(raw)) controlChars++;
    for (const l of lines) if (l.length > maxLineLen) maxLineLen = l.length;
    const lec = raw.split(/^##\s+Learned Edge Cases\s*$/m)[1] || "";
    const sec = lec.split(/^##\s+/m)[0] || "";
    if ((sec.match(/^- /gm) || []).length > 12) over12LEC++;
  }

  const totalLeafBytes = sizes.reduce((a, b) => a + b, 0);
  return {
    totalLeaves: leafFiles.length,
    partShards,
    totalLeafBytes,
    totalLeafApproxTokens: approxTokens(totalLeafBytes),
    medianLeafBytes: sizes[Math.floor(sizes.length / 2)] || 0,
    medianSwLeafBytes: swSizes[Math.floor(swSizes.length / 2)] || 0,
    maxLeafBytes: sizes[sizes.length - 1] || 0,
    maxLineLen,
    leavesOver180Lines: over180L,
    leavesOver8KB: over8KB,
    leavesOver12LearnedBullets: over12LEC,
    leavesWithControlChars: controlChars,
  };
}

function measureContext(atlas) {
  const skillMd = fileBytes("skill/SKILL.md");
  const auditPipeline = fileBytes("skill/modes/audit-pipeline.md");
  const reportSpec = fileBytes("skill/core/report-spec.md");
  const stressScenarios = fileBytes("skill/catalogs/stress-scenarios.md");
  const overlaysDir = path.join(REPO_ROOT, "skill", "overlays");
  const ovFiles = fs.existsSync(overlaysDir)
    ? fs.readdirSync(overlaysDir).filter((f) => f.endsWith(".md"))
    : [];
  const overlaysTotal = ovFiles.reduce((s, f) => s + fs.statSync(path.join(overlaysDir, f)).size, 0);
  const twoOv = ovFiles.length > 0 ? Math.round((overlaysTotal / ovFiles.length) * 2) : 0;

  const coreBytes = skillMd + auditPipeline + reportSpec;
  const routingTech = fileBytes("skill/routing-tech.json");
  const routingMap = fileBytes("skill/routing-map.json");
  const rulesJson = fileBytes("skill/rules.json");

  // v4 typical audit uses slim SKILL.md + rule-level retrieval (<=2500 tok budget) + 2 overlays
  // rather than dumping full routing-*.json + stress-scenarios.md + entire leaf markdown!
  const v4RuleBudgetTokens = 2500;
  const v4TypicalBytes = skillMd + v4RuleBudgetTokens * 4 + twoOv;
  const fullLegacyPathBytes = coreBytes + stressScenarios + routingTech + atlas.medianSwLeafBytes + twoOv;

  return {
    skillMd,
    skillMdApproxTokens: approxTokens(skillMd),
    auditPipeline,
    reportSpec,
    stressScenarios,
    overlaysTotal,
    routingTechJson: routingTech,
    routingMapJson: routingMap,
    rulesJson,
    coreBytes,
    coreApproxTokens: approxTokens(coreBytes),
    fullLegacyPathBytes,
    fullLegacyPathApproxTokens: approxTokens(fullLegacyPathBytes),
    v4TypicalInjectedApproxTokens: approxTokens(v4TypicalBytes),
  };
}

function measureCorpusAndPrescan() {
  const prescanMod = tryRequire("cli/lib/prescan.js");
  const ruleMod = tryRequire("cli/lib/rule-compiler.js");
  const rmapPath = path.join(REPO_ROOT, "skill", "routing-map.json");
  const rulesPath = path.join(REPO_ROOT, "skill", "rules.json");
  const catalog = fs.existsSync(rmapPath) ? JSON.parse(fs.readFileSync(rmapPath, "utf8")) : null;
  const rulesIndex = fs.existsSync(rulesPath) ? JSON.parse(fs.readFileSync(rulesPath, "utf8")) : null;

  const dirs = fs.existsSync(CORPUS_DIR)
    ? fs
        .readdirSync(CORPUS_DIR, { withFileTypes: true })
        .filter((e) => e.isDirectory())
        .map((e) => e.name)
        .sort()
    : [];

  let reproPass = 0;
  let totalGold = 0;
  let prescanTp = 0;
  let prescanFn = 0;
  let prescanFpClean = 0;
  let cleanAbstain = 0;
  let totalCleanLoc = 0;
  let totalBuggyLoc = 0;
  let totalPrescanMs = 0;
  let totalRuleTokens = 0;
  let ruleQueryCount = 0;
  const caseResults = [];

  for (const id of dirs) {
    const caseDir = path.join(CORPUS_DIR, id);
    const meta = JSON.parse(fs.readFileSync(path.join(caseDir, "meta.json"), "utf8"));
    const gold = JSON.parse(fs.readFileSync(path.join(caseDir, "gold_findings.json"), "utf8"));
    const buggyDiff = fs.readFileSync(path.join(caseDir, "diff.patch"), "utf8");
    const cleanDiff = fs.readFileSync(path.join(caseDir, "clean_twin.patch"), "utf8");

    totalBuggyLoc += meta.loc_buggy || 0;
    totalCleanLoc += meta.loc_clean || 0;
    totalGold += gold.findings.length;

    const reproRes = spawnSync("node", [path.join(caseDir, "repro_test.mjs")], { encoding: "utf8" });
    const reproOk = reproRes.status === 0;
    if (reproOk) reproPass++;

    let buggyFindings = [];
    let cleanFindings = [];
    if (prescanMod && typeof prescanMod.prescanDiff === "function") {
      const t0 = performance.now();
      buggyFindings = prescanMod.prescanDiff(buggyDiff) || [];
      cleanFindings = prescanMod.prescanDiff(cleanDiff) || [];
      totalPrescanMs += performance.now() - t0;

      const buggyCritHigh = buggyFindings.filter((f) => f.severity === "critical" || f.severity === "high");
      const cleanCritHigh = cleanFindings.filter((f) => f.severity === "critical" || f.severity === "high");
      for (const g of gold.findings) {
        if (buggyCritHigh.some((p) => matchFinding(p, g))) prescanTp++;
        else prescanFn++;
      }

      if (cleanCritHigh.length === 0) cleanAbstain++;
      prescanFpClean += cleanCritHigh.length;
    }

    if (ruleMod && typeof ruleMod.queryRules === "function" && rulesIndex && catalog) {
      const routed = routeArtifacts({
        catalog,
        index: catalog,
        files: meta.files,
        diff: buggyDiff,
        maxLeaves: 3,
        maxOverlays: 4,
      });
      const qr = ruleMod.queryRules(rulesIndex, {
        files: meta.files,
        diff: buggyDiff,
        overlays: (routed.overlays || []).map((o) => o.id),
        leaves: (routed.leaves || []).map((l) => l.id),
        maxRules: 25,
        maxTokens: 2500,
      });
      totalRuleTokens += qr.approxTokens || 0;
      ruleQueryCount++;
    }

    caseResults.push({
      id,
      language: meta.language,
      reproOk,
      buggyHits: buggyFindings.length,
      cleanHits: cleanFindings.filter((f) => f.severity === "critical" || f.severity === "high").length,
    });
  }

  const skillTok = approxTokens(fileBytes("skill/SKILL.md"));
  const avgRuleTok = ruleQueryCount > 0 ? Math.round(totalRuleTokens / ruleQueryCount) : 0;
  const avgV4Injected = skillTok + avgRuleTok + 850; // SKILL.md + queried rules + ~2 avg overlays
  const prescanRecall = totalGold > 0 ? Number((prescanTp / totalGold).toFixed(4)) : 0;
  const fpPer100CleanLoc = totalCleanLoc > 0 ? Number(((prescanFpClean / totalCleanLoc) * 100).toFixed(2)) : 0;
  const cleanAbstainRate = dirs.length > 0 ? Number((cleanAbstain / dirs.length).toFixed(4)) : 0;
  const totalInjectedTok = avgV4Injected * dirs.length;
  const steV4Prescan =
    totalInjectedTok > 0 ? Number(((prescanTp - 0.5 * prescanFpClean) / (totalInjectedTok / 1000)).toFixed(3)) : 0;

  return {
    corpusCases: dirs.length,
    reproSelfCheckPassed: reproPass,
    totalBuggyLoc,
    totalCleanLoc,
    totalGoldFindings: totalGold,
    prescanAvailable: Boolean(prescanMod && typeof prescanMod.prescanDiff === "function"),
    prescanTp,
    prescanFn,
    prescanRecall,
    prescanFpClean,
    fpPer100CleanLoc,
    cleanAbstainRate,
    avgPrescanMs: dirs.length > 0 ? Number((totalPrescanMs / dirs.length).toFixed(2)) : 0,
    ruleQueryAvailable: ruleQueryCount > 0,
    avgQueriedRuleTokens: avgRuleTok,
    avgV4InjectedTokens: avgV4Injected,
    stePrescanNetCritPerKTok: steV4Prescan,
    caseResults,
  };
}

function runSubJson(scriptName, extraArgs = []) {
  const res = spawnSync("node", [path.join(__dirname, scriptName), "--json", ...extraArgs], {
    encoding: "utf8",
  });
  try {
    return JSON.parse(res.stdout);
  } catch {
    return { error: res.stderr || res.stdout || `exit ${res.status}` };
  }
}

function main() {
  const asJson = process.argv.includes("--json");
  const baseline = fs.existsSync(BASELINE_PATH)
    ? JSON.parse(fs.readFileSync(BASELINE_PATH, "utf8"))
    : null;

  const atlas = measureAtlas();
  const context = measureContext(atlas);
  const corpus = measureCorpusAndPrescan();
  const routing = fs.existsSync(BENCH_ROUTING_PATH) ? runSubJson("bench-routing.mjs") : null;
  const leakage = runSubJson("check-leakage.mjs");

  const v3TypTok = baseline?.contextBytes?.typicalTechApproxTokens || 0;
  const tokenReductionRatio =
    v3TypTok > 0 && corpus.avgV4InjectedTokens > 0
      ? Number((v3TypTok / corpus.avgV4InjectedTokens).toFixed(2))
      : null;

  const scorecard = {
    generatedAt: new Date().toISOString(),
    baselineSnapshot: baseline ? `${baseline.snapshot} (${baseline.commit.slice(0, 7)})` : null,
    atlas,
    context,
    corpus,
    routing: routing
      ? {
          totalCases: routing.totalCases,
          recallAt1: routing.recallAt1,
          recallAt3: routing.recallAt3,
          recallAt5: routing.recallAt5,
          mrr: routing.mrr,
          fallbackF1: routing.fallback?.f1,
          overlayF1: routing.overlay?.f1,
          substringTrapFpRate: routing.substringTrapFpRate,
          diffNegationAccuracy: routing.diffNegationAccuracy,
          gatesPassed: routing.gatesPassed,
        }
      : null,
    leakage: {
      status: leakage.status,
      holdoutLeakCount: leakage.holdoutLeakCount,
      quarantinedResidualCount: leakage.quarantinedResidualCount,
    },
    deltasVsBaseline: baseline
      ? {
          skillMdTokenChangePct: Number(
            (((context.skillMd - baseline.contextBytes.skillMd) / baseline.contextBytes.skillMd) * 100).toFixed(1)
          ),
          typicalTechTokenReductionX: tokenReductionRatio,
          totalLeafBytesChangePct: Number(
            (((atlas.totalLeafBytes - baseline.atlas.totalLeafBytes) / baseline.atlas.totalLeafBytes) * 100).toFixed(1)
          ),
          partShardsDelta: atlas.partShards - baseline.atlas.partShards,
          leavesOver8KBDelta: atlas.leavesOver8KB - baseline.atlas.leavesOver8KB,
          leavesOver12LECDelta: atlas.leavesOver12LearnedBullets - baseline.atlas.leavesOver12LearnedBullets,
          controlCharFilesDelta: atlas.leavesWithControlChars - baseline.atlas.leavesWithControlChars,
        }
      : null,
  };

  if (asJson) {
    console.log(JSON.stringify(scorecard, null, 2));
    return;
  }

  console.log("=== CAR Audit v4.0.0 — Objective Before/After Scorecard ===");
  if (baseline) {
    console.log(`Baseline: ${scorecard.baselineSnapshot}`);
    console.log(`\n[1] Context & Token Efficiency`);
    console.log(`  SKILL.md:               ${baseline.contextBytes.skillMd}B (~${approxTokens(baseline.contextBytes.skillMd)}t) -> ${context.skillMd}B (~${context.skillMdApproxTokens}t) [${scorecard.deltasVsBaseline.skillMdTokenChangePct}%]`);
    console.log(`  Core (SKILL+pipe+spec): ${baseline.contextBytes.minimalCoreBytes}B -> ${context.coreBytes}B (~${context.coreApproxTokens}t)`);
    console.log(`  Typical Tech Injected:  ~${v3TypTok}t (v3.1 whole-leaf) -> ~${corpus.avgV4InjectedTokens}t (v4 SKILL+rules+ov) [${tokenReductionRatio}x leaner]`);
  }
  console.log(`\n[2] Atlas Hygiene`);
  console.log(`  Leaves / -part-N:       ${atlas.totalLeaves} / ${atlas.partShards} shards (was ${baseline?.atlas?.totalLeaves} / ${baseline?.atlas?.partShards})`);
  console.log(`  Total leaf bytes:       ${atlas.totalLeafBytes.toLocaleString()}B (~${atlas.totalLeafApproxTokens.toLocaleString()}t) (was ${baseline?.atlas?.totalLeafBytes?.toLocaleString()}B)`);
  console.log(`  Over caps (>180L/>8KB/>12LEC): ${atlas.leavesOver180Lines} / ${atlas.leavesOver8KB} / ${atlas.leavesOver12LearnedBullets} (was ${baseline?.atlas?.leavesOver180Lines} / ${baseline?.atlas?.leavesOver8KB} / ${baseline?.atlas?.leavesOver12LearnedBullets})`);
  console.log(`  Control-char files:     ${atlas.leavesWithControlChars} (was ${baseline?.atlas?.leavesWithControlChars}) | maxLine=${atlas.maxLineLen} (was ${baseline?.atlas?.maxLineLen})`);

  console.log(`\n[3] Holdout Corpus & Prescan (${corpus.corpusCases} diffs + ${corpus.corpusCases} clean twins)`);
  console.log(`  Repro self-check:       ${corpus.reproSelfCheckPassed}/${corpus.corpusCases}`);
  if (corpus.prescanAvailable) {
    console.log(`  Prescan Recall (crit/hi): ${(corpus.prescanRecall * 100).toFixed(1)}% (${corpus.prescanTp}/${corpus.totalGoldFindings})`);
    console.log(`  Clean-Twin FP/100 LOC:  ${corpus.fpPer100CleanLoc} (${corpus.prescanFpClean} FP across ${corpus.totalCleanLoc} LOC)`);
    console.log(`  Clean Abstain Rate:     ${(corpus.cleanAbstainRate * 100).toFixed(1)}%`);
    console.log(`  Avg Prescan Latency:    ${corpus.avgPrescanMs} ms/diff`);
    console.log(`  Prescan-only STE:       ${corpus.stePrescanNetCritPerKTok} net crit/kTok (avg v4 ctx ~${corpus.avgV4InjectedTokens}t)`);
  } else {
    console.log(`  Prescan module:         unavailable`);
  }

  if (routing) {
    console.log(`\n[4] Adversarial Routing (${routing.totalCases} held-out cases)`);
    console.log(`  Recall@1 / @3 / @5:     ${(routing.recallAt1 * 100).toFixed(1)}% / ${(routing.recallAt3 * 100).toFixed(1)}% / ${(routing.recallAt5 * 100).toFixed(1)}% | MRR=${routing.mrr}`);
    console.log(`  Fallback F1 / Overlay F1: ${routing.fallback?.f1} / ${routing.overlay?.f1}`);
    console.log(`  Substring-Trap FP Rate: ${(routing.substringTrapFpRate * 100).toFixed(1)}% | Diff-Negation: ${(routing.diffNegationAccuracy * 100).toFixed(1)}%`);
  }

  console.log(`\n[5] Holdout Leakage Gate`);
  console.log(`  Holdout leaks:          ${leakage.holdoutLeakCount} (${leakage.status})`);
  console.log(`  Quarantined residuals:  ${leakage.quarantinedResidualCount}`);
}

main();
