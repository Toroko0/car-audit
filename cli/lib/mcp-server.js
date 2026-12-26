"use strict";

const fs = require("fs");
const path = require("path");
const {
  OVERLAY_SPECS,
  asciiCompare,
  routeArtifacts,
  normalizeRoutingLeaves
} = require("./router");
const {
  PKG_VERSION,
  loadCatalog,
  loadRulesIndex,
  analyzeGitDiff,
  findingsToSarif,
  validateSarif
} = require("./diff-sarif");
const { verifyReport } = require("./report-verifier");

const DEFAULT_SKILL_DIR = path.resolve(__dirname, "..", "..", "skill");
const SUPPORTED_PROTOCOL_VERSIONS = ["2025-03-26", "2024-11-05"];
const PROTOCOL_VERSION = "2024-11-05";
const MAX_FRAME_BYTES = 16 * 1024 * 1024;

function loadOptionalModule(relPath) {
  try {
    return require(relPath);
  } catch (err) {
    if (err && err.code === "MODULE_NOT_FOUND") return null;
    throw err;
  }
}

const MCP_TOOLS = [
  {
    name: "car_audit_route",
    description:
      "Deterministically route file paths, intent queries, content hints, or diffs to primary structural leaf playbooks and budget-ranked cross-cutting Risk Overlays.",
    inputSchema: {
      type: "object",
      properties: {
        files: {
          type: "array",
          items: { type: "string" },
          description: "Target file paths to route (e.g. ['src/api/payments.ts', 'Dockerfile'])."
        },
        intent: {
          type: "string",
          description: "Artifact topic, query, or plan summary (e.g. 'SaaS pricing overhaul')."
        },
        content_hints: {
          type: "string",
          description: "Optional snippet or code context for signal boosting."
        },
        diff: {
          type: "string",
          description: "Optional unified git diff (added '+' lines scanned for routing & overlay signals)."
        },
        pillar: {
          type: "string",
          description: "Optional pillar filter (e.g. 'technology', 'business-and-finance')."
        },
        max_leaves: {
          type: "integer",
          minimum: 1,
          maximum: 25,
          description: "Maximum number of leaf playbooks to return (default: 3)."
        },
        max_overlays: {
          type: "integer",
          minimum: 0,
          maximum: 10,
          description: "Maximum number of Risk Overlays to attach (default: 4)."
        }
      },
      additionalProperties: false
    }
  },
  {
    name: "car_audit_rules",
    description:
      "Retrieve top-K relevant audit rules from the compiled v4.0.0 rule index (token-budgeted, typically 400–2500 tokens) instead of dumping full leaf markdown files.",
    inputSchema: {
      type: "object",
      properties: {
        files: {
          type: "array",
          items: { type: "string" },
          description: "Target file paths."
        },
        query: {
          type: "string",
          description: "Search or intent query."
        },
        content_hints: {
          type: "string",
          description: "Optional code/plan context."
        },
        diff: {
          type: "string",
          description: "Optional unified git diff."
        },
        leaves: {
          type: "array",
          items: { type: "string" },
          description: "Optional leaf IDs to filter/prioritize."
        },
        overlays: {
          type: "array",
          items: { type: "string" },
          description: "Optional overlay IDs."
        },
        max_rules: {
          type: "integer",
          minimum: 1,
          maximum: 60,
          description: "Maximum rules to return (default: 25)."
        },
        max_tokens: {
          type: "integer",
          minimum: 200,
          maximum: 8000,
          description: "Approximate token budget cap (default: 2500)."
        }
      },
      additionalProperties: false
    }
  },
  {
    name: "car_audit_prescan",
    description:
      "Run zero-dependency deterministic static pre-scan detectors on files or unified git diffs to produce OBSERVED defect anchors before LLM auditing.",
    inputSchema: {
      type: "object",
      properties: {
        files: {
          type: "array",
          items: {
            type: "object",
            properties: {
              path: { type: "string" },
              content: { type: "string" }
            },
            required: ["path", "content"],
            additionalProperties: false
          },
          description: "Files with content to scan."
        },
        diff: {
          type: "string",
          description: "Unified git diff text to scan."
        }
      },
      additionalProperties: false
    }
  },
  {
    name: "car_audit_playbook",
    description:
      "Fetch a CAR Audit leaf playbook, cross-cutting risk overlay, or first-principles fallback. Supports optional section filtering and character cap.",
    inputSchema: {
      type: "object",
      properties: {
        id: {
          type: "string",
          description:
            "Leaf ID (e.g. 'technology/software/backend/apis-and-contracts'), relative path ('playbooks/...' or 'overlays/security.md'), or 'fallback'."
        },
        section: {
          type: "string",
          description: "Optional H2 section name to return (e.g. 'Typical Failures', 'Edge Cases')."
        },
        max_chars: {
          type: "integer",
          minimum: 200,
          maximum: 60000,
          description: "Optional maximum character cap for returned markdown."
        }
      },
      required: ["id"],
      additionalProperties: false
    }
  },
  {
    name: "car_audit_pipeline",
    description:
      "Load CAR Audit execution mode instructions and output specification for 'audit', 'apply', or 'retro' mode.",
    inputSchema: {
      type: "object",
      properties: {
        mode: {
          type: "string",
          enum: ["audit", "apply", "retro"],
          description: "Execution mode to load (default: 'audit')."
        }
      },
      additionalProperties: false
    }
  },
  {
    name: "car_audit_diff",
    description:
      "Analyze current git diff (staged, base branch/ref, or working tree incl. untracked files) and return changed files, pre-scan anchors, matched leaves/rules, risk overlays, and a nonce-isolated prompt bundle.",
    inputSchema: {
      type: "object",
      properties: {
        cwd: {
          type: "string",
          description: "Repository working directory (confined to allowed roots when configured)."
        },
        base: {
          type: "string",
          description: "Base git ref/commit to diff against (e.g. 'main', 'HEAD~1')."
        },
        staged: {
          type: "boolean",
          description: "Diff only staged changes (--cached)."
        },
        pillar: {
          type: "string",
          description: "Optional pillar filter for leaf routing."
        },
        use_rules_slice: {
          type: "boolean",
          description: "Use token-budgeted rule slice in promptBundle instead of full leaf markdown."
        }
      },
      additionalProperties: false
    }
  },
  {
    name: "car_audit_verify_report",
    description:
      "Verify a structured CAR Audit report JSON: validates evidence_quote existence, line bounds, guard_search_proof presence, and computes authoritative BLOCK/REVISE/PASS verdict.",
    inputSchema: {
      type: "object",
      properties: {
        report: {
          type: "object",
          description: "CAR Audit report JSON object containing a 'findings' array."
        },
        diff: {
          type: "string",
          description: "Optional diff text to verify evidence quotes against."
        },
        target_files: {
          type: "object",
          description: "Optional map of { relativePath: content } to verify quotes and line bounds."
        }
      },
      required: ["report"],
      additionalProperties: false
    }
  },
  {
    name: "car_audit_sarif",
    description:
      "Convert a structured CAR Audit report JSON into validated SARIF v2.1.0 with stable fingerprints and safe %SRCROOT% URIs.",
    inputSchema: {
      type: "object",
      properties: {
        report: {
          type: "object",
          description: "CAR Audit report JSON object containing a 'findings' array."
        }
      },
      required: ["report"],
      additionalProperties: false
    }
  },
  {
    name: "car_audit_status",
    description:
      "Return CAR Audit CLI version, live atlas counts, rules.json count, SKILL.md lines, candidate counts, index parity, and overlays.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false
    }
  }
];

