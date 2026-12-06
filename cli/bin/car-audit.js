#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "../..");
const SKILL_SRC = path.join(REPO_ROOT, "skill");

const TARGET_MAP = {
  antigravity: ".agent/skills/car-audit",
  gemini: ".gemini/skills/car-audit",
  claude: ".claude/skills/car-audit",
  codex: ".codex/skills/car-audit",
  cursor: ".car-audit/skill"
};

const LINE_CAPS = {
  "SKILL.md": 95,
  "modes/audit-pipeline.md": 170,
  "core/report-spec.md": 160,
  "modes/apply-mode.md": 90,
  "modes/retro-mode.md": 90,
  "catalogs/stress-scenarios.md": 160
};

const PLAYBOOK_LINE_CAP = 110;
const PLAYBOOK_LEARNED_CAP = 12;
const CANDIDATE_ENTRY_CAP = 30;

function printHelp() {
  console.log(`
car-audit CLI v2.1.0 — Folder-as-Agents Audit Engine

Usage:
  car-audit init   --target <antigravity|gemini|claude|codex|cursor> [--dir <workspace>] [--force]
  car-audit update --target <antigravity|gemini|claude|codex|cursor> [--dir <workspace>]
  car-audit lint   [--skill-dir <path>]
  car-audit status [--skill-dir <path>]

Commands:
  init     Install the 23-file car-audit skill into an AI agent harness.
  update   Update core skill files non-destructively (preserves local evolution/ memory).
  lint     Enforce hard line budgets, frontmatter, and internal cross-references.
  status   Show skill version, compaction counter, and staged candidate rules.
`);
}

function parseArgs(argv) {
  const [cmd, ...rest] = argv;
  const flags = {};
  for (let i = 0; i < rest.length; i++) {
    const token = rest[i];
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = rest[i + 1];
      if (!next || next.startsWith("--")) {
        flags[key] = true;
      } else {
        flags[key] = next;
        i++;
      }
    }
  }
  return { cmd, flags };
}

function walkFiles(dir, base = dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, base));
    } else {
      results.push(path.relative(base, full).replace(/\\/g, "/"));
    }
  }
  return results.sort();
}

