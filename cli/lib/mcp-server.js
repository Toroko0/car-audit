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
  analyzeGitDiff
} = require("./diff-sarif");

const DEFAULT_SKILL_DIR = path.resolve(__dirname, "..", "..", "skill");
const PROTOCOL_VERSION = "2024-11-05";
const MAX_FRAME_BYTES = 4 * 1024 * 1024;

const MCP_TOOLS = [
  {
    name: "car_audit_route",
    description:
      "Deterministically route file paths, intent queries, or artifact types to 1 primary structural leaf playbook and up to 2 cross-cutting Risk Overlays.",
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
        pillar: {
          type: "string",
          description: "Optional pillar filter (e.g. 'technology', 'business-and-finance')."
        },
        max_leaves: {
          type: "integer",
          minimum: 1,
          maximum: 25,
          description: "Maximum number of leaf playbooks to return (default: 3)."
        }
      },
      additionalProperties: false
    }
  },
  {
    name: "car_audit_playbook",
    description:
      "Fetch the full markdown of a CAR Audit leaf playbook, cross-cutting risk overlay, or first-principles fallback.",
    inputSchema: {
      type: "object",
      properties: {
        id: {
          type: "string",
          description:
            "Leaf ID (e.g. 'technology/software/backend/apis-and-contracts'), relative path ('playbooks/...' or 'overlays/security.md'), or 'fallback'."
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
      "Analyze current git diff (staged, base branch/ref, or working tree) and return changed files, matched leaves, risk overlays, and a ready-to-audit prompt bundle.",
    inputSchema: {
      type: "object",
      properties: {
        cwd: {
          type: "string",
          description: "Repository working directory (defaults to process.cwd())."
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
        }
      },
      additionalProperties: false
    }
  },
  {
    name: "car_audit_status",
    description:
      "Return CAR Audit CLI version, atlas counts (pillars, subdomains, leaves), available pillars, and risk overlays.",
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

function resolveSafeSkillFile(skillDir, rawInput) {
  if (typeof rawInput !== "string" || !rawInput.trim()) {
    throw new Error("Playbook id must be a non-empty string.");
  }
  const input = rawInput.trim();
  if (
    input.includes("\0") ||
    input.includes("\\") ||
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

function readRequiredFiles(skillDir, relPaths) {
  const sections = [];
  for (const rel of relPaths) {
    const resolvedBase = path.resolve(skillDir);
    const abs = path.resolve(resolvedBase, rel);
    if (!abs.startsWith(resolvedBase + path.sep) || !fs.existsSync(abs)) {
      throw new Error(`Missing pipeline file: ${rel}`);
    }
    const content = fs.readFileSync(abs, "utf8");
    sections.push(`<!-- ${rel} -->\n${content.trimEnd()}`);
  }
  return sections.join("\n\n---\n\n") + "\n";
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
    skillDir: path.resolve(skillDir),
    counts,
    pillars,
    overlays
  };
}

function createMcpHandler(skillDir = DEFAULT_SKILL_DIR, opts = {}) {
  const resolvedSkillDir = path.resolve(skillDir || DEFAULT_SKILL_DIR);
  const allowedCwd = opts && opts.allowedCwd ? path.resolve(opts.allowedCwd) : process.cwd();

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

    // Notifications produce no response (only when no request id is present)
    if (!hasId) {
      return null;
    }

    switch (method) {
      case "initialize":
        return {
          jsonrpc: "2.0",
          id: req.id,
          result: {
            protocolVersion: PROTOCOL_VERSION,
            capabilities: {
              tools: {}
            },
            serverInfo: {
              name: "car-audit",
              version: PKG_VERSION
            }
          }
        };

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
              const pillar = typeof args.pillar === "string" ? args.pillar : null;
              const maxLeaves =
                Number.isInteger(args.max_leaves) && args.max_leaves > 0
                  ? Math.min(args.max_leaves, 25)
                  : 3;

              const routed = routeArtifacts({
                catalog,
                files,
                query: intent,
                pillar,
                maxLeaves,
                maxOverlays: 2
              });
              result = toolResultText(JSON.stringify(routed, null, 2));
              break;
            }

            case "car_audit_playbook": {
              const { absPath } = resolveSafeSkillFile(resolvedSkillDir, args.id);
              const content = fs.readFileSync(absPath, "utf8");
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
              const diffRes = analyzeGitDiff({
                cwd: typeof args.cwd === "string" && args.cwd.trim() ? args.cwd : allowedCwd,
                allowedCwd,
                base: typeof args.base === "string" && args.base.trim() ? args.base : null,
                staged: Boolean(args.staged),
                skillDir: resolvedSkillDir,
                pillar: typeof args.pillar === "string" && args.pillar.trim() ? args.pillar : null
              });
              result = toolResultText(JSON.stringify(diffRes, null, 2));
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

function createFrameParser(onMessage, maxFrameBytes = MAX_FRAME_BYTES) {
  let buf = Buffer.alloc(0);

  function drain(isEof) {
    while (buf.length > 0) {
      let start = 0;
      while (start < buf.length && (buf[start] === 0x0d || buf[start] === 0x0a)) {
        start++;
      }
      if (start > 0) buf = buf.subarray(start);
      if (buf.length === 0) break;

      const probe = buf.subarray(0, Math.min(buf.length, 64)).toString("ascii");
      if (/^Content-Length\s*:/i.test(probe)) {
        let sepIdx = buf.indexOf("\r\n\r\n");
        let sepLen = 4;
        if (sepIdx === -1) {
          sepIdx = buf.indexOf("\n\n");
          sepLen = 2;
        }
        if (sepIdx === -1) {
          if (buf.length > maxFrameBytes) {
            buf = Buffer.alloc(0);
            onMessage(null, "lsp", new Error(`Frame header exceeds max size (${maxFrameBytes} bytes)`));
          }
          break;
        }

        const headerText = buf.subarray(0, sepIdx).toString("ascii");
        const lenMatch = headerText.match(/Content-Length\s*:\s*(\d+)/i);
        if (!lenMatch) {
          buf = buf.subarray(sepIdx + sepLen);
          onMessage(null, "lsp", new Error("Invalid Content-Length header"));
          continue;
        }

        const contentLength = Number(lenMatch[1]);
        if (!Number.isSafeInteger(contentLength) || contentLength < 0 || contentLength > maxFrameBytes) {
          buf = Buffer.alloc(0);
          onMessage(null, "lsp", new Error(`Content-Length exceeds max frame size (${maxFrameBytes} bytes)`));
          break;
        }
        const bodyStart = sepIdx + sepLen;
        if (buf.length < bodyStart + contentLength) break;

        const bodyStr = buf.subarray(bodyStart, bodyStart + contentLength).toString("utf8");
        buf = buf.subarray(bodyStart + contentLength);
        onMessage(bodyStr, "lsp", null);
      } else {
        const nlIdx = buf.indexOf("\n");
        if (nlIdx === -1) {
          if (isEof) {
            const tail = buf.toString("utf8").trim();
            buf = Buffer.alloc(0);
            if (tail) onMessage(tail, "ndjson", null);
          } else if (buf.length > maxFrameBytes) {
            buf = Buffer.alloc(0);
            onMessage(null, "ndjson", new Error(`Frame exceeds max size (${maxFrameBytes} bytes)`));
          }
          break;
        }
        const line = buf.subarray(0, nlIdx).toString("utf8").trim();
        buf = buf.subarray(nlIdx + 1);
        if (line) {
          if (Buffer.byteLength(line, "utf8") > maxFrameBytes) {
            onMessage(null, "ndjson", new Error(`Frame exceeds max size (${maxFrameBytes} bytes)`));
          } else {
            onMessage(line, "ndjson", null);
          }
        }
      }
    }
  }

  return {
    feed(chunk) {
      const piece = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk), "utf8");
      if (buf.length + piece.length > maxFrameBytes) {
        const probe = (buf.length > 0 ? buf : piece).subarray(0, 64).toString("ascii");
        const framing = /^Content-Length\s*:/i.test(probe) ? "lsp" : "ndjson";
        buf = Buffer.alloc(0);
        onMessage(null, framing, new Error(`Buffer exceeds max frame size (${maxFrameBytes} bytes)`));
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

function startMcpServer(
  skillDir = DEFAULT_SKILL_DIR,
  input = process.stdin,
  output = process.stdout,
  opts = {}
) {
  const handle = createMcpHandler(skillDir, opts);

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
  });

  input.on("data", (chunk) => parser.feed(chunk));
  input.on("end", () => parser.end());

  return parser;
}

module.exports = {
  PROTOCOL_VERSION,
  MAX_FRAME_BYTES,
  MCP_TOOLS,
  createMcpHandler,
  createFrameParser,
  encodeFrame,
  startMcpServer
};