function toolResultText(text, isError = false) {
  const res = {
    content: [{ type: "text", text: String(text) }]
  };
  if (isError) res.isError = true;
  return res;
}

function resolveSafeCwd(requestedCwd, allowedRoots) {
  const candidate = requestedCwd && typeof requestedCwd === "string" && requestedCwd.trim()
    ? requestedCwd.trim()
    : process.cwd();
  if (candidate.includes("\0")) {
    throw new Error("Invalid cwd containing NUL byte.");
  }
  const resolved = path.resolve(candidate);
  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isDirectory()) {
    throw new Error(`Directory not found: ${candidate}`);
  }
  const realCandidate = fs.realpathSync(resolved);
  if (Array.isArray(allowedRoots) && allowedRoots.length > 0) {
    const ok = allowedRoots.some((root) => {
      try {
        const realRoot = fs.realpathSync(path.resolve(root));
        return realCandidate === realRoot || realCandidate.startsWith(realRoot + path.sep);
      } catch (_) {
        return false;
      }
    });
    if (!ok) {
      throw new Error(`cwd outside allowed workspace roots rejected: ${candidate}`);
    }
  }
  return realCandidate;
}

function resolveSafeSkillFile(skillDir, rawInput) {
  if (typeof rawInput !== "string" || !rawInput.trim()) {
    throw new Error("Playbook id must be a non-empty string.");
  }
  const input = rawInput.trim();
  if (
    input.includes("\0") ||
    input.includes("\\") ||
    input.split("/").some((seg) => seg === "..") ||
    input.includes("..") ||
    path.isAbsolute(input) ||
    /^[A-Za-z]:/.test(input)
  ) {
    throw new Error(`Invalid or unsafe playbook path rejected: ${input}`);
  }

  let relPath;
  if (
    input === "fallback" ||
    input === "_first-principles-fallback" ||
    input === "playbooks/_first-principles-fallback.md"
  ) {
    relPath = "playbooks/_first-principles-fallback.md";
  } else if (input.startsWith("overlays/")) {
    relPath = input.endsWith(".md") ? input : `${input}.md`;
  } else if (input.startsWith("playbooks/")) {
    relPath = input.endsWith(".md") ? input : `${input}.md`;
  } else if (
    OVERLAY_SPECS.some((o) => o.id === input || o.id + ".md" === input)
  ) {
    const cleanOverlay = input.endsWith(".md") ? input : `${input}.md`;
    relPath = `overlays/${cleanOverlay}`;
  } else {
    relPath = `playbooks/${input.endsWith(".md") ? input : `${input}.md`}`;
  }

  const resolvedBase = path.resolve(skillDir);
  const resolvedTarget = path.resolve(resolvedBase, relPath);
  if (!resolvedTarget.startsWith(resolvedBase + path.sep)) {
    throw new Error(`Path traversal rejected: ${input}`);
  }
  if (!fs.existsSync(resolvedTarget)) {
    throw new Error(`Playbook not found: ${relPath}`);
  }

  const realBase = fs.realpathSync(resolvedBase);
  const realTarget = fs.realpathSync(resolvedTarget);
  if (!realTarget.startsWith(realBase + path.sep)) {
    throw new Error(`Symlink escape rejected: ${input}`);
  }
  const stat = fs.statSync(realTarget);
  if (!stat.isFile()) {
    throw new Error(`Target is not a file: ${relPath}`);
  }

  return { relPath, absPath: realTarget };
}

