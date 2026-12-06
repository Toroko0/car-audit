#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const REPO = "Toroko0/car-audit";
const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/main/skill`;
const REPO_ROOT = path.resolve(__dirname, "..", "..");
const DEFAULT_SKILL_DIR = path.join(REPO_ROOT, "skill");
const PKG_VERSION = "3.0.0";

const TARGET_PATHS = {
  antigravity: [".agent", "skills", "car-audit"],
  gemini: [".gemini", "skills", "car-audit"],
  claude: [".claude", "skills", "car-audit"],
  codex: [".codex", "skills", "car-audit"],
  cursor: [".cursor", "skills", "car-audit"]
};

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
  "## Typical Failures",
  "## Edge Cases",
  "## Personas",
  "## Learned Edge Cases"
];

const SECRET_PATTERNS = [
  { name: "GitHub classic PAT", regex: /ghp_[A-Za-z0-9]{20,}/g },
  { name: "GitHub fine-grained PAT", regex: /github_pat_[A-Za-z0-9_]{20,}/g },
  { name: "API secret key (sk-)", regex: /sk-[A-Za-z0-9]{20,}/g },
  { name: "AWS access key", regex: /AKIA[0-9A-Z]{16}/g },
  { name: "Private key block", regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g },
  { name: "Bearer token", regex: /Bearer [A-Za-z0-9._-]{20,}/g }
];

const URL_ALLOWLIST_PREFIXES = [
  "github.com/toroko0/car-audit",
  "raw.githubusercontent.com/toroko0/car-audit",
  "api.github.com/repos/toroko0/car-audit",
  "toroko0.github.io/car-audit"
];

function toPosix(p) {
  return p.split(path.sep).join("/");
}

function asciiCompare(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function countLines(text) {
  const normalized = text.replace(/\r\n/g, "\n");
  const trimmed = normalized.endsWith("\n") ? normalized.slice(0, -1) : normalized;
  return trimmed === "" ? 0 : trimmed.split("\n").length;
}

function titleCase(slug) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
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
  const valueFlags = new Set(["--target", "--dir", "--pillars", "--skill-dir", "--pillar"]);
  const boolFlags = new Set(["--force", "--check", "--json", "--help", "-h", "--version", "-v"]);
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
    if (lower === prefix || lower.startsWith(prefix + "/") || lower.startsWith(prefix + "?") || lower.startsWith(prefix + "#")) {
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

  return {
    id,
    path: relPath,
    pillar,
    subdomain,
    title: titleMatch ? titleMatch[1].trim() : titleCase(slug),
    covers: coversMatch ? coversMatch[1].trim() : "",
    tags
  };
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
    pillars,
    routers,
    leaves
  };

  const llmsLines = [
    "# CAR Audit (Critique-Audit-Refine)",
    "",
    "> Adversarial pre-execution auditing skill and 7-pillar Universal Life & Systems Atlas for plans, code, specs, businesses, operations, creative works, health routines, and physical spaces.",
    "",
    `- Fast JSON Index: ${RAW_BASE}/tree.json`,
    `- Entry Skill: ${RAW_BASE}/SKILL.md`,
    `- First-Principles Fallback: ${RAW_BASE}/playbooks/_first-principles-fallback.md`,
    `- Counts: ${pillars.length} pillars, ${subdomainTotal} subdomains, ${routers.length} routers, ${leaves.length} leaf playbooks`,
    "",
    "## Core Skill Docs",
    "",
    `- [SKILL.md](${RAW_BASE}/SKILL.md): Entry router, core guardrails, mode router, and 7-pillar table`,
    `- [audit-pipeline.md](${RAW_BASE}/modes/audit-pipeline.md): 6-step Map-Simulate-Audit-Report execution pipeline`,
    `- [apply-mode.md](${RAW_BASE}/modes/apply-mode.md): Targeted patching mode for approved C/A/R IDs`,
    `- [retro-mode.md](${RAW_BASE}/modes/retro-mode.md): Retrospective learning, privacy gate, and 3-channel GitHub contribution`,
    `- [report-spec.md](${RAW_BASE}/core/report-spec.md): Standard audit report structure, rubrics, and self-check`,
    `- [stress-scenarios.md](${RAW_BASE}/catalogs/stress-scenarios.md): Cross-domain failure stress scenario catalog`,
    "",
    "## Macro-Pillars",
    ""
  ];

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

  const treeJson = JSON.stringify(treeObj, null, 2) + "\n";
  const llmsTxt = llmsLines.join("\n").replace(/\n+$/, "\n");
  return { treeObj, treeJson, llmsTxt };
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
  const treePath = path.join(skillDir, "tree.json");
  const llmsPath = path.join(path.dirname(skillDir), "llms.txt");
  const { treeObj, treeJson, llmsTxt } = buildIndexData(skillDir);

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

    if (!fs.existsSync(llmsPath)) {
      errors.push(`Missing ${toPosix(path.relative(REPO_ROOT, llmsPath) || llmsPath)}`);
    } else {
      const actualLines = fs.readFileSync(llmsPath, "utf8").replace(/\r\n/g, "\n").trimEnd().split("\n");
      const expectedLines = llmsTxt.trimEnd().split("\n");
      const maxLen = Math.max(actualLines.length, expectedLines.length);
      const lineDiffs = [];
      for (let i = 0; i < maxLen; i++) {
        if (actualLines[i] !== expectedLines[i]) {
          lineDiffs.push(`  L${i + 1}: actual=${JSON.stringify(actualLines[i] ?? "<EOF>")} expected=${JSON.stringify(expectedLines[i] ?? "<EOF>")}`);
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
    console.log(`PASS index --check: ${treeObj.counts.pillars} pillars, ${treeObj.counts.subdomains} subdomains, ${treeObj.counts.routers} routers, ${treeObj.counts.leaves} leaves match.`);
    return;
  }

  fs.writeFileSync(treePath, treeJson, "utf8");
  fs.writeFileSync(llmsPath, llmsTxt, "utf8");
  console.log(`Generated ${treePath} and ${llmsPath}`);
  console.log(`Counts: ${treeObj.counts.pillars} pillars, ${treeObj.counts.subdomains} subdomains, ${treeObj.counts.routers} routers, ${treeObj.counts.leaves} leaves`);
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
    if (/^###\s+/.test(line) || /^\s*(?:[-*]|\d+\.)\s+/.test(line)) {
      count++;
    }
  }
  return count;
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
    const candCount = countCandidateEntries(fs.readFileSync(candAbs, "utf8"));
    if (candCount > 30) {
      errors.push(`${candRel}: ${candCount} entries exceeds cap <= 30`);
    }
  }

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
        if (lines > 180) {
          errors.push(`${file.rel}: ${lines} lines exceeds cap <= 180`);
        }
        if (!/^##\s+Learned Edge Cases\b/m.test(content.replace(/\r\n/g, "\n"))) {
          errors.push(`${file.rel}: missing '## Learned Edge Cases'`);
        } else {
          const bullets = countBulletsInSection(content, /^##\s+Learned Edge Cases\b/);
          if (bullets > 12) {
            errors.push(`${file.rel}: ## Learned Edge Cases has ${bullets} bullets (cap <= 12)`);
          }
        }
      } else {
        if (lines > 180) {
          errors.push(`${file.rel}: ${lines} lines exceeds leaf cap <= 180`);
        }
        const parsed = parseFrontmatter(content);
        if (!parsed.ok) {
          errors.push(`${file.rel}: ${parsed.error}`);
        } else {
          const fm = parsed.frontmatter;
          if (!fm.id || typeof fm.id !== "string") errors.push(`${file.rel}: frontmatter missing 'id'`);
          if (!fm.pillar || typeof fm.pillar !== "string") errors.push(`${file.rel}: frontmatter missing 'pillar'`);
          if (!fm.subdomain || typeof fm.subdomain !== "string") errors.push(`${file.rel}: frontmatter missing 'subdomain'`);
          if (!Array.isArray(fm.tags) || fm.tags.length === 0) {
            errors.push(`${file.rel}: frontmatter 'tags' must be a non-empty array`);
          }
          const pathPillar = file.rel.split("/")[1];
          if (fm.pillar && pathPillar && fm.pillar !== pathPillar) {
            errors.push(`${file.rel}: frontmatter pillar '${fm.pillar}' does not match directory '${pathPillar}'`);
          }
        }
        const normalized = content.replace(/\r\n/g, "\n");
        for (const h of MANDATORY_LEAF_HEADINGS) {
          const escaped = h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          if (!new RegExp(`^${escaped}\\s*$`, "m").test(normalized)) {
            errors.push(`${file.rel}: missing mandatory heading '${h}'`);
          }
        }
        const learnedBullets = countBulletsInSection(content, /^##\s+Learned Edge Cases\b/);
        if (learnedBullets > 12) {
          errors.push(`${file.rel}: ## Learned Edge Cases has ${learnedBullets} bullets (cap <= 12)`);
        }
      }
    }
  }

  const refRegex = /`((?:modes|core|catalogs|playbooks|evolution|examples)\/[a-zA-Z0-9_./-]+\.md)`/g;
  const urlRegex = /https?:\/\/[^\s)>\]]"'`]+/gi;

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
      // Fall back to live index build if tree.json is unreadable
    }
  }
  return buildIndexData(skillDir).treeObj;
}

