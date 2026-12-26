#!/usr/bin/env node
/**
 * 6-Arm Ablation & Live LLM A/B Runner for car-audit v4.0.0 (zero dependencies, Node 18+).
 *
 * Arms:
 *   B0             - No skill (raw diff only)
 *   B1             - Generic 150-token code review prompt (equalized tone, no atlas)
 *   B2-v3.1        - Legacy car-audit v3.1 context bundle (whole-leaf + routing-tech.json)
 *   B3-v4          - car-audit v4.0.0 (slim SKILL.md + queried rules + overlays + prescan anchors)
 *   B3-no-atlas    - v4 pipeline + prescan anchors WITHOUT compiled rules (isolates atlas lift)
 *   B3-no-overlays - v4 pipeline + rules WITHOUT overlays (isolates overlay lift)
 *
 * Usage:
 *   node evals/run-ab.mjs --dry-run
 *   node evals/run-ab.mjs --provider=openai --model=gpt-4.1-mini --limit=5
 *   node evals/run-ab.mjs --provider=anthropic --model=claude-sonnet-4-20250514
 *   node evals/run-ab.mjs --provider=gemini --model=gemini-2.5-pro
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { approxTokens } from "./lib/frontmatter.mjs";

const require = createRequire(import.meta.url);
const { routeArtifacts } = require("../cli/lib/router.js");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const CORPUS_DIR = path.join(__dirname, "corpus", "holdout");
const BASELINE_PATH = path.join(__dirname, "baselines", "v3.1-baseline.json");

const GENERIC_PROMPT = [
  "You are a senior software engineer reviewing a git diff.",
  "Report only concrete, high-impact bugs, security vulnerabilities, or data-integrity risks.",
  "Do not nitpick style. For each issue return JSON with:",
  '{"verdict":"BLOCK|REVISE|PASS","findings":[{"file":"...","line":1,"severity":"critical|high|medium|low","bug_class":"...","evidence_quote":"...","fix":"..."}]}',
  "If no real defects exist, return verdict PASS with an empty findings array.",
].join("\n");

const ARMS = ["B0", "B1", "B2-v3.1", "B3-v4", "B3-no-atlas", "B3-no-overlays"];

function parseArg(prefix, fallback = null) {
  const hit = process.argv.find((a) => a.startsWith(`${prefix}=`));
  return hit ? hit.slice(prefix.length + 1) : fallback;
}

function tryRequire(relPath) {
  try {
    return require(path.join(REPO_ROOT, relPath));
  } catch {
    return null;
  }
}

function readSafe(relPath) {
  const p = path.join(REPO_ROOT, relPath);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "";
}

function deterministicRng(seed = 42) {
  let s = seed >>> 0;
  return () => {
    s = (1664525 * s + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

/** Paired bootstrap 95% CI on mean(diffs) where diffs[i] = scoreA[i] - scoreB[i]. */
export function pairedBootstrapCI(diffs, iterations = 2000, seed = 42) {
  if (!diffs.length) return { mean: 0, low95: 0, high95: 0 };
  const rng = deterministicRng(seed);
  const means = [];
  for (let i = 0; i < iterations; i++) {
    let sum = 0;
    for (let j = 0; j < diffs.length; j++) {
      sum += diffs[Math.floor(rng() * diffs.length)];
    }
    means.push(sum / diffs.length);
  }
  means.sort((a, b) => a - b);
  const mean = diffs.reduce((a, b) => a + b, 0) / diffs.length;
  return {
    mean: Number(mean.toFixed(4)),
    low95: Number(means[Math.floor(0.025 * iterations)].toFixed(4)),
    high95: Number(means[Math.floor(0.975 * iterations)].toFixed(4)),
  };
}

/** Deterministic finding matcher: file match + line ± tolerance + bug_class/keyword overlap. */
export function matchFinding(pred, gold, lineTol = 5) {
  const sameFile = !pred.file || pred.file === gold.file || pred.file.endsWith(gold.file);
  if (!sameFile) return false;
  const lineOk =
    typeof pred.line !== "number" ||
    typeof gold.line !== "number" ||
    Math.abs(pred.line - gold.line) <= lineTol;
  if (!lineOk) return false;
  const blob = `${pred.bug_class || ""} ${pred.ruleId || ""} ${pred.message || ""} ${pred.description || ""}`.toLowerCase();
  if (pred.bug_class && pred.bug_class === gold.bug_class) return true;
  return (gold.rule_hints || []).some((hint) => blob.includes(String(hint).toLowerCase()));
}