function extractMarkdownSection(content, sectionName) {
  const target = String(sectionName || "").trim().toLowerCase();
  if (!target) return content;
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let capturing = false;
  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      if (capturing) break;
      const heading = h2[1].trim().toLowerCase();
      if (heading === target || heading.includes(target)) {
        capturing = true;
        out.push(line);
      }
      continue;
    }
    if (capturing) out.push(line);
  }
  return out.length > 0 ? out.join("\n").trim() + "\n" : null;
}

function readRequiredFiles(skillDir, relPaths) {
  const resolvedBase = path.resolve(skillDir);
  const realBase = fs.realpathSync(resolvedBase);
  const sections = [];
  for (const rel of relPaths) {
    const abs = path.resolve(resolvedBase, rel);
    if (!abs.startsWith(resolvedBase + path.sep) || !fs.existsSync(abs)) {
      throw new Error(`Missing pipeline file: ${rel}`);
    }
    const realAbs = fs.realpathSync(abs);
    if (!realAbs.startsWith(realBase + path.sep)) {
      throw new Error(`Symlink escape rejected: ${rel}`);
    }
    const content = fs.readFileSync(realAbs, "utf8");
    sections.push(`<!-- ${rel} -->\n${content.trimEnd()}`);
  }
  return sections.join("\n\n---\n\n") + "\n";
}