function copySkill(srcDir, destDir, { preserveEvolution = false } = {}) {
  const files = walkFiles(srcDir);
  let copied = 0;
  let skipped = 0;

  for (const rel of files) {
    const src = path.join(srcDir, rel);
    const dest = path.join(destDir, rel);
    if (preserveEvolution && rel.startsWith("evolution/") && fs.existsSync(dest)) {
      skipped++;
      continue;
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
    copied++;
  }
  return { copied, skipped };
}

function writeCursorRule(workspaceDir) {
  const rulePath = path.join(workspaceDir, ".cursor/rules/car-audit.mdc");
  fs.mkdirSync(path.dirname(rulePath), { recursive: true });
  const mdc = `---
description: Run a simulation-first C.A.R. (Change, Add, Remove) audit or apply/retro follow-up
globs:
alwaysApply: false
---

Read \`.car-audit/skill/SKILL.md\` first and follow its Mode Router and Domain Playbook Router strictly.
Load only the exact files listed for the current turn in a single parallel batch.
`;
  fs.writeFileSync(rulePath, mdc, "utf-8");
  return rulePath;
}

function cmdInit(flags) {
  const target = flags.target;
  if (!target || !TARGET_MAP[target]) {
    console.error(`Error: specify --target <${Object.keys(TARGET_MAP).join("|")}>`);
    process.exit(1);
  }
  const workspace = path.resolve(flags.dir || process.cwd());
  const dest = path.join(workspace, TARGET_MAP[target]);

  if (fs.existsSync(dest) && !flags.force) {
    console.error(`Error: ${dest} already exists. Use --force to overwrite or run 'car-audit update' to preserve evolution/.`);
    process.exit(1);
  }

  const { copied } = copySkill(SKILL_SRC, dest, { preserveEvolution: false });
  console.log(`Installed car-audit (${copied} files) → ${dest}`);

  if (target === "cursor") {
    const rulePath = writeCursorRule(workspace);
    console.log(`Generated Cursor rule entrypoint → ${rulePath}`);
  }
}

function cmdUpdate(flags) {
  const target = flags.target;
  if (!target || !TARGET_MAP[target]) {
    console.error(`Error: specify --target <${Object.keys(TARGET_MAP).join("|")}>`);
    process.exit(1);
  }
  const workspace = path.resolve(flags.dir || process.cwd());
  const dest = path.join(workspace, TARGET_MAP[target]);

  if (!fs.existsSync(dest)) {
    console.error(`Error: ${dest} not found. Run 'car-audit init --target ${target}' first.`);
    process.exit(1);
  }

  const { copied, skipped } = copySkill(SKILL_SRC, dest, { preserveEvolution: true });
  console.log(`Updated car-audit at ${dest}: ${copied} core files updated, ${skipped} local evolution/ files preserved.`);
}

function cmdLint(flags) {
  const skillDir = path.resolve(flags["skill-dir"] || SKILL_SRC);
  if (!fs.existsSync(skillDir)) {
    console.error(`Error: skill directory not found at ${skillDir}`);
    process.exit(1);
  }

  const files = walkFiles(skillDir);
  const fileSet = new Set(files);
  const errors = [];

  // 1. Validate SKILL.md frontmatter
  const skillMdPath = path.join(skillDir, "SKILL.md");
  if (!fs.existsSync(skillMdPath)) {
    errors.push("Missing SKILL.md");
  } else {
    const content = fs.readFileSync(skillMdPath, "utf-8");
    if (!/^---\r?\nname:\s*car-audit\r?\ndescription:\s*.+\r?\n---/m.test(content)) {
      errors.push("SKILL.md is missing valid YAML frontmatter (name: car-audit + description)");
    }
  }

  // 2. Enforce hard line budgets
  for (const rel of files) {
    if (!rel.endsWith(".md")) continue;
    const text = fs.readFileSync(path.join(skillDir, rel), "utf-8");
    const lines = text.split(/\r?\n/).length;

    if (LINE_CAPS[rel] && lines > LINE_CAPS[rel]) {
      errors.push(`Line cap exceeded: ${rel} has ${lines} lines (cap: <= ${LINE_CAPS[rel]})`);
    }

    if (rel.startsWith("playbooks/")) {
      if (lines > PLAYBOOK_LINE_CAP) {
        errors.push(`Playbook line cap exceeded: ${rel} has ${lines} lines (cap: <= ${PLAYBOOK_LINE_CAP})`);
      }
      const learnedIdx = text.indexOf("## Learned Edge Cases");
      if (learnedIdx === -1) {
        errors.push(`Playbook missing '## Learned Edge Cases' section: ${rel}`);
      } else {
        const bullets = text
          .slice(learnedIdx)
          .split(/\r?\n/)
          .filter((l) => /^\s*-\s+/.test(l)).length;
        if (bullets > PLAYBOOK_LEARNED_CAP) {
          errors.push(`Learned Edge Cases cap exceeded: ${rel} has ${bullets} bullets (cap: <= ${PLAYBOOK_LEARNED_CAP})`);
        }
      }
    }

    // 3. Check internal relative markdown references (skip changelog.md which records historically deleted files)
    if (rel !== "evolution/changelog.md") {
      const refRegex = /`((?:modes|core|catalogs|playbooks|evolution|examples)\/[a-zA-Z0-9_.-]+\.md)`/g;
      let match;
      while ((match = refRegex.exec(text)) !== null) {
        const refPath = match[1];
        if (!fileSet.has(refPath)) {
          errors.push(`Broken internal reference in ${rel}: '${refPath}' does not exist`);
        }
      }
    }
  }

  // 4. Enforce candidate-rules.md entry cap
  const candPath = path.join(skillDir, "evolution/candidate-rules.md");
  if (fs.existsSync(candPath)) {
    const candText = fs.readFileSync(candPath, "utf-8");
    const entries = candText
      .split(/\r?\n/)
      .filter((l) => /^\|\s*CR-\d+\s*\|/.test(l)).length;
    if (entries > CANDIDATE_ENTRY_CAP) {
      errors.push(`Candidate rules cap exceeded: ${entries} entries (cap: <= ${CANDIDATE_ENTRY_CAP})`);
    }
  }

  if (errors.length > 0) {
    console.error(`car-audit lint FAILED (${errors.length} issue${errors.length === 1 ? "" : "s"}):\n`);
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }

  console.log(`car-audit lint PASSED (${files.length} files verified; all line caps & internal links valid).`);
}

function cmdStatus(flags) {
  const skillDir = path.resolve(flags["skill-dir"] || SKILL_SRC);
  const changelogPath = path.join(skillDir, "evolution/changelog.md");
  const candPath = path.join(skillDir, "evolution/candidate-rules.md");

  const changelog = fs.existsSync(changelogPath) ? fs.readFileSync(changelogPath, "utf-8") : "";
  const compMatch = changelog.match(/\*\*Promotions since last compaction:\*\*\s*(\d+\s*\/\s*\d+)/);
  const verMatch = changelog.match(/-\s+\*\*(v[\d.]+)\s*\(([^)]+)\)/);

  const cand = fs.existsSync(candPath) ? fs.readFileSync(candPath, "utf-8") : "";
  const staged = cand.split(/\r?\n/).filter((l) => /^\|\s*CR-\d+\s*\|/.test(l)).length;
  const playbooks = walkFiles(path.join(skillDir, "playbooks")).length;

  console.log(`car-audit status (${skillDir})`);
  console.log(`  Version:       ${verMatch ? `${verMatch[1]} (${verMatch[2]})` : "unknown"}`);
  console.log(`  Playbooks:     ${playbooks}`);
  console.log(`  Staged rules:  ${staged} / ${CANDIDATE_ENTRY_CAP}`);
  console.log(`  Compaction:    ${compMatch ? compMatch[1] : "unknown"}`);
}

const { cmd, flags } = parseArgs(process.argv.slice(2));
switch (cmd) {
  case "init":
    cmdInit(flags);
    break;
  case "update":
    cmdUpdate(flags);
    break;
  case "lint":
    cmdLint(flags);
    break;
  case "status":
    cmdStatus(flags);
    break;
  default:
    printHelp();
    break;
}
