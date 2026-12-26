#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const {
  OVERLAY_SPECS,
  toPosix,
  asciiCompare,
  titleCase,
  globToRegExp,
  matchFilePattern,
  matchLeafFileTypes,
  scoreLeafQueryTerms,
  normalizeRoutingLeaves,
  detectOverlays,
  routeArtifacts
} = require("../lib/router");
const { analyzeGitDiff, findingsToSarif } = require("../lib/diff-sarif");
const { startMcpServer } = require("../lib/mcp-server");

const REPO = "Toroko0/car-audit";
const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/main/skill`;
const REPO_ROOT = path.resolve(__dirname, "..", "..");
const DEFAULT_SKILL_DIR = path.join(REPO_ROOT, "skill");
const ROOT_PKG_PATH = path.join(REPO_ROOT, "package.json");
const CLI_PKG_PATH = path.resolve(__dirname, "..", "package.json");
const PKG_VERSION =
  (fs.existsSync(ROOT_PKG_PATH) &&
    JSON.parse(fs.readFileSync(ROOT_PKG_PATH, "utf8")).version) ||
  JSON.parse(fs.readFileSync(CLI_PKG_PATH, "utf8")).version;

const TARGET_PATHS = {
  antigravity: [".agent", "skills", "car-audit"],
  gemini: [".gemini", "skills", "car-audit"],
  claude: [".claude", "skills", "car-audit"],
  codex: [".codex", "skills", "car-audit"],
  cursor: [".cursor", "skills", "car-audit"]
};

const DETECT_TARGET_ORDER = ["claude", "cursor", "gemini", "codex", "antigravity"];

const PILLAR_ORDER = [
  "technology",
  "business-and-finance",
  "operations-and-logistics",
  "knowledge-and-communication",
  "creative-and-media",
  "health-and-lifestyle",
  "physical-world"
];

const LINE_CAPS = {
  "SKILL.md": 95,
  "modes/audit-pipeline.md": 170,
  "core/report-spec.md": 160,
  "modes/apply-mode.md": 90,
  "modes/retro-mode.md": 120,
  "catalogs/stress-scenarios.md": 160
};

const MANDATORY_LEAF_HEADINGS = [
  "## Map",
  "## Simulate",
  "## Line-Level & Implementation Checks",
  "## Typical Failures",
  "## Edge Cases",
  "## Personas",
  "## Learned Edge Cases"
];

const SECRET_PATTERNS = [
  { name: "GitHub classic PAT", regex: /ghp_[A-Za-z0-9]{20,}/g },
  { name: "GitHub OAuth token", regex: /gho_[A-Za-z0-9]{20,}/g },
  { name: "GitHub fine-grained PAT", regex: /github_pat_[A-Za-z0-9_]{20,}/g },
  { name: "API secret key (sk-)", regex: /sk-[A-Za-z0-9_-]{20,}/g },
  { name: "AWS access key", regex: /AKIA[0-9A-Z]{16}/g },
  { name: "Google API key", regex: /AIza[0-9A-Za-z_-]{35}/g },
  { name: "Slack token", regex: /xox[baprs]-[0-9A-Za-z-]{10,}/g },
  { name: "npm token", regex: /npm_[A-Za-z0-9]{20,}/g },
  { name: "Private key block", regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g },
  { name: "Bearer token", regex: /Bearer [A-Za-z0-9._-]{20,}/g }
];

const URL_REGEX = /https?:\/\/[^\]\s)>"'`]+/gi;

const URL_ALLOWLIST_PREFIXES = [
  "github.com/toroko0/car-audit",
  "raw.githubusercontent.com/toroko0/car-audit",
  "api.github.com/repos/toroko0/car-audit",
  "toroko0.github.io/car-audit"
];

const NON_MOBILE_FORBIDDEN_TOKENS = [
  "@Composable",
  "Jetpack Compose",
  "LazyColumn",
  "AndroidManifest.xml",
  "WorkManager",
  "FileProvider",
  "PendingIntent",
  "WebViewClient",
  "SharedPreferences",
  "RecyclerView",
  "RemoteViews",
  "Jetpack Glance",
  "PdfRenderer",
  "ContentProvider.onCreate",
  "OkHttp",
  "UIViewController"
];

const INFRA_FORBIDDEN_TOKENS = [
  "@Composable",
  "Jetpack Compose",
  "LazyColumn",
  "RecyclerView",
  "WorkManager",
  "FileProvider",
  "PendingIntent",
  "WebViewClient",
  "SharedPreferences",
  "RemoteViews"
];

function countLines(text) {
  const normalized = text.replace(/\r\n/g, "\n");
  const trimmed = normalized.endsWith("\n") ? normalized.slice(0, -1) : normalized;
  return trimmed === "" ? 0 : trimmed.split("\n").length;
}

function stripQuotes(val) {
  const s = val.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { ok: false, error: "Missing opening YAML frontmatter '---'", frontmatter: {}, body: normalized };
  }
  const endIdx = normalized.indexOf("\n---\n", 4);
  const endEofIdx = endIdx === -1 && normalized.endsWith("\n---") ? normalized.length - 4 : -1;
  const closeIdx = endIdx !== -1 ? endIdx : endEofIdx;
  if (closeIdx === -1) {
    return { ok: false, error: "Missing closing YAML frontmatter '---'", frontmatter: {}, body: normalized };
  }

  const rawYaml = normalized.slice(4, closeIdx);
  const body = endIdx !== -1 ? normalized.slice(closeIdx + 5) : "";
  const lines = rawYaml.split("\n");
  const data = {};
  let currentArrayKey = null;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    if (currentArrayKey && /^-\s+/.test(trimmed)) {
      data[currentArrayKey].push(stripQuotes(trimmed.replace(/^-\s+/, "")));
      continue;
    }
    currentArrayKey = null;

    const colonIdx = rawLine.indexOf(":");
    if (colonIdx === -1) continue;
    const key = rawLine.slice(0, colonIdx).trim();
    const val = rawLine.slice(colonIdx + 1).trim();

    if (val === "") {
      data[key] = [];
      currentArrayKey = key;
    } else if (val.startsWith("[") && val.endsWith("]")) {
      const inner = val.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(",").map((item) => stripQuotes(item)).filter(Boolean)
        : [];
    } else {
      data[key] = stripQuotes(val);
    }
  }

  return { ok: true, frontmatter: data, body };
}

function walkFiles(dirAbs, baseAbs = dirAbs, out = []) {
  if (!fs.existsSync(dirAbs)) return out;
  const entries = fs.readdirSync(dirAbs, { withFileTypes: true });
  entries.sort((a, b) => asciiCompare(a.name, b.name));
  for (const entry of entries) {
    const full = path.join(dirAbs, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, baseAbs, out);
    } else if (entry.isFile()) {
      out.push({ abs: full, rel: toPosix(path.relative(baseAbs, full)) });
    }
  }
  return out;
}

function parseArgs(argv) {
  const valueFlags = new Set([
    "--target",
    "--dir",
    "--pillars",
    "--skill-dir",
    "--pillar",
    "--file",
    "--base",
    "--cwd",
    "--input",
    "--out",
    "--max-leaves",
    "--workspace"
  ]);
  const boolFlags = new Set([
    "--all",
    "--staged",
    "--prompt",
    "--force",
    "--check",
    "--json",
    "--help",
    "-h",
    "--version",
    "-v"
  ]);
  const flags = {};
  const positionals = [];

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith("-")) {
      const eqIdx = arg.indexOf("=");
      if (eqIdx !== -1) {
        const key = arg.slice(0, eqIdx);
        const val = arg.slice(eqIdx + 1);
        if (!valueFlags.has(key)) {
          throw new Error(`Unknown flag: ${key}`);
        }
        flags[key.slice(2)] = val;
      } else if (boolFlags.has(arg)) {
        const key = arg === "-h" ? "help" : arg === "-v" ? "version" : arg.slice(2);
        flags[key] = true;
      } else if (valueFlags.has(arg)) {
        if (i + 1 >= argv.length) {
          throw new Error(`Missing value for flag: ${arg}`);
        }
        flags[arg.slice(2)] = argv[++i];
      } else {
        throw new Error(`Unknown flag: ${arg}`);
      }
    } else {
      positionals.push(arg);
    }
  }

  return { command: positionals[0] || "help", args: positionals.slice(1), flags };
}

function resolveSkillDir(flags) {
  return flags["skill-dir"] ? path.resolve(flags["skill-dir"]) : DEFAULT_SKILL_DIR;
}