function countLivePlaybooks(skillDir) {
  const pbDir = path.join(skillDir, "playbooks");
  if (!fs.existsSync(pbDir)) return null;
  let leafCount = 0;
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (
        entry.isFile() &&
        entry.name.endsWith(".md") &&
        entry.name !== "_index.md" &&
        entry.name !== "_first-principles-fallback.md"
      ) {
        leafCount++;
      }
    }
  }
  walk(pbDir);
  return leafCount;
}

function buildStatusSummary(skillDir) {
  const treePath = path.join(skillDir, "tree.json");
  let counts = null;
  let pillars = [];

  if (fs.existsSync(treePath)) {
    try {
      const tree = JSON.parse(fs.readFileSync(treePath, "utf8"));
      if (tree && tree.counts) counts = tree.counts;
      if (tree && Array.isArray(tree.pillars)) {
        pillars = tree.pillars.map((p) => ({
          id: p.id,
          title: p.title,
          leaf_count: p.leaf_count
        }));
      }
    } catch (_) {
      // Fall back to catalog scan below
    }
  }

  if (!counts) {
    const catalog = loadCatalog(skillDir);
    const leaves = normalizeRoutingLeaves(catalog);
    const pillarCounts = new Map();
    const subdomainSet = new Set();
    for (const l of leaves) {
      pillarCounts.set(l.pillar, (pillarCounts.get(l.pillar) || 0) + 1);
      if (l.pillar && l.subdomain) {
        subdomainSet.add(`${l.pillar}/${l.subdomain}`);
      }
    }
    counts = {
      pillars: pillarCounts.size,
      subdomains: subdomainSet.size,
      leaves: leaves.length
    };
    pillars = Array.from(pillarCounts.entries())
      .sort((a, b) => asciiCompare(a[0], b[0]))
      .map(([id, leaf_count]) => ({ id, leaf_count }));
  }

  const liveLeafCount = countLivePlaybooks(skillDir);
  const indexInSync = liveLeafCount === null ? null : liveLeafCount === counts.leaves;

  const skillMdPath = path.join(skillDir, "SKILL.md");
  const skillMdLines = fs.existsSync(skillMdPath)
    ? fs.readFileSync(skillMdPath, "utf8").replace(/\r\n/g, "\n").trimEnd().split("\n").length
    : 0;

  const candDir = path.join(skillDir, "evolution", "candidates");
  const pendingCandidateFiles = fs.existsSync(candDir)
    ? fs.readdirSync(candDir).filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md").length
    : 0;

  const rulesIndex = loadRulesIndex(skillDir);
  const rulesCount = rulesIndex && Number.isInteger(rulesIndex.totalRules)
    ? rulesIndex.totalRules
    : rulesIndex && Array.isArray(rulesIndex.rules)
      ? rulesIndex.rules.length
      : 0;

  const overlaysDir = path.join(skillDir, "overlays");
  const overlays = fs.existsSync(overlaysDir)
    ? fs
        .readdirSync(overlaysDir)
        .filter((f) => f.endsWith(".md"))
        .sort(asciiCompare)
        .map((f) => `overlays/${f}`)
    : OVERLAY_SPECS.map((o) => o.path);

  return {
    name: "car-audit",
    version: PKG_VERSION,
    protocolVersion: PROTOCOL_VERSION,
    supportedProtocolVersions: SUPPORTED_PROTOCOL_VERSIONS,
    skillDir: path.resolve(skillDir),
    skillMdLines,
    indexInSync,
    liveLeafCount,
    rulesCount,
    pendingCandidateFiles,
    counts,
    pillars,
    overlays
  };
}