function cmdSearch(args, flags) {
  const query = args.join(" ").trim();
  if (!query) {
    console.error("Usage: car-audit search <query> [--pillar <name>] [--skill-dir <path>]");
    process.exit(1);
  }
  const skillDir = resolveSkillDir(flags);
  const tree = loadTreeOrBuild(skillDir);
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const pillarFilter = flags.pillar ? flags.pillar.toLowerCase().trim() : null;

  const matches = [];
  for (const leaf of tree.leaves || []) {
    if (pillarFilter && leaf.pillar.toLowerCase() !== pillarFilter) continue;
    const haystack = [leaf.id, leaf.title, ...(leaf.tags || []), leaf.covers || "", leaf.pillar, leaf.subdomain]
      .join(" ")
      .toLowerCase();
    if (!terms.every((t) => haystack.includes(t))) continue;

    let score = 0;
    const idLower = leaf.id.toLowerCase();
    const titleLower = leaf.title.toLowerCase();
    const tagsLower = (leaf.tags || []).map((t) => t.toLowerCase());
    for (const t of terms) {
      if (idLower === t || idLower.endsWith("/" + t)) score += 10;
      else if (idLower.includes(t)) score += 4;
      if (titleLower.includes(t)) score += 5;
      if (tagsLower.some((tag) => tag === t || tag.includes(t))) score += 4;
      if ((leaf.covers || "").toLowerCase().includes(t)) score += 2;
    }
    matches.push({ score, leaf });
  }

  matches.sort((a, b) => b.score - a.score || asciiCompare(a.leaf.path, b.leaf.path));

  if (matches.length === 0) {
    console.log(`No matching playbooks for "${query}"${pillarFilter ? ` in pillar "${pillarFilter}"` : ""}.`);
    return;
  }

  console.log(`Found ${matches.length} playbook(s) for "${query}":\n`);
  for (const { leaf } of matches.slice(0, 25)) {
    console.log(`- [${leaf.id}] ${leaf.title}`);
    console.log(`  path: ${leaf.path} | tags: ${(leaf.tags || []).join(", ")}`);
    if (leaf.covers) console.log(`  covers: ${leaf.covers}`);
  }
}