function isAllowlistedUrl(rawUrl) {
  const withoutScheme = rawUrl.replace(/^https?:\/\//i, "");
  const clean = withoutScheme.replace(/[.,;:!?]+$/, "");
  const lower = clean.toLowerCase();
  for (const prefix of URL_ALLOWLIST_PREFIXES) {
    if (
      lower === prefix ||
      lower.startsWith(prefix + "/") ||
      lower.startsWith(prefix + "?") ||
      lower.startsWith(prefix + "#")
    ) {
      return true;
    }
  }
  const hostPort = lower.split(/[/?#]/)[0];
  const host = hostPort.split(":")[0];
  return host === "example.com" || host.endsWith(".example.com") || host === "localhost";
}

function extractRouterTitle(content, fallbackSlug) {
  const normalized = content.replace(/\r\n/g, "\n");
  const match = normalized.match(/^#\s+(.+)$/m);
  if (!match) return titleCase(fallbackSlug);
  return match[1].replace(/\s+Playbook Router\s*$/i, "").trim() || titleCase(fallbackSlug);
}

function extractLeafMetadata(relPath, content) {
  const parsed = parseFrontmatter(content);
  const fm = parsed.frontmatter || {};
  const body = parsed.body || content.replace(/\r\n/g, "\n");
  const slug = path.posix.basename(relPath, ".md");
  const titleMatch = body.match(/^#\s+Domain Playbook:\s*(.+)$/m) || body.match(/^#\s+(.+)$/m);
  const coversMatch = body.match(/^\*Covers:\s*(.+?)\*\s*$/m);

  const parts = relPath.split("/");
  const pillar = typeof fm.pillar === "string" && fm.pillar ? fm.pillar : (parts[1] || "");
  const subdomain = typeof fm.subdomain === "string" && fm.subdomain ? fm.subdomain : (parts[2] || "");
  const id = typeof fm.id === "string" && fm.id ? fm.id : parts.slice(1).join("/").replace(/\.md$/, "");
  const tags = Array.isArray(fm.tags) ? fm.tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean) : [];
  const fileTypes = Array.isArray(fm.file_types)
    ? fm.file_types.map((ft) => String(ft).trim()).filter(Boolean)
    : [];

  return {
    id,
    path: relPath,
    pillar,
    subdomain,
    title: titleMatch ? titleMatch[1].trim() : titleCase(slug),
    covers: coversMatch ? coversMatch[1].trim() : "",
    tags,
    file_types: fileTypes
  };
}

function listOverlayIds(skillDir) {
  const overlaysDir = path.join(skillDir, "overlays");
  if (!fs.existsSync(overlaysDir)) {
    return OVERLAY_SPECS.map((o) => o.id);
  }
  const canonicalOrder = OVERLAY_SPECS.map((o) => o.id);
  const found = fs
    .readdirSync(overlaysDir, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.endsWith(".md"))
    .map((d) => d.name.replace(/\.md$/, ""));

  if (found.length === 0) {
    return OVERLAY_SPECS.map((o) => o.id);
  }
  return found.sort((a, b) => {
    const ia = canonicalOrder.indexOf(a);
    const ib = canonicalOrder.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return asciiCompare(a, b);
  });
}

function toCompactTuple(leaf) {
  return leaf.file_types && leaf.file_types.length > 0
    ? [leaf.id, leaf.tags, leaf.file_types]
    : [leaf.id, leaf.tags];
}

function buildIndexData(skillDir) {
  const playbooksDir = path.join(skillDir, "playbooks");
  if (!fs.existsSync(playbooksDir)) {
    throw new Error(`Playbooks directory not found: ${playbooksDir}`);
  }

  const allFiles = walkFiles(playbooksDir, skillDir).filter((f) => f.rel.endsWith(".md"));
  const routers = [];
  const leaves = [];

  for (const file of allFiles) {
    const base = path.posix.basename(file.rel);
    if (base === "_index.md") {
      routers.push(file.rel);
    } else if (base !== "_first-principles-fallback.md") {
      const content = fs.readFileSync(file.abs, "utf8");
      leaves.push(extractLeafMetadata(file.rel, content));
    }
  }

  routers.sort(asciiCompare);
  leaves.sort((a, b) => asciiCompare(a.path, b.path));

  const pillarDirs = fs
    .readdirSync(playbooksDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort((a, b) => {
      const ia = PILLAR_ORDER.indexOf(a);
      const ib = PILLAR_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return asciiCompare(a, b);
    });

  const pillars = [];
  let subdomainTotal = 0;

  for (const pillarId of pillarDirs) {
    const pillarAbs = path.join(playbooksDir, pillarId);
    const pillarIndexRel = `playbooks/${pillarId}/_index.md`;
    const pillarIndexAbs = path.join(skillDir, pillarIndexRel);
    const pillarTitle = fs.existsSync(pillarIndexAbs)
      ? extractRouterTitle(fs.readFileSync(pillarIndexAbs, "utf8"), pillarId)
      : titleCase(pillarId);

    const subDirs = fs
      .readdirSync(pillarAbs, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort(asciiCompare);

    const subdomains = subDirs.map((subId) => {
      const subIndexRel = `playbooks/${pillarId}/${subId}/_index.md`;
      const subIndexAbs = path.join(skillDir, subIndexRel);
      const subTitle = fs.existsSync(subIndexAbs)
        ? extractRouterTitle(fs.readFileSync(subIndexAbs, "utf8"), subId)
        : titleCase(subId);
      const prefix = `playbooks/${pillarId}/${subId}/`;
      const leafCount = leaves.filter((l) => l.path.startsWith(prefix)).length;
      return { id: subId, title: subTitle, index: subIndexRel, leaf_count: leafCount };
    });

    subdomainTotal += subdomains.length;
    const pillarLeafCount = leaves.filter((l) => l.path.startsWith(`playbooks/${pillarId}/`)).length;

    pillars.push({
      id: pillarId,
      title: pillarTitle,
      index: pillarIndexRel,
      leaf_count: pillarLeafCount,
      subdomains
    });
  }

  const overlayIds = listOverlayIds(skillDir);

  const treeObj = {
    schema_version: PKG_VERSION,
    repo: REPO,
    skill_root: "skill",
    fallback: "playbooks/_first-principles-fallback.md",
    counts: {
      pillars: pillars.length,
      subdomains: subdomainTotal,
      routers: routers.length,
      leaves: leaves.length
    },
    overlays: overlayIds.map((id) => `overlays/${id}.md`),
    pillars,
    routers,
    leaves
  };

  const llmsLines = [
    "# CAR Audit (Critique-Audit-Refine)",
    "",
    "> Adversarial pre-execution auditing skill and 7-pillar Universal Life & Systems Atlas for plans, code, specs, businesses, operations, creative works, health routines, and physical spaces.",
    "",
    `- Compact Tech Router: ${RAW_BASE}/routing-tech.json`,
    `- Compact Full Router: ${RAW_BASE}/routing-map.json`,
    `- Fast JSON Index: ${RAW_BASE}/tree.json`,
    `- Entry Skill: ${RAW_BASE}/SKILL.md`,
    `- First-Principles Fallback: ${RAW_BASE}/playbooks/_first-principles-fallback.md`,
    `- Counts: ${pillars.length} pillars, ${subdomainTotal} subdomains, ${routers.length} routers, ${leaves.length} leaf playbooks, ${overlayIds.length} risk overlays`,
    "",
    "## Core Skill Docs",
    "",
    `- [SKILL.md](${RAW_BASE}/SKILL.md): Entry router, core guardrails, mode router, and 7-pillar table`,
    `- [audit-pipeline.md](${RAW_BASE}/modes/audit-pipeline.md): 6-step Map-Simulate-Audit-Report execution pipeline`,
    `- [apply-mode.md](${RAW_BASE}/modes/apply-mode.md): Targeted patching mode for approved C/A/R IDs`,
    `- [retro-mode.md](${RAW_BASE}/modes/retro-mode.md): Retrospective learning, privacy gate, and conflict-free upstream contribution`,
    `- [report-spec.md](${RAW_BASE}/core/report-spec.md): Standard audit report structure, rubrics, JSON/SARIF output, and self-check`,
    `- [stress-scenarios.md](${RAW_BASE}/catalogs/stress-scenarios.md): Cross-domain failure stress scenario catalog`,
    "",
    "## Risk Overlays",
    ""
  ];

  for (const oid of overlayIds) {
    llmsLines.push(`- [overlays/${oid}.md](${RAW_BASE}/overlays/${oid}.md)`);
  }

  llmsLines.push("", "## Macro-Pillars", "");

  for (const p of pillars) {
    const subList = p.subdomains.map((s) => s.id).join(", ");
    llmsLines.push(`- [${p.title}](${RAW_BASE}/${p.index}): ${p.leaf_count} leaf playbooks across ${subList}`);
  }

  llmsLines.push("", "## Playbook Catalog", "");

  for (const p of pillars) {
    llmsLines.push(`### ${p.title} (\`${p.id}\`)`, "");
    const pLeaves = leaves.filter((l) => l.pillar === p.id);
    for (const l of pLeaves) {
      const desc = l.covers ? `: ${l.covers}` : "";
      llmsLines.push(`- [${l.title}](${RAW_BASE}/${l.path})${desc}`);
    }
    llmsLines.push("");
  }

  const routingMapObj = {
    v: 2,
    fmt: ["id", "tags", "file_types"],
    counts: treeObj.counts,
    overlays: overlayIds,
    leaves: leaves.map(toCompactTuple)
  };

  const techPillar = pillars.find((p) => p.id === "technology");
  const techLeaves = leaves.filter((l) => l.pillar === "technology");
  const techRouters = routers.filter((r) => r.startsWith("playbooks/technology/"));
  const routingTechObj = {
    v: 2,
    fmt: ["id", "tags", "file_types"],
    counts: {
      pillars: techPillar ? 1 : 0,
      subdomains: techPillar ? techPillar.subdomains.length : 0,
      routers: techRouters.length,
      leaves: techLeaves.length
    },
    overlays: overlayIds,
    leaves: techLeaves.map(toCompactTuple)
  };

  const treeJson = JSON.stringify(treeObj, null, 2) + "\n";
  const routingMapJson = JSON.stringify(routingMapObj) + "\n";
  const routingTechJson = JSON.stringify(routingTechObj) + "\n";
  const llmsTxt = llmsLines.join("\n").replace(/\n+$/, "\n");

  return {
    treeObj,
    treeJson,
    routingMapObj,
    routingMapJson,
    routingTechObj,
    routingTechJson,
    llmsTxt
  };
}

function canonicalize(value) {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value && typeof value === "object") {
    const sorted = {};
    for (const key of Object.keys(value).sort(asciiCompare)) {
      if (key === "generated_at" || key === "generatedAt") continue;
      sorted[key] = canonicalize(value[key]);
    }
    return sorted;
  }
  return value;
}

function diffTreeObjects(actual, expected) {
  const diffs = [];
  if (JSON.stringify(actual.counts) !== JSON.stringify(expected.counts)) {
    diffs.push(`counts mismatch: actual=${JSON.stringify(actual.counts)} expected=${JSON.stringify(expected.counts)}`);
  }
  const actualRouters = new Set(Array.isArray(actual.routers) ? actual.routers : []);
  const expectedRouters = new Set(expected.routers);
  for (const r of expectedRouters) if (!actualRouters.has(r)) diffs.push(`missing router in tree.json: ${r}`);
  for (const r of actualRouters) if (!expectedRouters.has(r)) diffs.push(`stale router in tree.json: ${r}`);

  const actualLeaves = new Map((Array.isArray(actual.leaves) ? actual.leaves : []).map((l) => [l.path, l]));
  const expectedLeaves = new Map(expected.leaves.map((l) => [l.path, l]));
  for (const [p, expLeaf] of expectedLeaves) {
    const actLeaf = actualLeaves.get(p);
    if (!actLeaf) {
      diffs.push(`missing leaf in tree.json: ${p}`);
    } else if (JSON.stringify(canonicalize(actLeaf)) !== JSON.stringify(canonicalize(expLeaf))) {
      diffs.push(`changed leaf metadata in tree.json: ${p}`);
    }
  }
  for (const p of actualLeaves.keys()) {
    if (!expectedLeaves.has(p)) diffs.push(`stale leaf in tree.json: ${p}`);
  }
  if (diffs.length === 0) {
    diffs.push("top-level schema or pillar metadata differs from live tree");
  }
  return diffs.slice(0, 25);
}

function cmdIndex(flags) {
  const skillDir = resolveSkillDir(flags);
  const rootDir = path.dirname(skillDir);
  const treePath = path.join(skillDir, "tree.json");
  const routingMapPath = path.join(skillDir, "routing-map.json");
  const routingTechPath = path.join(skillDir, "routing-tech.json");
  const llmsPath = path.join(rootDir, "llms.txt");
  const docsDir = path.join(rootDir, "docs");
  const docsTreePath = path.join(docsDir, "tree.json");
  const {
    treeObj,
    treeJson,
    routingMapObj,
    routingMapJson,
    routingTechObj,
    routingTechJson,
    llmsTxt
  } = buildIndexData(skillDir);

  if (flags.check) {
    const errors = [];
    if (!fs.existsSync(treePath)) {
      errors.push(`Missing ${toPosix(path.relative(REPO_ROOT, treePath) || treePath)}`);
    } else {
      try {
        const parsed = JSON.parse(fs.readFileSync(treePath, "utf8"));
        if (JSON.stringify(canonicalize(parsed)) !== JSON.stringify(canonicalize(treeObj))) {
          errors.push("skill/tree.json is out of sync with live playbooks:");
          for (const d of diffTreeObjects(parsed, treeObj)) {
            errors.push(`  - ${d}`);
          }
        }
      } catch (err) {
        errors.push(`Invalid JSON in skill/tree.json: ${err.message}`);
      }
    }

    if (!fs.existsSync(routingMapPath)) {
      errors.push(`Missing ${toPosix(path.relative(REPO_ROOT, routingMapPath) || routingMapPath)}`);
    } else {
      try {
        const parsedMap = JSON.parse(fs.readFileSync(routingMapPath, "utf8"));
        if (JSON.stringify(canonicalize(parsedMap)) !== JSON.stringify(canonicalize(routingMapObj))) {
          errors.push("skill/routing-map.json is out of sync with live playbooks.");
        }
      } catch (err) {
        errors.push(`Invalid JSON in skill/routing-map.json: ${err.message}`);
      }
    }

    if (!fs.existsSync(routingTechPath)) {
      errors.push(`Missing ${toPosix(path.relative(REPO_ROOT, routingTechPath) || routingTechPath)}`);
    } else {
      try {
        const parsedTech = JSON.parse(fs.readFileSync(routingTechPath, "utf8"));
        if (JSON.stringify(canonicalize(parsedTech)) !== JSON.stringify(canonicalize(routingTechObj))) {
          errors.push("skill/routing-tech.json is out of sync with live playbooks.");
        }
      } catch (err) {
        errors.push(`Invalid JSON in skill/routing-tech.json: ${err.message}`);
      }
    }

    if (fs.existsSync(docsDir)) {
      if (!fs.existsSync(docsTreePath)) {
        errors.push(`Missing ${toPosix(path.relative(REPO_ROOT, docsTreePath) || docsTreePath)}`);
      } else {
        try {
          const parsedDocsTree = JSON.parse(fs.readFileSync(docsTreePath, "utf8"));
          if (JSON.stringify(canonicalize(parsedDocsTree)) !== JSON.stringify(canonicalize(treeObj))) {
            errors.push("docs/tree.json is out of sync with live playbooks:");
            for (const d of diffTreeObjects(parsedDocsTree, treeObj)) {
              errors.push(`  - ${d}`);
            }
          }
        } catch (err) {
          errors.push(`Invalid JSON in docs/tree.json: ${err.message}`);
        }
      }
    }

    if (!fs.existsSync(llmsPath)) {
      errors.push(`Missing ${toPosix(path.relative(REPO_ROOT, llmsPath) || llmsPath)}`);
    } else {
      const actualLines = fs.readFileSync(llmsPath, "utf8").replace(/\r\n/g, "\n").trimEnd().split("\n");
      const expectedLines = llmsTxt.trimEnd().split("\n");
      const maxLen = Math.max(actualLines.length, expectedLines.length);
      const lineDiffs = [];
      for (let i = 0; i < maxLen; i++) {
        if (actualLines[i] !== expectedLines[i]) {
          lineDiffs.push(
            `  L${i + 1}: actual=${JSON.stringify(actualLines[i] ?? "<EOF>")} expected=${JSON.stringify(expectedLines[i] ?? "<EOF>")}`
          );
          if (lineDiffs.length >= 15) break;
        }
      }
      if (lineDiffs.length > 0) {
        errors.push("llms.txt is out of sync with live playbooks:", ...lineDiffs);
      }
    }

    if (errors.length > 0) {
      console.error("FAIL index --check:");
      for (const e of errors) console.error(e);
      process.exit(1);
    }
    console.log(
      `PASS index --check: ${treeObj.counts.pillars} pillars, ${treeObj.counts.subdomains} subdomains, ${treeObj.counts.routers} routers, ${treeObj.counts.leaves} leaves match.`
    );
    return;
  }

  fs.writeFileSync(treePath, treeJson, "utf8");
  fs.writeFileSync(routingMapPath, routingMapJson, "utf8");
  fs.writeFileSync(routingTechPath, routingTechJson, "utf8");
  fs.writeFileSync(llmsPath, llmsTxt, "utf8");
  if (fs.existsSync(docsDir)) {
    fs.writeFileSync(docsTreePath, treeJson, "utf8");
  }
  console.log(
    `Generated ${treePath}, ${routingMapPath}, ${routingTechPath}, ${llmsPath}${fs.existsSync(docsDir) ? `, and ${docsTreePath}` : ""}`
  );
  console.log(
    `Counts: ${treeObj.counts.pillars} pillars, ${treeObj.counts.subdomains} subdomains, ${treeObj.counts.routers} routers, ${treeObj.counts.leaves} leaves`
  );
}

function countBulletsInSection(content, sectionHeadingRegex) {
  const normalized = content.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  let inSection = false;
  let bullets = 0;
  for (const line of lines) {
    if (/^##\s+/.test(line)) {
      if (inSection) break;
      if (sectionHeadingRegex.test(line)) inSection = true;
      continue;
    }
    if (inSection && /^\s*[-*]\s+/.test(line)) {
      bullets++;
    }
  }
  return bullets;
}

function countCandidateEntries(content) {
  const normalized = content.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  let inFence = false;
  let inExcludedSection = false;
  let count = 0;

  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    if (/^##\s+/.test(line)) {
      inExcludedSection = /^##\s+(?:format|template|how to|rules|legend)/i.test(line.trim());
      continue;
    }
    if (inExcludedSection) continue;
    if (
      /^\|\s*CR-\d+\s*\|/i.test(line.trim()) ||
      /^###\s+CR-\d+\b/i.test(line) ||
      /^\s*(?:[-*]|\d+\.)\s+(?:\*\*)?CR-\d+\b/i.test(line)
    ) {
      count++;
    }
  }
  return count;
}

const ALLOWED_SOURCE_CONTEXT_PAREN = new Set([
  "macOS",
  "SaaS",
  "GraphQL",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Kubernetes",
  "Terraform",
  "Docker",
  "Android",
  "Linux",
  "Windows"
]);

function checkSourceContextPrivacy(sourceCtx, label) {
  const errors = [];
  if (!sourceCtx) return errors;

  for (const { name, regex } of SECRET_PATTERNS) {
    regex.lastIndex = 0;
    if (regex.test(sourceCtx)) {
      errors.push(`${label}: Source Context contains potential secret (${name})`);
    }
  }

  const parenMatch = sourceCtx.match(/\(([A-Z][^)]{1,})\)/);
  if (parenMatch && !ALLOWED_SOURCE_CONTEXT_PAREN.has(parenMatch[1].trim())) {
    errors.push(
      `${label}: Source Context '${sourceCtx}' appears to contain a non-generic project name '(${parenMatch[1].trim()})'`
    );
  }
  if (
    /\b[a-z0-9-]+\.(?:com|io|org|net|dev|ai|app|co|xyz|internal|local|corp|lan)\b/i.test(sourceCtx) &&
    !/\bexample\.com\b/i.test(sourceCtx)
  ) {
    errors.push(`${label}: Source Context '${sourceCtx}' contains a non-generic domain`);
  }
  if (/\b(?:\d{1,3}\.){3}\d{1,3}\b/.test(sourceCtx)) {
    errors.push(`${label}: Source Context '${sourceCtx}' contains an IPv4 address`);
  }
  if (
    /\b[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\b/.test(sourceCtx) &&
    !/^(?:iOS|Android|Web|CI|CD|UI|UX|API|CLI)\//i.test(sourceCtx)
  ) {
    errors.push(`${label}: Source Context '${sourceCtx}' appears to contain a repo or path`);
  }
  return errors;
}

function checkCandidateSourceContexts(content) {
  const errors = [];
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  let sourceColIdx = -1;
  let sawTableHeader = false;
  let sawCandidateRow = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("|")) continue;
    const cells = trimmed.split("|").slice(1, -1).map((c) => c.trim());
    if (cells.length === 0) continue;

    if (sourceColIdx === -1) {
      if (/^ID$/i.test(cells[0] || "")) sawTableHeader = true;
      const idx = cells.findIndex((c) => /^source context$/i.test(c));
      if (idx !== -1) sourceColIdx = idx;
      continue;
    }

    if (cells.every((c) => /^:?-+:?$/.test(c))) continue;
    if (!/^CR-\d+$/i.test(cells[0] || "")) continue;
    sawCandidateRow = true;

    const sourceCtx = cells[sourceColIdx] || "";
    errors.push(...checkSourceContextPrivacy(sourceCtx, `evolution/candidate-rules.md (${cells[0]})`));
  }

  if ((sawTableHeader || sawCandidateRow) && sourceColIdx === -1) {
    errors.push("evolution/candidate-rules.md: missing required 'Source Context' table column");
  }
  return errors;
}

function tokenizeRuleWords(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[`*_~()[\]{}.,;:!?/\\|+"'-]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function jaccardSimilarity(tokensA, tokensB) {
  const setA = new Set(tokensA);
  const setB = new Set(tokensB);
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const t of setA) {
    if (setB.has(t)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function findForbiddenToken(content, token) {
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const startsWord = /^[A-Za-z0-9]/.test(token);
  const endsWord = /[A-Za-z0-9]$/.test(token);
  const prefix = startsWord ? "(?:^|[^A-Za-z0-9_])" : "";
  const suffix = endsWord ? "(?:$|[^A-Za-z0-9_])" : "";
  const re = new RegExp(`${prefix}${escaped}${suffix}`);
  return re.test(content);
}

function checkLeafDomainLeakage(relPath, content) {
  const errors = [];
  const parts = relPath.split("/");
  const pillar = parts[1] || "";

  const isNonMobileTechScope =
    /^playbooks\/technology\/software\/(?:frontend|backend|data)\//.test(relPath);
  const isNonTechPillar = pillar !== "" && pillar !== "technology";
  const isInfraScope = /^playbooks\/technology\/software\/infra-and-sre\//.test(relPath);

  let forbiddenList = null;
  if (isNonMobileTechScope || isNonTechPillar) {
    forbiddenList = NON_MOBILE_FORBIDDEN_TOKENS;
  } else if (isInfraScope) {
    forbiddenList = INFRA_FORBIDDEN_TOKENS;
  }

  if (forbiddenList) {
    for (const token of forbiddenList) {
      if (findForbiddenToken(content, token)) {
        errors.push(`${relPath}: domain leakage — forbidden mobile token '${token}'`);
      }
    }
  }
  return errors;
}

function checkLeafNearDuplicates(relPath, content) {
  const errors = [];
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  let section = "";
  const typicalTitles = [];
  const learnedBullets = [];

  for (const line of lines) {
    if (/^##\s+/.test(line)) {
      section = line.trim();
      continue;
    }
    if (section === "## Typical Failures" && line.trim().startsWith("|")) {
      const cells = line.trim().split("|").slice(1, -1).map((c) => c.trim());
      if (cells[0] && !/^anti-pattern$/i.test(cells[0]) && !/^:?-+:?$/.test(cells[0])) {
        typicalTitles.push({ raw: cells[0], tokens: tokenizeRuleWords(cells[0]) });
      }
    } else if (section === "## Learned Edge Cases" && /^\s*[-*]\s+/.test(line)) {
      const text = line.replace(/^\s*[-*]\s+/, "").trim();
      const boldMatch = text.match(/^\*\*(.+?)\*\*/);
      const header = boldMatch ? boldMatch[1] : text.split(":")[0];
      learnedBullets.push({ raw: header.trim(), tokens: tokenizeRuleWords(header) });
    }
  }

  for (let i = 0; i < learnedBullets.length; i++) {
    const cur = learnedBullets[i];
    if (cur.tokens.length < 3) continue;

    for (let j = 0; j < i; j++) {
      const prev = learnedBullets[j];
      if (prev.tokens.length < 3) continue;
      const sim = jaccardSimilarity(cur.tokens, prev.tokens);
      if (sim >= 0.75) {
        errors.push(
          `${relPath}: near-duplicate rule in ## Learned Edge Cases ('${cur.raw}' overlaps '${prev.raw}', Jaccard=${sim.toFixed(2)})`
        );
      }
    }

    for (const typ of typicalTitles) {
      if (typ.tokens.length < 3) continue;
      const sim = jaccardSimilarity(cur.tokens, typ.tokens);
      if (sim >= 0.75) {
        errors.push(
          `${relPath}: near-duplicate rule in ## Learned Edge Cases ('${cur.raw}' duplicates ## Typical Failures '${typ.raw}', Jaccard=${sim.toFixed(2)})`
        );
      }
    }
  }

  return errors;
}

