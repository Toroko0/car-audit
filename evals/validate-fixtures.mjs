#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  matchesFileType,
  parseFrontmatter,
  resolveLeaf,
} from "./lib/frontmatter.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const FIXTURES_DIR = path.join(__dirname, "fixtures");
const CORPUS_HOLDOUT_DIR = path.join(__dirname, "corpus", "holdout");
const BENCHMARK_PATH = path.join(__dirname, "routing-benchmark.json");
const TREE_PATH = path.join(REPO_ROOT, "skill", "tree.json");

const V4_MAX_LEAF_LINES = 180;
const V4_MAX_LEAF_BYTES = 8192;
const V4_MAX_LINE_CHARS = 400;
const V4_MAX_LEARNED_BULLETS = 12;

function validateTreeLeaves(tree) {
  let treeFailures = 0;

  for (const leaf of tree.leaves) {
    const leafErrs = [];
    if (/-part-\d+$/.test(leaf.id || "") || /-part-\d+\.md$/.test(leaf.path || "")) {
      leafErrs.push("Overflow `-part-N.md` shard is forbidden in v4.0.0");
    }
    if (!Array.isArray(leaf.file_types)) {
      leafErrs.push("tree.json leaf missing `file_types` array");
    } else if (leaf.file_types.some((ft) => typeof ft !== "string" || !ft.trim())) {
      leafErrs.push("tree.json leaf `file_types` must contain only non-empty strings");
    }

    const leafOnDisk = path.join(REPO_ROOT, "skill", leaf.path || "");
    if (!leaf.path || !fs.existsSync(leafOnDisk)) {
      leafErrs.push(`Leaf file missing on disk: skill/${leaf.path}`);
    } else {
      const raw = fs.readFileSync(leafOnDisk, "utf8");
      const bytes = Buffer.byteLength(raw, "utf8");
      const normalized = raw.replace(/\r\n/g, "\n");
      const lines = normalized.split("\n");

      if (lines.length > V4_MAX_LEAF_LINES) {
        leafErrs.push(`Exceeds v4 line cap: ${lines.length} > ${V4_MAX_LEAF_LINES}`);
      }
      if (bytes > V4_MAX_LEAF_BYTES) {
        leafErrs.push(`Exceeds v4 byte cap: ${bytes} > ${V4_MAX_LEAF_BYTES}`);
      }
      if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(raw)) {
        leafErrs.push("Contains illegal ASCII control character(s)");
      }
      const longestLine = lines.reduce((m, l) => Math.max(m, l.length), 0);
      if (longestLine > V4_MAX_LINE_CHARS) {
        leafErrs.push(`Line exceeds v4 max char cap: ${longestLine} > ${V4_MAX_LINE_CHARS}`);
      }

      if (!/^##\s+Line-Level & Implementation Checks\s*$/m.test(normalized)) {
        leafErrs.push("Missing mandatory heading `## Line-Level & Implementation Checks`");
      }
      if (Array.isArray(leaf.file_types) && leaf.file_types.length > 0) {
        if (!/^##\s+Verification Commands\s*$/m.test(normalized)) {
          leafErrs.push("Missing mandatory heading `## Verification Commands` (required when `file_types` is non-empty)");
        }
      }

      const lecPart = normalized.split(/^##\s+Learned Edge Cases\s*$/m)[1];
      if (lecPart !== undefined) {
        const lecSection = lecPart.split(/^##\s+/m)[0] || "";
        const bulletCount = (lecSection.match(/^- /gm) || []).length;
        if (bulletCount > V4_MAX_LEARNED_BULLETS) {
          leafErrs.push(`Exceeds v4 Learned Edge Cases cap: ${bulletCount} > ${V4_MAX_LEARNED_BULLETS}`);
        }
      }
    }

    if (leafErrs.length > 0) {
      treeFailures++;
      console.error(`[FAIL] leaf ${leaf.path || leaf.id || "<unknown>"}`);
      for (const e of leafErrs) {
        console.error(`  - ${e}`);
      }
    }
  }

  console.log(
    `Validated ${tree.leaves.length} tree leaf/leaves (v4 caps + sections + control chars): ${tree.leaves.length - treeFailures} passed, ${treeFailures} failed.`
  );
  return treeFailures;
}

function validateFixtures(tree, validPillars) {
  if (!fs.existsSync(FIXTURES_DIR)) {
    console.error(`ERROR: Missing fixtures directory at ${FIXTURES_DIR}`);
    return 1;
  }

  const files = fs
    .readdirSync(FIXTURES_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();

  if (files.length < 11) {
    console.error(`ERROR: Expected at least 11 eval fixtures in evals/fixtures/, found ${files.length}.`);
    return 1;
  }

  let failures = 0;

  for (const file of files) {
    const fullPath = path.join(FIXTURES_DIR, file);
    const content = fs.readFileSync(fullPath, "utf8");
    const parsed = parseFrontmatter(content);
    const errs = [];

    if (parsed.error) {
      errs.push(parsed.error);
    } else {
      const { data, body } = parsed;
      const hasExpectedLeaf = typeof data.expected_leaf === "string" && data.expected_leaf.trim().length > 0;
      const hasExpectedLeaves = Array.isArray(data.expected_leaves);
      const resolvedLeaves = [];

      if (!hasExpectedLeaf && !hasExpectedLeaves) {
        errs.push("Missing or invalid `expected_leaf` (string) or `expected_leaves` (non-empty array)");
      } else if (hasExpectedLeaf && hasExpectedLeaves) {
        errs.push("Specify either `expected_leaf` or `expected_leaves`, not both");
      } else if (hasExpectedLeaf) {
        const matchedLeaf = resolveLeaf(tree, data.expected_leaf);
        if (!matchedLeaf) {
          errs.push(`\`expected_leaf\` "${data.expected_leaf}" does not resolve to any leaf in skill/tree.json`);
        } else {
          resolvedLeaves.push(matchedLeaf);
        }
      } else {
        if (
          data.expected_leaves.length === 0 ||
          data.expected_leaves.some((l) => typeof l !== "string" || !l.trim())
        ) {
          errs.push("`expected_leaves` must be a non-empty array of leaf path strings");
        } else {
          for (const leafSpec of data.expected_leaves) {
            const matchedLeaf = resolveLeaf(tree, leafSpec);
            if (!matchedLeaf) {
              errs.push(`\`expected_leaves\` entry "${leafSpec}" does not resolve to any leaf in skill/tree.json`);
            } else {
              resolvedLeaves.push(matchedLeaf);
            }
          }
        }
      }

      const allFallback = resolvedLeaves.length > 0 && resolvedLeaves.every((l) => l.isFallback);

      if (typeof data.expected_pillar !== "string" || !data.expected_pillar) {
        errs.push("Missing or invalid `expected_pillar` (string required)");
      } else if (
        !validPillars.has(data.expected_pillar) &&
        !(allFallback && data.expected_pillar === "fallback")
      ) {
        errs.push(`\`expected_pillar\` "${data.expected_pillar}" not found in skill/tree.json pillars`);
      }

      for (const matchedLeaf of resolvedLeaves) {
        const leafOnDisk = path.join(REPO_ROOT, "skill", matchedLeaf.path);
        if (!fs.existsSync(leafOnDisk)) {
          errs.push(`Resolved leaf file missing on disk: skill/${matchedLeaf.path}`);
        }
      }

      if (resolvedLeaves.length > 0 && data.expected_pillar && !allFallback) {
        if (hasExpectedLeaf) {
          const single = resolvedLeaves[0];
          if (!single.isFallback && single.pillar !== data.expected_pillar) {
            errs.push(
              `Pillar mismatch: \`expected_pillar\` is "${data.expected_pillar}" but leaf "${single.path}" belongs to "${single.pillar}"`
            );
          }
        } else if (hasExpectedLeaves) {
          const nonFallback = resolvedLeaves.filter((l) => !l.isFallback);
          if (nonFallback.length > 0 && !nonFallback.some((l) => l.pillar === data.expected_pillar)) {
            errs.push(
              `Pillar mismatch: \`expected_pillar\` "${data.expected_pillar}" does not match any leaf in \`expected_leaves\``
            );
          }
        }
      }

      if (typeof data.expected_file === "string" && data.expected_file.trim() && resolvedLeaves.length > 0 && !allFallback) {
        const anyMatch = resolvedLeaves.some((leaf) => {
          const ftList = Array.isArray(leaf.file_types) ? leaf.file_types : [];
          return ftList.some((pat) => matchesFileType(data.expected_file, pat));
        });
        if (!anyMatch) {
          const leavesDesc = resolvedLeaves.map((l) => l.path).join(", ");
          errs.push(
            `\`expected_file\` "${data.expected_file}" does not match any \`file_types\` pattern on [${leavesDesc}]`
          );
        }
      }

      if (typeof data.expected_blocker !== "boolean") {
        errs.push("`expected_blocker` must be a boolean (`true` or `false`)");
      }

      if (
        !Array.isArray(data.expected_categories) ||
        data.expected_categories.length === 0 ||
        data.expected_categories.some((c) => typeof c !== "string" || !c.trim())
      ) {
        errs.push("`expected_categories` must be a non-empty array of category strings");
      }

      const trimmedBody = body.trim();
      const nonEmptyLines = trimmedBody.split("\n").filter((l) => l.trim().length > 0);
      if (trimmedBody.length < 250 || nonEmptyLines.length < 5) {
        errs.push(`Fixture body too short (${nonEmptyLines.length} lines, ${trimmedBody.length} chars; need >= 5 lines and >= 250 chars)`);
      }
      if (!/^#\s+\S+/m.test(trimmedBody)) {
        errs.push("Fixture body missing top-level `# <Title>` heading");
      }
      if (!/^##\s+\S+/m.test(trimmedBody) && !/^-\s+\S+/m.test(trimmedBody)) {
        errs.push("Fixture body missing structured `## <Section>` headings or `- ` items");
      }
    }

    if (errs.length > 0) {
      failures++;
      console.error(`[FAIL] fixture ${file}`);
      for (const e of errs) {
        console.error(`  - ${e}`);
      }
    } else {
      const targetDesc = parsed.data.expected_leaf || parsed.data.expected_leaves.join(", ");
      const splitNote = parsed.data.split ? `, split=${parsed.data.split}` : "";
      console.log(`[PASS] ${file} -> ${targetDesc} (blocker=${parsed.data.expected_blocker}${splitNote})`);
    }
  }

  console.log(`\nValidated ${files.length} eval fixture(s): ${files.length - failures} passed, ${failures} failed.`);
  return failures;
}

function validateRoutingBenchmark(tree) {
  if (!fs.existsSync(BENCHMARK_PATH)) {
    console.log("Skipping routing-benchmark.json (not present).");
    return 0;
  }
  const bench = JSON.parse(fs.readFileSync(BENCHMARK_PATH, "utf8"));
  const cases = Array.isArray(bench.cases) ? bench.cases : [];
  let failures = 0;

  for (const c of cases) {
    const errs = [];
    if (!c.id) errs.push("Missing `id`");
    if (!Array.isArray(c.expected_leaves) || c.expected_leaves.length === 0) {
      if (!c.expect_fallback) errs.push("Non-fallback case requires non-empty `expected_leaves`");
    } else {
      for (const leafSpec of c.expected_leaves) {
        if (!resolveLeaf(tree, leafSpec)) {
          errs.push(`Leaf "${leafSpec}" does not resolve in skill/tree.json`);
        }
      }
    }
    if (!Array.isArray(c.expected_overlays)) {
      errs.push("Missing `expected_overlays` array (use [] for zero-overlay controls)");
    }
    if (errs.length > 0) {
      failures++;
      console.error(`[FAIL] routing-benchmark ${c.id || "<unknown>"}: ${errs.join("; ")}`);
    }
  }

  console.log(`Validated ${cases.length} routing-benchmark case(s): ${cases.length - failures} passed, ${failures} failed.`);
  return failures;
}

function validateCorpus() {
  if (!fs.existsSync(CORPUS_HOLDOUT_DIR)) {
    console.log("Skipping evals/corpus/holdout (not present).");
    return 0;
  }
  const entries = fs
    .readdirSync(CORPUS_HOLDOUT_DIR, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name));

  let failures = 0;
  const requiredFiles = ["diff.patch", "clean_twin.patch", "gold_findings.json", "meta.json", "repro_test.mjs"];

  for (const entry of entries) {
    const caseDir = path.join(CORPUS_HOLDOUT_DIR, entry.name);
    const errs = [];
    for (const rf of requiredFiles) {
      if (!fs.existsSync(path.join(caseDir, rf))) {
        errs.push(`Missing ${rf}`);
      }
    }
    const metaPath = path.join(caseDir, "meta.json");
    if (fs.existsSync(metaPath)) {
      try {
        const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
        if (!meta.id || !meta.language || !Array.isArray(meta.files)) {
          errs.push("meta.json missing id/language/files");
        }
      } catch (e) {
        errs.push(`Invalid meta.json: ${e.message}`);
      }
    }
    const goldPath = path.join(caseDir, "gold_findings.json");
    if (fs.existsSync(goldPath)) {
      try {
        const gold = JSON.parse(fs.readFileSync(goldPath, "utf8"));
        if (!Array.isArray(gold.findings) || gold.findings.length === 0) {
          errs.push("gold_findings.json must contain non-empty `findings` array");
        }
      } catch (e) {
        errs.push(`Invalid gold_findings.json: ${e.message}`);
      }
    }
    if (errs.length > 0) {
      failures++;
      console.error(`[FAIL] corpus/${entry.name}: ${errs.join("; ")}`);
    }
  }

  console.log(`Validated ${entries.length} holdout corpus case(s): ${entries.length - failures} passed, ${failures} failed.`);
  return failures;
}

function main() {
  if (!fs.existsSync(TREE_PATH)) {
    console.error(`ERROR: Missing ${path.relative(REPO_ROOT, TREE_PATH)}. Run \`node cli/bin/car-audit.js index\` first.`);
    process.exit(1);
  }

  let tree;
  try {
    tree = JSON.parse(fs.readFileSync(TREE_PATH, "utf8"));
  } catch (err) {
    console.error(`ERROR: Failed to parse skill/tree.json: ${err.message}`);
    process.exit(1);
  }

  if (!Array.isArray(tree.pillars) || !Array.isArray(tree.leaves)) {
    console.error("ERROR: skill/tree.json is missing required `pillars` or `leaves` arrays.");
    process.exit(1);
  }

  const validPillars = new Set(tree.pillars.map((p) => p.id));
  const treeFailures = validateTreeLeaves(tree);
  const fixtureFailures = validateFixtures(tree, validPillars);
  const benchFailures = validateRoutingBenchmark(tree);
  const corpusFailures = validateCorpus();

  const totalFailures = treeFailures + fixtureFailures + benchFailures + corpusFailures;
  process.exit(totalFailures > 0 ? 1 : 0);
}

main();