function createMcpHandler(skillDir = DEFAULT_SKILL_DIR, options = {}) {
  const resolvedSkillDir = path.resolve(skillDir || DEFAULT_SKILL_DIR);
  const allowedRoots = Array.isArray(options.allowedRoots)
    ? options.allowedRoots
    : null;

  return function handleJsonRpcMessage(req) {
    if (!req || typeof req !== "object" || req.jsonrpc !== "2.0" || typeof req.method !== "string") {
      return {
        jsonrpc: "2.0",
        id: req && req.id !== undefined ? req.id : null,
        error: { code: -32600, message: "Invalid Request" }
      };
    }

    const hasId = req.id !== undefined && req.id !== null;
    const method = req.method;

    // Notifications produce no response
    if (!hasId || method.startsWith("notifications/")) {
      return null;
    }

    switch (method) {
      case "initialize": {
        const reqVersion = req.params && typeof req.params.protocolVersion === "string"
          ? req.params.protocolVersion
          : PROTOCOL_VERSION;
        const negotiated = SUPPORTED_PROTOCOL_VERSIONS.includes(reqVersion)
          ? reqVersion
          : PROTOCOL_VERSION;
        return {
          jsonrpc: "2.0",
          id: req.id,
          result: {
            protocolVersion: negotiated,
            capabilities: {
              tools: {}
            },
            serverInfo: {
              name: "car-audit",
              version: PKG_VERSION
            }
          }
        };
      }

      case "ping":
        return {
          jsonrpc: "2.0",
          id: req.id,
          result: {}
        };

      case "tools/list":
        return {
          jsonrpc: "2.0",
          id: req.id,
          result: {
            tools: MCP_TOOLS
          }
        };

      case "tools/call": {
        const params = req.params && typeof req.params === "object" ? req.params : {};
        const toolName = params.name;
        const args = params.arguments && typeof params.arguments === "object" ? params.arguments : {};

        if (typeof toolName !== "string" || !toolName) {
          return {
            jsonrpc: "2.0",
            id: req.id,
            error: { code: -32602, message: "Missing tool name" }
          };
        }

        try {
          let result;
          switch (toolName) {
            case "car_audit_route": {
              const catalog = loadCatalog(resolvedSkillDir);
              const files = Array.isArray(args.files)
                ? args.files
                : typeof args.files === "string"
                  ? [args.files]
                  : [];
              const intent = typeof args.intent === "string" ? args.intent : "";
              const contentHints = typeof args.content_hints === "string" ? args.content_hints : "";
              const diff = typeof args.diff === "string" ? args.diff : "";
              const pillar = typeof args.pillar === "string" ? args.pillar : null;
              const maxLeaves =
                Number.isInteger(args.max_leaves) && args.max_leaves > 0
                  ? Math.min(args.max_leaves, 25)
                  : 3;
              const maxOverlays =
                Number.isInteger(args.max_overlays) && args.max_overlays >= 0
                  ? Math.min(args.max_overlays, 10)
                  : 4;

              const routed = routeArtifacts({
                catalog,
                index: catalog,
                files,
                query: intent,
                contentHints,
                diff,
                pillar,
                maxLeaves,
                maxOverlays
              });
              result = toolResultText(JSON.stringify(routed, null, 2));
              break;
            }

            case "car_audit_rules": {
              const compiler = loadOptionalModule("./rule-compiler");
              if (!compiler || typeof compiler.queryRules !== "function") {
                result = toolResultText("Error: rule-compiler module not available.", true);
                break;
              }
              let rulesIndex = loadRulesIndex(resolvedSkillDir);
              if (!rulesIndex && typeof compiler.compileRules === "function") {
                rulesIndex = compiler.compileRules(loadCatalog(resolvedSkillDir), resolvedSkillDir);
              }
              const maxRules = Number.isInteger(args.max_rules) && args.max_rules > 0
                ? Math.min(args.max_rules, 60)
                : 25;
              const maxTokens = Number.isInteger(args.max_tokens) && args.max_tokens >= 200
                ? Math.min(args.max_tokens, 8000)
                : 2500;
              const sliced = compiler.queryRules(rulesIndex, {
                files: Array.isArray(args.files) ? args.files : [],
                query: typeof args.query === "string" ? args.query : "",
                contentHints: typeof args.content_hints === "string" ? args.content_hints : "",
                diff: typeof args.diff === "string" ? args.diff : "",
                leaves: Array.isArray(args.leaves) ? args.leaves : undefined,
                overlays: Array.isArray(args.overlays) ? args.overlays : undefined,
                maxRules,
                maxTokens
              });
              const compactPayload = {
                totalMatched: sliced.totalMatched,
                approxTokens: sliced.approxTokens,
                budgetTokens: sliced.budgetTokens,
                leafIds: sliced.leafIds,
                overlays: sliced.overlays,
                rules: (sliced.rules || []).map((r) => ({
                  id: r.id,
                  leafId: r.leafId,
                  severity: r.severity,
                  ...(r.title ? { title: r.title } : {}),
                  text: r.text,
                  ...(r.fix ? { fix: r.fix } : {})
                }))
              };
              result = toolResultText(JSON.stringify(compactPayload));
              break;
            }

            case "car_audit_prescan": {
              const prescan = loadOptionalModule("./prescan");
              if (!prescan) {
                result = toolResultText("Error: prescan module not available.", true);
                break;
              }
              let findings = [];
              if (Array.isArray(args.files) && args.files.length > 0 && typeof prescan.prescanFiles === "function") {
                findings = findings.concat(prescan.prescanFiles(args.files));
              }
              if (typeof args.diff === "string" && args.diff.trim() && typeof prescan.prescanDiff === "function") {
                findings = findings.concat(prescan.prescanDiff(args.diff));
              }
              result = toolResultText(JSON.stringify({ count: findings.length, findings }, null, 2));
              break;
            }

            case "car_audit_playbook": {
              const { relPath, absPath } = resolveSafeSkillFile(resolvedSkillDir, args.id);
              let content = fs.readFileSync(absPath, "utf8");
              if (typeof args.section === "string" && args.section.trim()) {
                const sec = extractMarkdownSection(content, args.section);
                if (!sec) {
                  result = toolResultText(`Error: Section '${args.section}' not found in ${relPath}.`, true);
                  break;
                }
                content = sec;
              }
              if (Number.isInteger(args.max_chars) && args.max_chars >= 200 && content.length > args.max_chars) {
                content = content.slice(0, args.max_chars - 24).trimEnd() + "\n... [truncated]\n";
              }
              result = toolResultText(content);
              break;
            }

            case "car_audit_pipeline": {
              const mode = String(args.mode || "audit").trim().toLowerCase();
              if (mode === "audit") {
                result = toolResultText(
                  readRequiredFiles(resolvedSkillDir, [
                    "modes/audit-pipeline.md",
                    "core/report-spec.md"
                  ])
                );
              } else if (mode === "apply") {
                result = toolResultText(
                  readRequiredFiles(resolvedSkillDir, ["modes/apply-mode.md"])
                );
              } else if (mode === "retro") {
                result = toolResultText(
                  readRequiredFiles(resolvedSkillDir, [
                    "modes/retro-mode.md",
                    "evolution/promotion-policy.md"
                  ])
                );
              } else {
                result = toolResultText(
                  `Error: Unknown mode '${mode}'. Expected 'audit', 'apply', or 'retro'.`,
                  true
                );
              }
              break;
            }

            case "car_audit_diff": {
              const safeCwd = resolveSafeCwd(args.cwd, allowedRoots);
              const diffRes = analyzeGitDiff({
                cwd: safeCwd,
                base: typeof args.base === "string" && args.base.trim() ? args.base : null,
                staged: Boolean(args.staged),
                skillDir: resolvedSkillDir,
                pillar: typeof args.pillar === "string" && args.pillar.trim() ? args.pillar : null,
                useRulesSlice: Boolean(args.use_rules_slice)
              });
              result = toolResultText(JSON.stringify(diffRes, null, 2));
              break;
            }

            case "car_audit_verify_report": {
              const verification = verifyReport(args.report, {
                diffText: typeof args.diff === "string" ? args.diff : undefined,
                targetFiles: args.target_files && typeof args.target_files === "object" ? args.target_files : undefined
              });
              result = toolResultText(JSON.stringify(verification, null, 2), !verification.valid);
              break;
            }

            case "car_audit_sarif": {
              const sarif = findingsToSarif(args.report, PKG_VERSION);
              const check = validateSarif(sarif);
              if (!check.valid) {
                result = toolResultText(`Error: Generated SARIF failed validation: ${check.errors.join("; ")}`, true);
              } else {
                result = toolResultText(JSON.stringify(sarif, null, 2));
              }
              break;
            }

            case "car_audit_status": {
              const status = buildStatusSummary(resolvedSkillDir);
              result = toolResultText(JSON.stringify(status, null, 2));
              break;
            }

            default:
              return {
                jsonrpc: "2.0",
                id: req.id,
                error: { code: -32602, message: `Unknown tool: ${toolName}` }
              };
          }

          return {
            jsonrpc: "2.0",
            id: req.id,
            result
          };
        } catch (err) {
          return {
            jsonrpc: "2.0",
            id: req.id,
            result: toolResultText(`Error: ${err.message}`, true)
          };
        }
      }

      default:
        return {
          jsonrpc: "2.0",
          id: req.id,
          error: { code: -32601, message: `Method not found: ${method}` }
        };
    }
  };
}

