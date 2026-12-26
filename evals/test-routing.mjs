#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { routeArtifacts, titleCase } = require("../cli/lib/router.js");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const FIXTURES_DIR = path.join(__dirname, "fixtures");
const ROUTING_MAP_PATH = path.join(REPO_ROOT, "skill", "routing-map.json");
const TREE_PATH = path.join(REPO_ROOT, "skill", "tree.json");
const FALLBACK_LEAF = "playbooks/_first-principles-fallback.md";

const EXPECTED_OVERLAYS = {
  "03-flawed-payment-api.md": ["overlays/security.md", "overlays/data-integrity.md"],
  "04-flawed-agent-skill.md": ["overlays/security.md"],
};

function stripInlineComment(raw) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "\\" && inDouble) {
      i++;
      continue;
    }
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
    } else if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
    } else if (ch === "#" && !inSingle && !inDouble) {
      if (i === 0 || /\s/.test(raw[i - 1])) {
        return raw.slice(0, i).trim();
      }
    }
  }
  return raw.trim();
}

function parseScalar(raw) {
  const val = stripInlineComment(raw);
  if (val === "true") return true;
  if (val === "false") return false;
  if (
    (val.startsWith('"') && val.endsWith('"')) ||
    (val.startsWith("'") && val.endsWith("'"))
  ) {
    return val.slice(1, -1);
  }
  return val;
}

function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { error: "Missing leading YAML frontmatter delimiter (`---`)" };
  }
  const closeMatch = normalized.slice(4).match(/\n---(?:\n|$)/);
  if (!closeMatch) {
    return { error: "Missing closing YAML frontmatter delimiter (`---`)" };
  }

  const endIdx = 4 + closeMatch.index;
  const rawYaml = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + closeMatch[0].length);
  const data = {};
  const lines = rawYaml.split("\n");

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) {
      return { error: `Malformed YAML frontmatter line: ${line}` };
    }
    const key = line.slice(0, colonIdx).trim();
    const rest = stripInlineComment(line.slice(colonIdx + 1));

    if (rest.startsWith("[") && rest.endsWith("]")) {
      const inner = rest.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(",").map((s) => String(parseScalar(s)).trim()).filter(Boolean)
        : [];
    } else if (rest === "") {
      const arr = [];
      while (i + 1 < lines.length && /^\s*-\s+/.test(lines[i + 1])) {
        i++;
        arr.push(String(parseScalar(lines[i].replace(/^\s*-\s+/, ""))).trim());
      }
      data[key] = arr;
    } else {
      data[key] = parseScalar(rest);
    }
  }

  return { data, body };
}

function normalizeLeafKey(leafSpec) {
  const raw = String(leafSpec || "").trim().replace(/^\/+/, "");
  if (raw === FALLBACK_LEAF || `playbooks/${raw}` === FALLBACK_LEAF) {
    return FALLBACK_LEAF;
  }
  return raw.startsWith("playbooks/") ? raw : `playbooks/${raw}`;
}