function cmdLint(flags) {
  const skillDir = resolveSkillDir(flags);
  if (!fs.existsSync(skillDir)) {
    console.error(`Skill directory not found: ${skillDir}`);
    process.exit(1);
  }

  const errors = [];
  const allFiles = walkFiles(skillDir, skillDir);
  const mdFiles = allFiles.filter((f) => f.rel.endsWith(".md"));
  const fileSet = new Set(allFiles.map((f) => f.rel));

  for (const [rel, cap] of Object.entries(LINE_CAPS)) {
    const abs = path.join(skillDir, rel);
    if (!fs.existsSync(abs)) {
      errors.push(`Missing core file: ${rel}`);
      continue;
    }
    const content = fs.readFileSync(abs, "utf8");
    const lines = countLines(content);
    if (lines > cap) {
      errors.push(`${rel}: ${lines} lines exceeds cap <= ${cap}`);
    }
    if (rel === "SKILL.md") {
      const parsed = parseFrontmatter(content);
      if (!parsed.ok) {
        errors.push(`SKILL.md: ${parsed.error}`);
      } else {
        if (!parsed.frontmatter.name || typeof parsed.frontmatter.name !== "string") {
          errors.push("SKILL.md: frontmatter missing 'name'");
        }
        if (!parsed.frontmatter.description || typeof parsed.frontmatter.description !== "string") {
          errors.push("SKILL.md: frontmatter missing 'description'");
        }
      }
    }
  }

  const candRel = "evolution/candidate-rules.md";
  const candAbs = path.join(skillDir, candRel);
  if (fs.existsSync(candAbs)) {
    const candContent = fs.readFileSync(candAbs, "utf8");
    const candCount = countCandidateEntries(candContent);
    if (candCount > 30) {
      errors.push(`${candRel}: ${candCount} entries exceeds cap <= 30`);
    }
    errors.push(...checkCandidateSourceContexts(candContent));
  }

  // Validate overlays/*.md
  for (const overlayFile of mdFiles.filter((f) => f.rel.startsWith("overlays/"))) {
    const content = fs.readFileSync(overlayFile.abs, "utf8");
    const lines = countLines(content);
    if (lines > 35) {
      errors.push(`${overlayFile.rel}: ${lines} lines exceeds overlay cap <= 35`);
    }
    if (!/^#\s+\S+/m.test(content.replace(/\r\n/g, "\n"))) {
      errors.push(`${overlayFile.rel}: missing top-level '# ' heading`);
    }
  }

  // Validate evolution/candidates/*.md (excluding README.md)
  for (const candDropIn of mdFiles.filter(
    (f) =>
      f.rel.startsWith("evolution/candidates/") &&
      path.posix.basename(f.rel).toLowerCase() !== "readme.md"
  )) {
    const content = fs.readFileSync(candDropIn.abs, "utf8").replace(/\r\n/g, "\n");
    if (!/^\s*(?:[-*]\s*)?\*{0,2}Target\*{0,2}:\s*\S+/im.test(content)) {
      errors.push(`${candDropIn.rel}: missing required 'Target:' line`);
    }
    if (!/^\s*(?:[-*]\s*)?\*{0,2}Rule\*{0,2}:\s*\S+/im.test(content)) {
      errors.push(`${candDropIn.rel}: missing required 'Rule:' line`);
    }
    const srcLine = content.match(/^\s*(?:[-*]\s*)?\*{0,2}Source Context\*{0,2}:\s*(.+)$/im);
    if (srcLine) {
      errors.push(...checkSourceContextPrivacy(srcLine[1].trim(), candDropIn.rel));
    }
    const bodyWithoutTarget = content
      .split("\n")
      .filter((line) => !/^\s*(?:[-*]\s*)?\*{0,2}Target\*{0,2}:\s*/i.test(line))
      .join("\n");
    if (
      /\b[a-z0-9-]+\.(?:com|io|org|net|dev|ai|app|co|xyz|internal|local|corp|lan)\b/i.test(bodyWithoutTarget) &&
      !/\bexample\.com\b/i.test(bodyWithoutTarget)
    ) {
      errors.push(`${candDropIn.rel}: candidate body contains a non-generic domain`);
    }
    if (/\b(?:\d{1,3}\.){3}\d{1,3}\b/.test(bodyWithoutTarget)) {
      errors.push(`${candDropIn.rel}: candidate body contains an IPv4 address`);
    }
  }

  const seenLeafIds = new Map();
  const playbooksAbs = path.join(skillDir, "playbooks");
  if (!fs.existsSync(playbooksAbs)) {
    errors.push("Missing playbooks/ directory");
  } else {
    function checkDirs(dirAbs) {
      const entries = fs.readdirSync(dirAbs, { withFileTypes: true });
      const relDir = toPosix(path.relative(skillDir, dirAbs));
      if (relDir !== "playbooks") {
        const indexAbs = path.join(dirAbs, "_index.md");
        if (!fs.existsSync(indexAbs)) {
          errors.push(`${relDir}: missing _index.md router`);
        } else {
          const indexContent = fs.readFileSync(indexAbs, "utf8");
          for (const entry of entries) {
            if (entry.isFile() && entry.name.endsWith(".md") && entry.name !== "_index.md") {
              const childRel = `${relDir}/${entry.name}`;
              if (!indexContent.includes("`" + childRel + "`")) {
                errors.push(`${relDir}/_index.md: orphan child file not referenced: \`${childRel}\``);
              }
            } else if (entry.isDirectory()) {
              const subIndexRel = `${relDir}/${entry.name}/_index.md`;
              if (!indexContent.includes("`" + subIndexRel + "`")) {
                errors.push(`${relDir}/_index.md: orphan child router not referenced: \`${subIndexRel}\``);
              }
            }
          }
        }
      }
      for (const entry of entries) {
        if (entry.isDirectory()) checkDirs(path.join(dirAbs, entry.name));
      }
    }
    checkDirs(playbooksAbs);

    const fallbackRel = "playbooks/_first-principles-fallback.md";
    if (!fileSet.has(fallbackRel)) {
      errors.push(`Missing ${fallbackRel}`);
    }

    for (const file of mdFiles.filter((f) => f.rel.startsWith("playbooks/"))) {
      const content = fs.readFileSync(file.abs, "utf8");
      const lines = countLines(content);
      const base = path.posix.basename(file.rel);

      if (base === "_index.md") {
        if (lines > 60) {
          errors.push(`${file.rel}: ${lines} lines exceeds _index.md cap <= 60`);
        }
        if (/^##\s+Learned Edge Cases\b/im.test(content)) {
          errors.push(`${file.rel}: _index.md MUST NOT contain '## Learned Edge Cases'`);
        }
        const linkRegex = /`(playbooks\/[^`\s]+\.md)`/g;
        let m;
        while ((m = linkRegex.exec(content)) !== null) {
          if (!fileSet.has(m[1])) {
            errors.push(`${file.rel}: broken router link \`${m[1]}\``);
          }
        }
      } else if (file.rel === fallbackRel) {
        if (lines > 250) {
          errors.push(`${file.rel}: ${lines} lines exceeds cap <= 250`);
        }
        if (!/^##\s+Learned Edge Cases\b/m.test(content.replace(/\r\n/g, "\n"))) {
          errors.push(`${file.rel}: missing '## Learned Edge Cases'`);
        } else {
          const bullets = countBulletsInSection(content, /^##\s+Learned Edge Cases\b/);
          if (bullets > 50) {
            errors.push(`${file.rel}: ## Learned Edge Cases has ${bullets} bullets (cap <= 50)`);
          }
        }
      } else {
        if (lines > 250) {
          errors.push(`${file.rel}: ${lines} lines exceeds leaf cap <= 250`);
        }
        const parsed = parseFrontmatter(content);
        const normalized = content.replace(/\r\n/g, "\n");
        if (!parsed.ok) {
          errors.push(`${file.rel}: ${parsed.error}`);
        } else {
          const fm = parsed.frontmatter;
          const parts = file.rel.split("/");
          const expectedId = file.rel.replace(/^playbooks\//, "").replace(/\.md$/, "");
          if (!fm.id || typeof fm.id !== "string") {
            errors.push(`${file.rel}: frontmatter missing 'id'`);
          } else {
            if (fm.id !== expectedId) {
              errors.push(`${file.rel}: frontmatter id '${fm.id}' does not match path '${expectedId}'`);
            }
            if (seenLeafIds.has(fm.id)) {
              errors.push(`${file.rel}: duplicate frontmatter id '${fm.id}' (already used in ${seenLeafIds.get(fm.id)})`);
            } else {
              seenLeafIds.set(fm.id, file.rel);
            }
          }
          if (!fm.pillar || typeof fm.pillar !== "string") errors.push(`${file.rel}: frontmatter missing 'pillar'`);
          if (!fm.subdomain || typeof fm.subdomain !== "string") {
            errors.push(`${file.rel}: frontmatter missing 'subdomain'`);
          } else {
            const pathSubdomain = parts[2];
            const pathLeafDir = parts.length > 4 ? parts[parts.length - 2] : parts[2];
            const nestedSubdomain = parts.length > 4 ? parts.slice(2, -1).join("/") : parts[2];
            if (fm.subdomain !== pathSubdomain && fm.subdomain !== pathLeafDir && fm.subdomain !== nestedSubdomain) {
              errors.push(`${file.rel}: frontmatter subdomain '${fm.subdomain}' does not match directory '${pathSubdomain}'`);
            }
          }
          if (!Array.isArray(fm.tags) || fm.tags.length !== 5) {
            errors.push(
              `${file.rel}: frontmatter 'tags' must have exactly 5 tags (found ${Array.isArray(fm.tags) ? fm.tags.length : 0})`
            );
          } else if (new Set(fm.tags.map((t) => String(t).trim().toLowerCase())).size !== 5) {
            errors.push(`${file.rel}: frontmatter 'tags' must contain 5 unique tags`);
          }
          if (!Array.isArray(fm.file_types)) {
            errors.push(`${file.rel}: frontmatter missing 'file_types' array (use [] if none)`);
          } else if (fm.file_types.some((ft) => typeof ft !== "string" || !ft.trim())) {
            errors.push(`${file.rel}: frontmatter 'file_types' must contain only non-empty strings`);
          } else if (fm.file_types.length > 0 && !/^##\s+Verification Commands\s*$/m.test(normalized)) {
            errors.push(
              `${file.rel}: missing mandatory heading '## Verification Commands' (required when file_types is non-empty)`
            );
          }
          const pathPillar = parts[1];
          if (fm.pillar && pathPillar && fm.pillar !== pathPillar) {
            errors.push(`${file.rel}: frontmatter pillar '${fm.pillar}' does not match directory '${pathPillar}'`);
          }
        }
        for (const h of MANDATORY_LEAF_HEADINGS) {
          const escaped = h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          if (!new RegExp(`^${escaped}\\s*$`, "m").test(normalized)) {
            errors.push(`${file.rel}: missing mandatory heading '${h}'`);
          }
        }
        const learnedBullets = countBulletsInSection(content, /^##\s+Learned Edge Cases\b/);
        if (learnedBullets > 50) {
          errors.push(`${file.rel}: ## Learned Edge Cases has ${learnedBullets} bullets (cap <= 50)`);
        }

        if (/Improper handling of .* configuration without defensive exception handling/i.test(normalized)) {
          errors.push(`${file.rel}: synthetic boilerplate rule detected`);
        }
        if (/^\s*-\s+\*\*\[?[^\]\n]+\]?\*\*:\s*-\s+\*\*/m.test(normalized)) {
          errors.push(`${file.rel}: malformed double-prefix bullet detected`);
        }
        if (learnedBullets > 1 && /\*No promoted rules yet\.\*/i.test(normalized)) {
          errors.push(`${file.rel}: stale '*No promoted rules yet.*' placeholder coexists with real rules`);
        }

        errors.push(...checkLeafDomainLeakage(file.rel, normalized));
        errors.push(...checkLeafNearDuplicates(file.rel, normalized));
      }
    }
  }

  const refRegex = /`((?:modes|core|catalogs|overlays|playbooks|evolution|examples)\/[a-zA-Z0-9_./-]+\.md)`/g;
  const urlRegex = new RegExp(URL_REGEX.source, URL_REGEX.flags);

  for (const file of mdFiles) {
    const content = fs.readFileSync(file.abs, "utf8");

    if (file.rel !== "evolution/changelog.md") {
      let refMatch;
      refRegex.lastIndex = 0;
      while ((refMatch = refRegex.exec(content)) !== null) {
        const target = refMatch[1];
        if (target.includes("<") || target.includes("*") || target.includes("..")) continue;
        if (!fileSet.has(target)) {
          errors.push(`${file.rel}: broken internal reference \`${target}\``);
        }
      }
    }

    for (const { name, regex } of SECRET_PATTERNS) {
      regex.lastIndex = 0;
      if (regex.test(content)) {
        errors.push(`${file.rel}: potential secret detected (${name})`);
      }
    }

    let urlMatch;
    urlRegex.lastIndex = 0;
    while ((urlMatch = urlRegex.exec(content)) !== null) {
      const url = urlMatch[0];
      if (!isAllowlistedUrl(url)) {
        errors.push(`${file.rel}: non-allowlisted URL: ${url}`);
      }
    }
  }

  if (errors.length > 0) {
    console.error(`FAIL lint (${errors.length} error${errors.length === 1 ? "" : "s"}):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`PASS lint: ${mdFiles.length} markdown files validated with 0 errors.`);
}

function loadTreeOrBuild(skillDir) {
  const treePath = path.join(skillDir, "tree.json");
  if (fs.existsSync(treePath)) {
    try {
      return JSON.parse(fs.readFileSync(treePath, "utf8"));
    } catch (_) {
      // Fall back to routing-map.json or live index build
    }
  }
  const routingMapPath = path.join(skillDir, "routing-map.json");
  if (fs.existsSync(routingMapPath)) {
    try {
      return JSON.parse(fs.readFileSync(routingMapPath, "utf8"));
    } catch (_) {
      // Fall back to live index build
    }
  }
  return buildIndexData(skillDir).treeObj;
}

function cmdSearch(args, flags) {
  const query = args.join(" ").trim();
  const fileFilter = flags.file ? flags.file.trim() : null;
  if (!query && !fileFilter) {
    console.error("Usage: car-audit search <query> [--file <path>] [--pillar <name>] [--json] [--skill-dir <path>]");
    process.exit(1);
  }
  const skillDir = resolveSkillDir(flags);
  const catalog = loadTreeOrBuild(skillDir);
  const leaves = normalizeRoutingLeaves(catalog);
  const terms = query ? query.toLowerCase().split(/\s+/).filter(Boolean) : [];
  const pillarFilter = flags.pillar ? flags.pillar.toLowerCase().trim() : null;

  const matches = [];
  for (const leaf of leaves) {
    if (pillarFilter && leaf.pillar.toLowerCase() !== pillarFilter) continue;

    let fileScore = 0;
    let matchedPatterns = [];
    if (fileFilter) {
      const fileMatch = matchLeafFileTypes(leaf, fileFilter);
      if (!fileMatch.matched) continue;
      fileScore = fileMatch.score;
      matchedPatterns = fileMatch.matchedPatterns;
    }

    if (terms.length > 0) {
      const haystack = [
        leaf.id,
        leaf.title,
        ...(leaf.tags || []),
        ...(leaf.file_types || []),
        leaf.covers || "",
        leaf.pillar,
        leaf.subdomain
      ]
        .join(" ")
        .toLowerCase();
      if (!terms.every((t) => haystack.includes(t))) continue;
    }

    const score = fileScore + scoreLeafQueryTerms(leaf, terms);
    matches.push({ score, leaf, matchedPatterns });
  }

  matches.sort((a, b) => b.score - a.score || asciiCompare(a.leaf.path, b.leaf.path));

  if (flags.json) {
    console.log(
      JSON.stringify(
        matches.slice(0, 25).map((m) => ({
          ...m.leaf,
          score: m.score,
          matched_file_types: m.matchedPatterns
        })),
        null,
        2
      )
    );
    return;
  }

  if (matches.length === 0) {
    const desc = [query ? `"${query}"` : null, fileFilter ? `file "${fileFilter}"` : null].filter(Boolean).join(" and ");
    console.log(`No matching playbooks for ${desc}${pillarFilter ? ` in pillar "${pillarFilter}"` : ""}.`);
    return;
  }

  const desc = [query ? `"${query}"` : null, fileFilter ? `file "${fileFilter}"` : null].filter(Boolean).join(" + ");
  console.log(`Found ${matches.length} playbook(s) for ${desc}:\n`);
  for (const { leaf, matchedPatterns } of matches.slice(0, 25)) {
    console.log(`- [${leaf.id}] ${leaf.title}`);
    const ftInfo = (leaf.file_types || []).length > 0 ? ` | file_types: ${leaf.file_types.join(", ")}` : "";
    console.log(`  path: ${leaf.path} | tags: ${(leaf.tags || []).join(", ")}${ftInfo}`);
    if (matchedPatterns.length > 0) console.log(`  matched_file_types: ${matchedPatterns.join(", ")}`);
    if (leaf.covers) console.log(`  covers: ${leaf.covers}`);
  }
  if (matches.length > 25) {
    console.log(`\n... and ${matches.length - 25} more`);
  }
}

function cmdRoute(args, flags) {
  const targetFile = flags.file ? flags.file.trim() : (args[0] || "").trim();
  const queryString = (flags.file ? args : args.slice(1)).join(" ").trim();

  if (!targetFile) {
    console.error("Usage: car-audit route <file> [query...] [--pillar <name>] [--json] [--skill-dir <path>]");
    process.exit(1);
  }

  const skillDir = resolveSkillDir(flags);
  const catalog = loadTreeOrBuild(skillDir);
  const pillarFilter = flags.pillar ? flags.pillar.toLowerCase().trim() : null;
  let maxLeaves = 25;
  if (flags["max-leaves"] !== undefined) {
    const rawMax = String(flags["max-leaves"]).trim();
    if (!/^\d+$/.test(rawMax) || Number(rawMax) < 1) {
      throw new Error(`Invalid --max-leaves value: '${rawMax}'. Expected a positive integer.`);
    }
    maxLeaves = Number(rawMax);
  }

  const routed = routeArtifacts({
    catalog,
    files: [targetFile],
    query: queryString,
    pillar: pillarFilter,
    maxLeaves,
    maxOverlays: 2,
    requireFileMatch: true
  });

  if (flags.json) {
    console.log(
      JSON.stringify(
        {
          file: targetFile,
          fallback: routed.fallback,
          overlays: routed.overlays,
          matches: routed.leaves
        },
        null,
        2
      )
    );
    return;
  }

  if (routed.leaves.length === 0) {
    console.log(`No playbooks matched file "${targetFile}"${pillarFilter ? ` in pillar "${pillarFilter}"` : ""}.`);
    console.log(`Fallback: ${routed.fallback}`);
  } else {
    console.log(`Routed "${targetFile}" to ${routed.totalMatches} playbook(s):\n`);
    for (const leaf of routed.leaves) {
      console.log(`- [${leaf.id}] ${leaf.title}`);
      console.log(`  path: ${leaf.path} | matched: ${leaf.matched_file_types.join(", ")}`);
      if (leaf.covers) console.log(`  covers: ${leaf.covers}`);
    }
    if (routed.totalMatches > maxLeaves) {
      console.log(`\n... and ${routed.totalMatches - maxLeaves} more`);
    }
  }

  if (routed.overlays.length > 0) {
    console.log(`\nAuto-attached Risk Overlays (${routed.overlays.length}):`);
    for (const ov of routed.overlays) {
      console.log(`- [${ov.id}] ${ov.path} (signals: ${ov.matchedSignals.join(", ")})`);
    }
  }
}

function cmdDiff(flags) {
  const skillDir = resolveSkillDir(flags);
  const result = analyzeGitDiff({
    cwd: flags.cwd || process.cwd(),
    base: flags.base || null,
    staged: Boolean(flags.staged),
    skillDir,
    pillar: flags.pillar || null
  });

  if (flags.json) {
    console.log(JSON.stringify(result, null, 2));
    return;
  }
  if (flags.prompt) {
    process.stdout.write(result.promptBundle);
    return;
  }

  console.log(`CAR Audit Diff (${result.staged ? "staged" : result.base ? `base: ${result.base}` : "working tree"})`);
  console.log(`Changed files (${result.files.length}):`);
  if (result.files.length === 0) {
    console.log("  (none)");
    return;
  }
  for (const f of result.files.slice(0, 25)) {
    console.log(`  - ${f}`);
  }
  if (result.files.length > 25) {
    console.log(`  ... and ${result.files.length - 25} more`);
  }

  console.log(`\nMatched leaves (${result.leaves.length}):`);
  if (result.leaves.length === 0) {
    console.log("  - playbooks/_first-principles-fallback.md (fallback)");
  } else {
    for (const l of result.leaves) {
      console.log(`  - [${l.id}] ${l.path} (score=${l.score})`);
    }
  }

  console.log(`\nAuto-attached Risk Overlays (${result.overlays.length}):`);
  if (result.overlays.length === 0) {
    console.log("  (none)");
  } else {
    for (const o of result.overlays) {
      console.log(`  - [${o.id}] ${o.path} (signals: ${o.matchedSignals.join(", ")})`);
    }
  }
  console.log("\nTip: run `car-audit diff --prompt` for a ready-to-audit markdown bundle or `--json` for structured output.");
}

const MAX_SARIF_STDIN_BYTES = 16 * 1024 * 1024;

function readStdinBounded(maxBytes) {
  const chunks = [];
  let total = 0;
  const buf = Buffer.allocUnsafe(64 * 1024);
  while (true) {
    let bytesRead = 0;
    try {
      bytesRead = fs.readSync(0, buf, 0, buf.length, null);
    } catch (err) {
      if (err && err.code === "EAGAIN") continue;
      if (err && err.code === "EOF") break;
      throw err;
    }
    if (bytesRead === 0) break;
    total += bytesRead;
    if (total > maxBytes) {
      throw new Error(`SARIF stdin input exceeds maximum allowed size (${maxBytes} bytes).`);
    }
    chunks.push(Buffer.from(buf.subarray(0, bytesRead)));
  }
  return Buffer.concat(chunks).toString("utf8");
}

function cmdSarif(args, flags) {
  const inputFile = flags.input || args[0] || null;
  let rawJson = "";
  if (inputFile) {
    const absInput = path.resolve(inputFile);
    if (!fs.existsSync(absInput)) {
      throw new Error(`Input file not found: ${absInput}`);
    }
    const stat = fs.statSync(absInput);
    if (stat.size > MAX_SARIF_STDIN_BYTES) {
      throw new Error(`SARIF input file exceeds maximum allowed size (${MAX_SARIF_STDIN_BYTES} bytes).`);
    }
    rawJson = fs.readFileSync(absInput, "utf8");
  } else {
    if (process.stdin.isTTY) {
      throw new Error("Provide a CAR Audit report JSON file (`car-audit sarif <report.json>`) or pipe JSON via stdin.");
    }
    rawJson = readStdinBounded(MAX_SARIF_STDIN_BYTES);
  }

  let reportObj;
  try {
    reportObj = JSON.parse(rawJson);
  } catch (err) {
    throw new Error(`Invalid JSON input for sarif: ${err.message}`);
  }

  const sarif = findingsToSarif(reportObj, PKG_VERSION);
  const sarifJson = JSON.stringify(sarif, null, 2) + "\n";
  if (flags.out) {
    fs.writeFileSync(path.resolve(flags.out), sarifJson, "utf8");
    console.log(`Wrote SARIF v2.1.0 report to ${path.resolve(flags.out)}`);
  } else {
    process.stdout.write(sarifJson);
  }
}

function cmdMcp(flags) {
  const skillDir = resolveSkillDir(flags);
  const allowedCwd = flags.workspace ? path.resolve(flags.workspace) : process.cwd();
  startMcpServer(skillDir, process.stdin, process.stdout, { allowedCwd });
}

function cmdTree(flags) {
  const skillDir = resolveSkillDir(flags);
  const tree = buildIndexData(skillDir).treeObj;
  const pillarFilter = flags.pillar ? flags.pillar.toLowerCase().trim() : null;
  const pillars = pillarFilter
    ? (tree.pillars || []).filter((p) => p.id.toLowerCase() === pillarFilter)
    : (tree.pillars || []);

  if (pillars.length === 0) {
    console.error(`No pillar matched${pillarFilter ? `: ${pillarFilter}` : ""}.`);
    process.exit(1);
  }

  for (const p of pillars) {
    console.log(`${p.id}/ (${p.leaf_count} leaves)`);
    for (const s of p.subdomains || []) {
      console.log(`  ├── ${s.id}/ (${s.leaf_count} leaves)`);
      const prefix = `playbooks/${p.id}/${s.id}/`;
      const subLeaves = (tree.leaves || []).filter((l) => l.path.startsWith(prefix));
      for (let i = 0; i < subLeaves.length; i++) {
        const l = subLeaves[i];
        const branch = i === subLeaves.length - 1 ? "└──" : "├──";
        const relLeaf = l.path.slice(prefix.length);
        console.log(`  │   ${branch} ${relLeaf} — ${l.title}`);
      }
    }
  }
  console.log(
    `\nTotal: ${tree.counts.pillars} pillars, ${tree.counts.subdomains} subdomains, ${tree.counts.routers} routers, ${tree.counts.leaves} leaves`
  );
}

function cmdStatus(flags) {
  const skillDir = resolveSkillDir(flags);
  const tree = buildIndexData(skillDir).treeObj;
  const skillMdPath = path.join(skillDir, "SKILL.md");
  const skillLines = fs.existsSync(skillMdPath) ? countLines(fs.readFileSync(skillMdPath, "utf8")) : 0;
  const candPath = path.join(skillDir, "evolution", "candidate-rules.md");
  const candCount = fs.existsSync(candPath) ? countCandidateEntries(fs.readFileSync(candPath, "utf8")) : 0;

  const treeJsonPath = path.join(skillDir, "tree.json");
  const routingMapPath = path.join(skillDir, "routing-map.json");
  const routingTechPath = path.join(skillDir, "routing-tech.json");
  const llmsPath = path.join(path.dirname(skillDir), "llms.txt");
  const treeJsonState = fs.existsSync(treeJsonPath) ? "present" : "missing";
  const routingMapState = fs.existsSync(routingMapPath) ? "present" : "missing";
  const routingTechState = fs.existsSync(routingTechPath) ? "present" : "missing";
  const llmsState = fs.existsSync(llmsPath) ? "present" : "missing";
  const overlays = listOverlayIds(skillDir);

  console.log(`CAR Audit v${PKG_VERSION} — Atlas Status`);
  console.log(`Skill dir: ${skillDir}`);
  console.log(`SKILL.md: ${skillLines} / ${LINE_CAPS["SKILL.md"]} lines`);
  console.log(`Candidate rules: ${candCount} / 30 entries`);
  console.log(
    `Indexes: skill/tree.json (${treeJsonState}), skill/routing-map.json (${routingMapState}), skill/routing-tech.json (${routingTechState}), llms.txt (${llmsState})`
  );
  console.log(`Overlays (${overlays.length}): ${overlays.map((o) => `overlays/${o}.md`).join(", ")}`);
  console.log(
    `Atlas: ${tree.counts.pillars} pillars | ${tree.counts.subdomains} subdomains | ${tree.counts.routers} routers | ${tree.counts.leaves} leaf playbooks`
  );
  for (const p of tree.pillars) {
    console.log(`  - ${p.id}: ${p.leaf_count} leaves (${p.subdomains.length} subdomains)`);
  }
}

function copyDir(srcAbs, destAbs, preserveExisting) {
  fs.mkdirSync(destAbs, { recursive: true });
  for (const entry of fs.readdirSync(srcAbs, { withFileTypes: true })) {
    const s = path.join(srcAbs, entry.name);
    const d = path.join(destAbs, entry.name);
    if (entry.isDirectory()) {
      copyDir(s, d, preserveExisting);
    } else if (entry.isFile()) {
      if (preserveExisting && fs.existsSync(d)) continue;
      fs.copyFileSync(s, d);
    }
  }
}

function getAvailablePillars(skillDir) {
  const playbooksDir = path.join(skillDir, "playbooks");
  if (!fs.existsSync(playbooksDir)) return [];
  return fs
    .readdirSync(playbooksDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort((a, b) => {
      const ia = PILLAR_ORDER.indexOf(a);
      const ib = PILLAR_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return asciiCompare(a, b);
    });
}

function parseSelectedPillars(csv, skillDir) {
  if (!csv) return null;
  const requested = csv.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (requested.length === 0) throw new Error("--pillars cannot be empty");
  const available = getAvailablePillars(skillDir);
  for (const p of requested) {
    if (!available.includes(p)) {
      throw new Error(`Unknown pillar '${p}'. Available: ${available.join(", ")}`);
    }
  }
  return Array.from(new Set(requested));
}

function filterTreeForPillars(treeObj, selectedPillars) {
  const allowed = new Set(selectedPillars);
  const pillars = (treeObj.pillars || []).filter((p) => allowed.has(p.id));
  const leaves = (treeObj.leaves || []).filter((l) => allowed.has(l.pillar));
  const routers = (treeObj.routers || []).filter((r) => {
    const parts = r.split("/");
    return parts[0] === "playbooks" && allowed.has(parts[1]);
  });
  const subdomains = pillars.reduce((sum, p) => sum + (p.subdomains ? p.subdomains.length : 0), 0);
  return {
    ...treeObj,
    counts: {
      pillars: pillars.length,
      subdomains,
      routers: routers.length,
      leaves: leaves.length
    },
    pillars,
    routers,
    leaves
  };
}

function filterRoutingMapForPillars(routingMapObj, selectedPillars) {
  const allowed = new Set(selectedPillars);
  const rawLeaves = routingMapObj.leaves || [];

  // Compact v2 tuple format: [id, tags, file_types?]
  if (routingMapObj.v === 2 || (rawLeaves.length > 0 && Array.isArray(rawLeaves[0]))) {
    const leaves = rawLeaves.filter((entry) => {
      const id = Array.isArray(entry) ? String(entry[0] || "") : String(entry.id || "");
      return allowed.has(id.split("/")[0]);
    });
    const pillarSet = new Set();
    const subdomainSet = new Set();
    for (const entry of leaves) {
      const id = Array.isArray(entry) ? String(entry[0] || "") : String(entry.id || "");
      const parts = id.split("/");
      if (parts[0]) pillarSet.add(parts[0]);
      if (parts[0] && parts[1]) subdomainSet.add(`${parts[0]}/${parts[1]}`);
    }
    return {
      ...routingMapObj,
      counts: {
        ...(routingMapObj.counts || {}),
        pillars: pillarSet.size,
        subdomains: subdomainSet.size,
        leaves: leaves.length
      },
      leaves
    };
  }

  // Legacy v1 object format
  const pillars = (routingMapObj.pillars || []).filter((p) => allowed.has(p.id));
  const leaves = rawLeaves.filter((l) => allowed.has(l.pillar));
  const subdomains = pillars.reduce((sum, p) => sum + (p.subdomains ? p.subdomains.length : 0), 0);
  return {
    ...routingMapObj,
    counts: {
      ...(routingMapObj.counts || {}),
      pillars: pillars.length,
      subdomains,
      leaves: leaves.length
    },
    pillars,
    leaves
  };
}

function installSkillFiles(skillDir, destDir, selectedPillars, isUpdate) {
  fs.mkdirSync(destDir, { recursive: true });
  const skillSrc = path.join(skillDir, "SKILL.md");
  if (fs.existsSync(skillSrc)) {
    fs.copyFileSync(skillSrc, path.join(destDir, "SKILL.md"));
  }

  const treeSrc = path.join(skillDir, "tree.json");
  if (fs.existsSync(treeSrc)) {
    if (selectedPillars) {
      const parsed = JSON.parse(fs.readFileSync(treeSrc, "utf8"));
      const filtered = filterTreeForPillars(parsed, selectedPillars);
      fs.writeFileSync(path.join(destDir, "tree.json"), JSON.stringify(filtered, null, 2) + "\n", "utf8");
    } else {
      fs.copyFileSync(treeSrc, path.join(destDir, "tree.json"));
    }
  }

  const routingMapSrc = path.join(skillDir, "routing-map.json");
  if (fs.existsSync(routingMapSrc)) {
    if (selectedPillars) {
      const parsed = JSON.parse(fs.readFileSync(routingMapSrc, "utf8"));
      const filtered = filterRoutingMapForPillars(parsed, selectedPillars);
      fs.writeFileSync(path.join(destDir, "routing-map.json"), JSON.stringify(filtered) + "\n", "utf8");
    } else {
      fs.copyFileSync(routingMapSrc, path.join(destDir, "routing-map.json"));
    }
  }

  const routingTechSrc = path.join(skillDir, "routing-tech.json");
  const routingTechDest = path.join(destDir, "routing-tech.json");
  const includesTech = !selectedPillars || selectedPillars.includes("technology");
  if (includesTech && fs.existsSync(routingTechSrc)) {
    fs.copyFileSync(routingTechSrc, routingTechDest);
  } else if (!includesTech && fs.existsSync(routingTechDest)) {
    fs.rmSync(routingTechDest, { force: true });
  }

  for (const dirName of ["core", "modes", "catalogs", "examples", "overlays"]) {
    const src = path.join(skillDir, dirName);
    const dest = path.join(destDir, dirName);
    if (dirName === "overlays" && isUpdate && fs.existsSync(dest)) {
      fs.rmSync(dest, { recursive: true, force: true });
    }
    if (fs.existsSync(src)) copyDir(src, dest, false);
  }

  const evoSrc = path.join(skillDir, "evolution");
  if (fs.existsSync(evoSrc)) {
    copyDir(evoSrc, path.join(destDir, "evolution"), isUpdate);
  }

  const pbSrc = path.join(skillDir, "playbooks");
  const pbDest = path.join(destDir, "playbooks");
  if (fs.existsSync(pbDest)) {
    fs.rmSync(pbDest, { recursive: true, force: true });
  }
  fs.mkdirSync(pbDest, { recursive: true });

  const fallbackSrc = path.join(pbSrc, "_first-principles-fallback.md");
  if (fs.existsSync(fallbackSrc)) {
    fs.copyFileSync(fallbackSrc, path.join(pbDest, "_first-principles-fallback.md"));
  }

  if (selectedPillars) {
    for (const p of selectedPillars) {
      copyDir(path.join(pbSrc, p), path.join(pbDest, p), false);
    }
  } else {
    for (const entry of fs.readdirSync(pbSrc, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        copyDir(path.join(pbSrc, entry.name), path.join(pbDest, entry.name), false);
      }
    }
  }
}

function detectTargets(workspaceDir) {
  const detected = [];
  for (const target of DETECT_TARGET_ORDER) {
    const rootFolder = TARGET_PATHS[target][0];
    const abs = path.join(workspaceDir, rootFolder);
    try {
      if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) {
        detected.push(target);
      }
    } catch (_) {
      // Ignore unreadable entries
    }
  }
  return detected;
}

function resolveInstalledPillars(destDir, availablePillars) {
  const pbDest = path.join(destDir, "playbooks");
  if (!fs.existsSync(pbDest)) return null;
  const availableSet = new Set(availablePillars);
  const installed = fs
    .readdirSync(pbDest, { withFileTypes: true })
    .filter((d) => d.isDirectory() && availableSet.has(d.name))
    .map((d) => d.name)
    .sort((a, b) => {
      const ia = PILLAR_ORDER.indexOf(a);
      const ib = PILLAR_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return asciiCompare(a, b);
    });
  if (installed.length === 0) {
    return availableSet.has("technology") ? ["technology"] : availablePillars;
  }
  if (installed.length === availablePillars.length) {
    return null;
  }
  return installed;
}

function cmdInitOrUpdate(isUpdate, flags) {
  if (flags.all && flags.pillars) {
    throw new Error("Cannot combine --all and --pillars. Choose one or omit both for defaults.");
  }

  const skillDir = resolveSkillDir(flags);
  const workspaceDir = flags.dir ? path.resolve(flags.dir) : process.cwd();
  const availablePillars = getAvailablePillars(skillDir);

  let targets = [];
  if (flags.target) {
    const raw = String(flags.target).trim().toLowerCase();
    if (raw === "all") {
      targets = DETECT_TARGET_ORDER.slice();
    } else {
      const parts = raw.split(",").map((t) => t.trim()).filter(Boolean);
      if (parts.length === 0) {
        console.error(
          `Invalid --target. Choose one or more of: ${DETECT_TARGET_ORDER.join(", ")}, all`
        );
        process.exit(1);
      }
      for (const t of parts) {
        if (!TARGET_PATHS[t]) {
          console.error(
            `Invalid --target '${t}'. Choose one of: ${DETECT_TARGET_ORDER.join(", ")}, all`
          );
          process.exit(1);
        }
      }
      targets = Array.from(new Set(parts));
    }
  } else {
    const detected = detectTargets(workspaceDir);
    if (detected.length === 0) {
      console.error(
        `No AI tool directories (.claude, .cursor, .gemini, .codex, .agent) detected in ${workspaceDir}.\nPass --target <${DETECT_TARGET_ORDER.join("|")}|all>.`
      );
      process.exit(1);
    }
    if (isUpdate) {
      targets = detected.filter((t) =>
        fs.existsSync(path.join(workspaceDir, ...TARGET_PATHS[t]))
      );
      if (targets.length === 0) {
        console.error(
          `No existing car-audit installation found in detected tool directories (${detected.join(", ")}). Run 'init' first.`
        );
        process.exit(1);
      }
    } else {
      targets = detected;
    }
  }

  const explicitPillars = flags.pillars
    ? parseSelectedPillars(flags.pillars, skillDir)
    : flags.all
      ? null
      : null;

  // Pre-flight check before writing to any target
  for (const target of targets) {
    const destDir = path.join(workspaceDir, ...TARGET_PATHS[target]);
    if (!isUpdate && fs.existsSync(destDir) && !flags.force) {
      console.error(`Target already exists at ${destDir}. Pass --force to overwrite or use 'update'.`);
      process.exit(1);
    }
    if (isUpdate && !fs.existsSync(destDir)) {
      console.error(`No existing installation found at ${destDir}. Run 'init' first.`);
      process.exit(1);
    }
  }

  for (const target of targets) {
    const destDir = path.join(workspaceDir, ...TARGET_PATHS[target]);
    let selectedPillars;
    if (flags.pillars) {
      selectedPillars = explicitPillars;
    } else if (flags.all) {
      selectedPillars = null;
    } else if (!isUpdate) {
      selectedPillars = availablePillars.includes("technology")
        ? ["technology"]
        : availablePillars;
    } else {
      selectedPillars = resolveInstalledPillars(destDir, availablePillars);
    }

    installSkillFiles(skillDir, destDir, selectedPillars, isUpdate);
    const modeLabel = isUpdate ? "Updated" : "Installed";
    const scopeLabel = selectedPillars
      ? `pillars [${selectedPillars.join(", ")}]`
      : `all ${availablePillars.length} pillars`;
    console.log(
      `${modeLabel} car-audit (${scopeLabel}) for '${target}' at ${destDir}${isUpdate ? " (preserved evolution/)" : ""}`
    );
  }
}

function printHelp() {
  console.log(`car-audit v${PKG_VERSION} — Universal Life & Systems Atlas CLI

Usage:
  car-audit init [--target <claude|cursor|gemini|codex|antigravity|all>] [--dir <workspace>] [--pillars <csv> | --all] [--force]
  car-audit update [--target <claude|cursor|gemini|codex|antigravity|all>] [--dir <workspace>] [--pillars <csv> | --all]
  car-audit diff [--base <ref>] [--staged] [--prompt] [--json] [--pillar <name>] [--cwd <dir>] [--skill-dir <path>]
  car-audit sarif [<report.json>] [--input <report.json>] [--out <file.sarif>]
  car-audit mcp [--skill-dir <path>] [--workspace <dir>]
  car-audit route <file> [query...] [--pillar <name>] [--max-leaves <n>] [--json] [--skill-dir <path>]
  car-audit search <query> [--file <path>] [--pillar <name>] [--json] [--skill-dir <path>]
  car-audit tree [--pillar <name>] [--skill-dir <path>]
  car-audit index [--skill-dir <path>] [--check]
  car-audit lint [--skill-dir <path>]
  car-audit validate [--skill-dir <path>]
  car-audit status [--skill-dir <path>]`);
}

function main() {
  try {
    const { command, args, flags } = parseArgs(process.argv.slice(2));
    if (flags.version) {
      console.log(PKG_VERSION);
      return;
    }
    if (flags.help || command === "help") {
      printHelp();
      return;
    }
    switch (command) {
      case "init":
        cmdInitOrUpdate(false, flags);
        break;
      case "update":
        cmdInitOrUpdate(true, flags);
        break;
      case "diff":
        cmdDiff(flags);
        break;
      case "sarif":
        cmdSarif(args, flags);
        break;
      case "mcp":
        cmdMcp(flags);
        break;
      case "index":
        cmdIndex(flags);
        break;
      case "lint":
      case "validate":
        cmdLint(flags);
        break;
      case "route":
        cmdRoute(args, flags);
        break;
      case "search":
        cmdSearch(args, flags);
        break;
      case "tree":
        cmdTree(flags);
        break;
      case "status":
        cmdStatus(flags);
        break;
      default:
        console.error(`Unknown command: ${command}`);
        printHelp();
        process.exit(1);
    }
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  PKG_VERSION,
  URL_REGEX,
  SECRET_PATTERNS,
  TARGET_PATHS,
  OVERLAY_SPECS,
  toPosix,
  parseArgs,
  parseFrontmatter,
  matchFilePattern,
  matchLeafFileTypes,
  scoreLeafQueryTerms,
  normalizeRoutingLeaves,
  detectOverlays,
  routeArtifacts,
  detectTargets,
  countCandidateEntries,
  isAllowlistedUrl,
  buildIndexData,
  filterTreeForPillars,
  filterRoutingMapForPillars,
  installSkillFiles
};