function encodeFrame(payloadObj, framing) {
  const body = JSON.stringify(payloadObj);
  if (framing === "lsp") {
    const byteLen = Buffer.byteLength(body, "utf8");
    return `Content-Length: ${byteLen}\r\n\r\n${body}`;
  }
  return `${body}\n`;
}

function isLspHeaderStart(buf) {
  // Match Content-Length: or Content-Type: even when Content-Type precedes Content-Length
  const probe = buf.subarray(0, Math.min(buf.length, 128)).toString("ascii");
  return /^(?:Content-Length|Content-Type)\s*:/i.test(probe);
}

function createFrameParser(onMessage, opts = {}) {
  const maxFrameBytes = Number.isInteger(opts.maxFrameBytes) && opts.maxFrameBytes > 0
    ? opts.maxFrameBytes
    : MAX_FRAME_BYTES;
  let buf = Buffer.alloc(0);

  function drain(isEof) {
    while (buf.length > 0) {
      let start = 0;
      while (start < buf.length && (buf[start] === 0x0d || buf[start] === 0x0a)) {
        start++;
      }
      if (start > 0) buf = buf.subarray(start);
      if (buf.length === 0) break;

      if (isLspHeaderStart(buf)) {
        let sepIdx = buf.indexOf("\r\n\r\n");
        let sepLen = 4;
        if (sepIdx === -1) {
          sepIdx = buf.indexOf("\n\n");
          sepLen = 2;
        }
        if (sepIdx === -1) {
          if (buf.length > maxFrameBytes) {
            buf = Buffer.alloc(0);
            onMessage(null, "lsp", new Error("Header exceeds maximum allowed size"));
          }
          break;
        }

        const headerText = buf.subarray(0, sepIdx).toString("ascii");
        const lenMatches = headerText.match(/Content-Length\s*:\s*([^\r\n]+)/gi) || [];
        if (lenMatches.length === 0) {
          buf = buf.subarray(sepIdx + sepLen);
          onMessage(null, "lsp", new Error("Missing Content-Length header"));
          continue;
        }
        const parsedLengths = lenMatches.map((line) => {
          const m = line.match(/Content-Length\s*:\s*(\d+)\s*$/i);
          return m ? Number(m[1]) : NaN;
        });
        if (
          parsedLengths.some((n) => !Number.isInteger(n) || n < 0) ||
          new Set(parsedLengths).size !== 1
        ) {
          buf = buf.subarray(sepIdx + sepLen);
          onMessage(null, "lsp", new Error("Invalid or conflicting Content-Length header"));
          continue;
        }

        const contentLength = parsedLengths[0];
        if (contentLength > maxFrameBytes) {
          buf = Buffer.alloc(0);
          onMessage(null, "lsp", new Error(`Content-Length ${contentLength} exceeds max ${maxFrameBytes} bytes`));
          break;
        }

        const bodyStart = sepIdx + sepLen;
        if (buf.length < bodyStart + contentLength) break;

        if (contentLength === 0) {
          buf = buf.subarray(bodyStart);
          continue;
        }

        const bodyStr = buf.subarray(bodyStart, bodyStart + contentLength).toString("utf8");
        buf = buf.subarray(bodyStart + contentLength);
        onMessage(bodyStr, "lsp", null);
      } else {
        const nlIdx = buf.indexOf("\n");
        if (nlIdx === -1) {
          if (buf.length > maxFrameBytes) {
            buf = Buffer.alloc(0);
            onMessage(null, "ndjson", new Error(`Frame exceeds max ${maxFrameBytes} bytes`));
            break;
          }
          if (isEof) {
            const tail = buf.toString("utf8").trim();
            buf = Buffer.alloc(0);
            if (tail) onMessage(tail, "ndjson", null);
          }
          break;
        }
        if (nlIdx > maxFrameBytes) {
          buf = buf.subarray(nlIdx + 1);
          onMessage(null, "ndjson", new Error(`Frame exceeds max ${maxFrameBytes} bytes`));
          continue;
        }
        const line = buf.subarray(0, nlIdx).toString("utf8").trim();
        buf = buf.subarray(nlIdx + 1);
        if (line) onMessage(line, "ndjson", null);
      }
    }
  }

  return {
    feed(chunk) {
      const piece = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk), "utf8");
      if (buf.length + piece.length > maxFrameBytes * 2) {
        buf = Buffer.alloc(0);
        onMessage(null, "ndjson", new Error(`Buffer overflow exceeds max ${maxFrameBytes * 2} bytes`));
        return;
      }
      buf = Buffer.concat([buf, piece]);
      drain(false);
    },
    end() {
      drain(true);
    }
  };
}