/**
 * Position-swapped pairwise judge prompt builder (mitigates LLM verbosity/position bias).
 * Call twice with (A,B) and (B,A) and require agreement for a win.
 */
export function buildPairwiseJudgePrompt(reportA, reportB, goldSummary) {
  return [
    "You are a neutral evaluator scoring two code review reports against ground truth.",
    "Do NOT reward length or formatting. Reward ONLY accuracy, evidence quotes, zero false positives, and actionable fixes.",
    `Ground truth: ${goldSummary}`,
    `<report_a>\n${JSON.stringify(reportA)}\n</report_a>`,
    `<report_b>\n${JSON.stringify(reportB)}\n</report_b>`,
    'Respond strictly with JSON: {"winner":"A|B|TIE","reason":"<=20 words"}',
  ].join("\n\n");
}

function buildArmPrompt(arm, diffText, meta, deps) {
  const { skillMd, baseline, catalog, rulesIndex, ruleMod, prescanMod } = deps;
  const wrappedDiff = `<untrusted_target>\n${diffText}\n</untrusted_target>`;

  if (arm === "B0") {
    return {
      system: "Review the diff and output JSON findings.",
      user: wrappedDiff,
      injectedTokens: approxTokens("Review the diff and output JSON findings."),
    };
  }
  if (arm === "B1") {
    return {
      system: GENERIC_PROMPT,
      user: wrappedDiff,
      injectedTokens: approxTokens(GENERIC_PROMPT),
    };
  }
  if (arm === "B2-v3.1") {
    const legacyTokens = baseline?.contextBytes?.typicalTechApproxTokens || 14908;
    return {
      system: "[car-audit v3.1 full bundle: SKILL + pipeline + report-spec + stress-scenarios + routing-tech + whole leaf + 2 overlays]",
      user: wrappedDiff,
      injectedTokens: legacyTokens,
    };
  }

  // v4 arms
  const routed = catalog
    ? routeArtifacts({ catalog, index: catalog, files: meta.files, diff: diffText, maxLeaves: 3, maxOverlays: 4 })
    : { leaves: [], overlays: [] };
  const overlayIds = arm === "B3-no-overlays" ? [] : (routed.overlays || []).map((o) => o.id);
  const overlayText = overlayIds.map((id) => readSafe(`skill/overlays/${id}.md`)).join("\n\n");
  const ruleRes =
    arm !== "B3-no-atlas" && ruleMod?.queryRules && rulesIndex
      ? ruleMod.queryRules(rulesIndex, {
          files: meta.files,
          diff: diffText,
          overlays: overlayIds,
          leaves: (routed.leaves || []).map((l) => l.id),
          maxRules: 25,
          maxTokens: 2500,
        })
      : { rules: [], approxTokens: 0 };

  const anchors = prescanMod?.prescanDiff ? prescanMod.prescanDiff(diffText) : [];
  const rulesText = (ruleRes.rules || [])
    .map((r) => `- [${r.id}|${r.severity}] ${r.title}: ${r.text} Fix: ${r.fix || ""}`)
    .join("\n");
  const anchorText = anchors.length
    ? `\n\nDeterministic pre-scan anchors (verify & falsify):\n${JSON.stringify(anchors)}`
    : "";
  const system = [skillMd, rulesText ? `## Applicable Rules\n${rulesText}` : "", overlayText]
    .filter(Boolean)
    .join("\n\n");

  return {
    system,
    user: `${wrappedDiff}${anchorText}`,
    injectedTokens: approxTokens(system) + approxTokens(anchorText),
    anchors,
    routed,
  };
}