function cmdTree(flags) {
  const skillDir = resolveSkillDir(flags);
  const tree = loadTreeOrBuild(skillDir);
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
  console.log(`\nTotal: ${tree.counts.pillars} pillars, ${tree.counts.subdomains} subdomains, ${tree.counts.routers} routers, ${tree.counts.leaves} leaves`);
}

function cmdStatus(flags) {
  const skillDir = resolveSkillDir(flags);
  const tree = buildIndexData(skillDir).treeObj;
  const skillMdPath = path.join(skillDir, "SKILL.md");
  const skillLines = fs.existsSync(skillMdPath) ? countLines(fs.readFileSync(skillMdPath, "utf8")) : 0;
  const candPath = path.join(skillDir, "evolution", "candidate-rules.md");
  const candCount = fs.existsSync(candPath) ? countCandidateEntries(fs.readFileSync(candPath, "utf8")) : 0;

  const treeJsonPath = path.join(skillDir, "tree.json");
  const llmsPath = path.join(path.dirname(skillDir), "llms.txt");
  const treeJsonState = fs.existsSync(treeJsonPath) ? "present" : "missing";
  const llmsState = fs.existsSync(llmsPath) ? "present" : "missing";

  console.log(`CAR Audit v${PKG_VERSION} — Atlas Status`);
  console.log(`Skill dir: ${skillDir}`);
  console.log(`SKILL.md: ${skillLines} / ${LINE_CAPS["SKILL.md"]} lines`);
  console.log(`Candidate rules: ${candCount} / 30 entries`);
  console.log(`Indexes: skill/tree.json (${treeJsonState}), llms.txt (${llmsState})`);
  console.log(`Atlas: ${tree.counts.pillars} pillars | ${tree.counts.subdomains} subdomains | ${tree.counts.routers} routers | ${tree.counts.leaves} leaf playbooks`);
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

function parseSelectedPillars(csv, skillDir) {
  if (!csv) return null;
  const requested = csv.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (requested.length === 0) throw new Error("--pillars cannot be empty");
  const playbooksDir = path.join(skillDir, "playbooks");
  const available = fs.readdirSync(playbooksDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  for (const p of requested) {
    if (!available.includes(p)) {
      throw new Error(`Unknown pillar '${p}'. Available: ${available.join(", ")}`);
    }
  }
  return requested;
}

function installSkillFiles(skillDir, destDir, selectedPillars, isUpdate) {
  fs.mkdirSync(destDir, { recursive: true });
  const coreFiles = ["SKILL.md", "tree.json"];
  for (const f of coreFiles) {
    const src = path.join(skillDir, f);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(destDir, f));
  }

  for (const dirName of ["core", "modes", "catalogs", "examples"]) {
    const src = path.join(skillDir, dirName);
    if (fs.existsSync(src)) copyDir(src, path.join(destDir, dirName), false);
  }

  const evoSrc = path.join(skillDir, "evolution");
  if (fs.existsSync(evoSrc)) {
    copyDir(evoSrc, path.join(destDir, "evolution"), isUpdate);
  }

  const pbSrc = path.join(skillDir, "playbooks");
  const pbDest = path.join(destDir, "playbooks");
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

function cmdInitOrUpdate(isUpdate, flags) {
  const target = (flags.target || "").toLowerCase();
  if (!TARGET_PATHS[target]) {
    console.error(`Invalid or missing --target. Choose one of: ${Object.keys(TARGET_PATHS).join(", ")}`);
    process.exit(1);
  }
  const skillDir = resolveSkillDir(flags);
  const workspaceDir = flags.dir ? path.resolve(flags.dir) : process.cwd();
  const destDir = path.join(workspaceDir, ...TARGET_PATHS[target]);
  const selectedPillars = parseSelectedPillars(flags.pillars, skillDir);

  if (!isUpdate && fs.existsSync(destDir) && !flags.force) {
    console.error(`Target already exists at ${destDir}. Pass --force to overwrite or use 'update'.`);
    process.exit(1);
  }
  if (isUpdate && !fs.existsSync(destDir)) {
    console.error(`No existing installation found at ${destDir}. Run 'init' first.`);
    process.exit(1);
  }

  installSkillFiles(skillDir, destDir, selectedPillars, isUpdate);
  const modeLabel = isUpdate ? "Updated" : "Installed";
  const scopeLabel = selectedPillars ? `pillars [${selectedPillars.join(", ")}]` : "all 7 pillars";
  console.log(`${modeLabel} car-audit (${scopeLabel}) for '${target}' at ${destDir}${isUpdate ? " (preserved evolution/)" : ""}`);
}

function printHelp() {
  console.log(`car-audit v${PKG_VERSION} — Universal Life & Systems Atlas CLI

Usage:
  car-audit init --target <antigravity|gemini|claude|codex|cursor> [--dir <workspace>] [--pillars <csv>] [--force]
  car-audit update --target <antigravity|gemini|claude|codex|cursor> [--dir <workspace>] [--pillars <csv>]
  car-audit index [--skill-dir <path>] [--check]
  car-audit lint [--skill-dir <path>]
  car-audit search <query> [--pillar <name>] [--skill-dir <path>]
  car-audit tree [--pillar <name>] [--skill-dir <path>]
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
      case "index":
        cmdIndex(flags);
        break;
      case "lint":
        cmdLint(flags);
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

main();