function startMcpServer(skillDir = DEFAULT_SKILL_DIR, input = process.stdin, output = process.stdout, options = {}) {
  const handle = createMcpHandler(skillDir, options);

  const parser = createFrameParser((rawText, framing, frameErr) => {
    if (frameErr) {
      output.write(
        encodeFrame(
          { jsonrpc: "2.0", id: null, error: { code: -32700, message: frameErr.message } },
          framing
        )
      );
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (_) {
      output.write(
        encodeFrame(
          { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
          framing
        )
      );
      return;
    }

    if (Array.isArray(parsed)) {
      if (parsed.length === 0) {
        output.write(
          encodeFrame(
            { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request" } },
            framing
          )
        );
        return;
      }
      const responses = parsed.map((item) => handle(item)).filter(Boolean);
      if (responses.length > 0) {
        output.write(encodeFrame(responses, framing));
      }
      return;
    }

    const response = handle(parsed);
    if (response) {
      output.write(encodeFrame(response, framing));
    }
  }, options);

  input.on("data", (chunk) => parser.feed(chunk));
  input.on("end", () => parser.end());

  return parser;
}

module.exports = {
  PROTOCOL_VERSION,
  SUPPORTED_PROTOCOL_VERSIONS,
  MAX_FRAME_BYTES,
  MCP_TOOLS,
  createMcpHandler,
  createFrameParser,
  encodeFrame,
  startMcpServer
};