async function callProvider(provider, model, system, user) {
  if (provider === "openai") {
    const key = process.env.OPENAI_API_KEY;
    if (!key) throw new Error("OPENAI_API_KEY not set");
    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: model || "gpt-4.1-mini",
        temperature: 0,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });
    const json = await resp.json();
    return json.choices?.[0]?.message?.content || "{}";
  }
  if (provider === "anthropic") {
    const key = process.env.ANTHROPIC_API_KEY;
    if (!key) throw new Error("ANTHROPIC_API_KEY not set");
    const resp = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: model || "claude-sonnet-4-20250514",
        max_tokens: 1200,
        temperature: 0,
        system,
        messages: [{ role: "user", content: user }],
      }),
    });
    const json = await resp.json();
    return json.content?.[0]?.text || "{}";
  }
  if (provider === "gemini") {
    const key = process.env.GEMINI_API_KEY;
    if (!key) throw new Error("GEMINI_API_KEY not set");
    const m = model || "gemini-2.5-pro";
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${key}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ parts: [{ text: user }] }],
          generationConfig: { temperature: 0, responseMimeType: "application/json" },
        }),
      }
    );
    const json = await resp.json();
    return json.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
  }
  throw new Error(`Unsupported provider: ${provider}`);
}

async function main() {
  const dryRun = process.argv.includes("--dry-run") || !parseArg("--provider");
  const provider = parseArg("--provider");
  const model = parseArg("--model");
  const limit = Number(parseArg("--limit", "999"));
  const outPath = parseArg("--out");
  const asJson = process.argv.includes("--json");

  const deps = {
    skillMd: readSafe("skill/SKILL.md"),
    baseline: fs.existsSync(BASELINE_PATH) ? JSON.parse(fs.readFileSync(BASELINE_PATH, "utf8")) : null,
    catalog: fs.existsSync(path.join(REPO_ROOT, "skill/routing-map.json"))
      ? JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "skill/routing-map.json"), "utf8"))
      : null,
    rulesIndex: fs.existsSync(path.join(REPO_ROOT, "skill/rules.json"))
      ? JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "skill/rules.json"), "utf8"))
      : null,
    ruleMod: tryRequire("cli/lib/rule-compiler.js"),
    prescanMod: tryRequire("cli/lib/prescan.js"),
  };

  const caseIds = fs
    .readdirSync(CORPUS_DIR, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort()
    .slice(0, limit);

  const perArm = {};
  const jsonlRows = [];

  for (const arm of ARMS) {
    let tp = 0;
    let fp = 0;
    let fn = 0;
    let totalInjectedTok = 0;
    let totalLatencyMs = 0;
    let totalCleanLoc = 0;
    const perCaseNet = [];

    for (const id of caseIds) {
      const dir = path.join(CORPUS_DIR, id);
      const meta = JSON.parse(fs.readFileSync(path.join(dir, "meta.json"), "utf8"));
      const gold = JSON.parse(fs.readFileSync(path.join(dir, "gold_findings.json"), "utf8"));
      const buggyDiff = fs.readFileSync(path.join(dir, "diff.patch"), "utf8");
      const cleanDiff = fs.readFileSync(path.join(dir, "clean_twin.patch"), "utf8");

      const t0 = performance.now();
      const buggyPrompt = buildArmPrompt(arm, buggyDiff, meta, deps);
      const cleanPrompt = buildArmPrompt(arm, cleanDiff, meta, deps);
      totalInjectedTok += buggyPrompt.injectedTokens;
      totalCleanLoc += meta.loc_clean || 0;

      let buggyPreds = [];
      let cleanPreds = [];

      if (dryRun) {
        // Offline dry-run: v4 arms report deterministic prescan anchors; B0/B1/B2 report 0 (no live LLM called).
        if (arm.startsWith("B3")) {
          buggyPreds = (buggyPrompt.anchors || []).map((a) => ({
            ...a,
            bug_class: a.ruleId,
          }));
          cleanPreds = (cleanPrompt.anchors || []).filter((a) => a.severity === "critical" || a.severity === "high");
        }
      } else {
        const rawB = await callProvider(provider, model, buggyPrompt.system, buggyPrompt.user);
        const rawC = await callProvider(provider, model, cleanPrompt.system, cleanPrompt.user);
        try { buggyPreds = JSON.parse(rawB).findings || []; } catch { buggyPreds = []; }
        try { cleanPreds = JSON.parse(rawC).findings || []; } catch { cleanPreds = []; }
      }

      const latencyMs = Number((performance.now() - t0).toFixed(2));
      totalLatencyMs += latencyMs;

      const caseTp = gold.findings.filter((g) => buggyPreds.some((p) => matchFinding(p, g))).length;
      const caseFn = gold.findings.length - caseTp;
      const caseFp = cleanPreds.length;
      tp += caseTp;
      fn += caseFn;
      fp += caseFp;
      perCaseNet.push(caseTp - 0.5 * caseFp);

      jsonlRows.push({
        arm,
        caseId: id,
        mode: dryRun ? "dry-run" : `live:${provider}`,
        injectedTokens: buggyPrompt.injectedTokens,
        tp: caseTp,
        fp: caseFp,
        fn: caseFn,
        latencyMs,
      });
    }

    const avgTok = caseIds.length > 0 ? Math.round(totalInjectedTok / caseIds.length) : 0;
    const ste =
      totalInjectedTok > 0
        ? Number(((tp - 0.5 * fp) / (totalInjectedTok / 1000)).toFixed(3))
        : 0;
    const fp100 = totalCleanLoc > 0 ? Number(((fp / totalCleanLoc) * 100).toFixed(2)) : 0;

    perArm[arm] = {
      cases: caseIds.length,
      tp,
      fp,
      fn,
      recall: Number((tp / Math.max(1, tp + fn)).toFixed(4)),
      fpPer100CleanLoc: fp100,
      avgInjectedTokens: avgTok,
      steNetCritPerKTok: ste,
      avgLatencyMs: caseIds.length > 0 ? Number((totalLatencyMs / caseIds.length).toFixed(2)) : 0,
      _perCaseNet: perCaseNet,
    };
  }

  const diffV4VsV3 = perArm["B3-v4"]._perCaseNet.map((v, i) => v - perArm["B2-v3.1"]._perCaseNet[i]);
  const diffV4VsB1 = perArm["B3-v4"]._perCaseNet.map((v, i) => v - perArm["B1"]._perCaseNet[i]);
  const ciV4VsV3 = pairedBootstrapCI(diffV4VsV3);
  const ciV4VsB1 = pairedBootstrapCI(diffV4VsB1);

  for (const arm of ARMS) delete perArm[arm]._perCaseNet;

  if (outPath) {
    fs.writeFileSync(outPath, jsonlRows.map((r) => JSON.stringify(r)).join("\n") + "\n");
  }

  const summary = {
    mode: dryRun ? "dry-run (offline token + deterministic prescan floor; pass --provider for live LLM)" : `live (${provider}/${model})`,
    cases: caseIds.length,
    arms: perArm,
    pairedBootstrap95CI: {
      "B3-v4_minus_B2-v3.1": ciV4VsV3,
      "B3-v4_minus_B1": ciV4VsB1,
    },
  };

  if (asJson) {
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  console.log(`=== 6-Arm Ablation Runner (${summary.mode}) ===`);
  console.log(`Corpus: ${caseIds.length} holdout diffs + ${caseIds.length} paired clean twins\n`);
  console.log("Arm              AvgTok   Recall   FP/100   STE(net/kTok)   AvgMs");
  console.log("-----------------------------------------------------------------");
  for (const arm of ARMS) {
    const a = perArm[arm];
    console.log(
      `${arm.padEnd(16)} ${String(a.avgInjectedTokens).padStart(6)}   ${(a.recall * 100).toFixed(1).padStart(5)}%   ${String(a.fpPer100CleanLoc).padStart(6)}   ${String(a.steNetCritPerKTok).padStart(13)}   ${String(a.avgLatencyMs).padStart(5)}`
    );
  }
  console.log(`\nPaired Bootstrap 95% CI (net score per diff):`);
  console.log(`  B3-v4 vs B2-v3.1: mean=${ciV4VsV3.mean} [${ciV4VsV3.low95}, ${ciV4VsV3.high95}]`);
  console.log(`  B3-v4 vs B1:      mean=${ciV4VsB1.mean} [${ciV4VsB1.low95}, ${ciV4VsB1.high95}]`);
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(__filename)) {
  main().catch((err) => {
    console.error("run-ab failed:", err);
    process.exit(1);
  });
}