function extractTitleQuery(body) {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const titleLine = lines.find((l) => /^#\s+/.test(l)) || "";
  return titleLine.replace(/^#+\s+/, "").trim();
}

export function loadCatalog(catalogInput = null) {
  let sourcePath = ROUTING_MAP_PATH;
  let parsed = catalogInput;

  if (!parsed) {
    sourcePath = fs.existsSync(ROUTING_MAP_PATH) ? ROUTING_MAP_PATH : TREE_PATH;
    if (!fs.existsSync(sourcePath)) {
      console.error("ERROR: Neither skill/routing-map.json nor skill/tree.json exists.");
      process.exit(1);
    }
    parsed = JSON.parse(fs.readFileSync(sourcePath, "utf8"));
  }

  const rawLeaves = Array.isArray(parsed) ? parsed : parsed.leaves;
  if (!Array.isArray(rawLeaves) || rawLeaves.length === 0) {
    if (!catalogInput) {
      console.error(`ERROR: ${path.relative(REPO_ROOT, sourcePath)} contains no leaves.`);
      process.exit(1);
    }
    throw new Error("Catalog contains no leaves.");
  }

  // Keep standalone v2 catalog intact (no tree.json enrichment) so we test
  // the real 1-hop compact routing-map.json contract end-to-end.
  const leaves = rawLeaves.map((entry) => {
    if (Array.isArray(entry)) {
      const id = String(entry[0] || "").trim();
      const parts = id.split("/").filter(Boolean);
      const slug = parts[parts.length - 1] || id;
      return {
        id,
        path: `playbooks/${id}.md`,
        pillar: parts[0] || "",
        subdomain: parts[1] || "",
        title: titleCase(slug),
        covers: "",
        tags: Array.isArray(entry[1]) ? entry[1].map((t) => String(t).trim()).filter(Boolean) : [],
        file_types: Array.isArray(entry[2]) ? entry[2].map((f) => String(f).trim()).filter(Boolean) : [],
      };
    }

    const rawPath = entry.path ? String(entry.path).trim() : "";
    const id = String(entry.id || rawPath.replace(/^playbooks\//, "").replace(/\.md$/, "")).trim();
    const parts = id.split("/").filter(Boolean);
    const slug = parts[parts.length - 1] || id;
    return {
      ...entry,
      id,
      path: rawPath || `playbooks/${id}.md`,
      pillar: entry.pillar || parts[0] || "",
      subdomain: entry.subdomain || parts[1] || "",
      title: entry.title || titleCase(slug),
      covers: entry.covers || "",
      tags: Array.isArray(entry.tags) ? entry.tags : [],
      file_types: Array.isArray(entry.file_types) ? entry.file_types : [],
    };
  });

  return { sourcePath, version: parsed.v || 1, catalog: parsed, leaves };
}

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
  return 5;
}

function main() {
  const topK = parseTopKArg();
  const { sourcePath, version, catalog, leaves } = loadCatalog();

  const files = fs
    .readdirSync(FIXTURES_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();

  console.log(
    `Loaded ${leaves.length} standalone leaves from ${path.relative(REPO_ROOT, sourcePath)} (format v${version}, router=cli/lib/router.js routeArtifacts, top-K=${topK})\n`
  );

  let passed = 0;
  let failed = 0;

  for (const file of files) {
    const content = fs.readFileSync(path.join(FIXTURES_DIR, file), "utf8");
    const parsed = parseFrontmatter(content);
    if (parsed.error) {
      failed++;
      console.error(`[FAIL] ${file}: ${parsed.error}`);
      continue;
    }

    const { data, body } = parsed;
    const expectedList = Array.isArray(data.expected_leaves)
      ? data.expected_leaves.map(normalizeLeafKey)
      : [normalizeLeafKey(data.expected_leaf)];
    const effectiveK = Math.max(topK, expectedList.length);
    const titleQuery = extractTitleQuery(body);
    const inputFiles = data.expected_file ? [data.expected_file] : [];

    // Full ranking via production router for accurate rank diagnostics
    const allRes = routeArtifacts({
      catalog,
      files: inputFiles,
      query: titleQuery,
      contentHints: body,
      maxLeaves: Infinity,
      maxOverlays: 2,
    });
    const ranked = allRes.leaves;
    const attachedOverlays = allRes.overlays;
    const attachedPaths = attachedOverlays.map((o) => o.path);

    const overlayErrors = [];
    if (attachedOverlays.length > 2) {
      overlayErrors.push(`attached ${attachedOverlays.length} overlays (cap <= 2)`);
    }
    for (const oPath of attachedPaths) {
      if (!fs.existsSync(path.join(REPO_ROOT, "skill", oPath))) {
        overlayErrors.push(`overlay missing on disk: skill/${oPath}`);
      }
    }
    if (EXPECTED_OVERLAYS[file]) {
      for (const reqOverlay of EXPECTED_OVERLAYS[file]) {
        if (!attachedPaths.includes(reqOverlay)) {
          overlayErrors.push(
            `expected overlay ${reqOverlay} (got [${attachedPaths.join(", ")}])`
          );
        }
      }
    }

    const overlayNote = attachedPaths.length ? ` | overlays=[${attachedPaths.join(", ")}]` : "";

    if (expectedList.length === 1 && expectedList[0] === FALLBACK_LEAF) {
      const top = ranked[0];
      if (allRes.usedFallback && overlayErrors.length === 0) {
        passed++;
        console.log(
          `[PASS] ${file} -> fallback triggered via routeArtifacts()${overlayNote}`
        );
      } else {
        failed++;
        if (!allRes.usedFallback) {
          console.error(
            `[FAIL] ${file} -> expected usedFallback=true, but top leaf ${top ? top.path : "<none>"} scored ${top ? top.score : 0}`
          );
        }
        if (overlayErrors.length > 0) {
          console.error(`[FAIL] ${file} -> overlay check failed: ${overlayErrors.join("; ")}`);
        }
      }
      continue;
    }

    const missing = [];
    const hitDetails = [];

    for (const targetPath of expectedList) {
      const idx = ranked.findIndex((r) => r.path === targetPath);
      const rank = idx === -1 ? -1 : idx + 1;
      const score = idx === -1 ? 0 : ranked[idx].score;
      hitDetails.push(`${targetPath.replace(/^playbooks\//, "")}@#${rank}(${score})`);
      if (rank === -1 || rank > effectiveK) {
        missing.push({ targetPath, rank, score });
      }
    }

    if (missing.length === 0 && overlayErrors.length === 0) {
      passed++;
      console.log(`[PASS] ${file} -> recall@${effectiveK}=100% [${hitDetails.join(", ")}]${overlayNote}`);
    } else {
      failed++;
      if (missing.length > 0) {
        const topPreview = ranked
          .slice(0, 3)
          .map((r, i) => `#${i + 1} ${r.path.replace(/^playbooks\//, "")}(${r.score})`)
          .join(", ");
        console.error(
          `[FAIL] ${file} -> missed top-${effectiveK}: ${missing
            .map((m) => `${m.targetPath}@#${m.rank}(${m.score})`)
            .join(", ")} | top3: [${topPreview}]`
        );
      }
      if (overlayErrors.length > 0) {
        console.error(`[FAIL] ${file} -> overlay check failed: ${overlayErrors.join("; ")}`);
      }
    }
  }

  console.log(`\nRouting Recall@${topK}: ${passed}/${files.length} fixtures passed, ${failed} failed.`);
  process.exit(failed > 0 ? 1 : 0);
}

const isEntrypoint =
  process.argv[1] &&
  fs.existsSync(process.argv[1]) &&
  fs.realpathSync(process.argv[1]) === fs.realpathSync(__filename);

if (isEntrypoint) {
  main();
}
