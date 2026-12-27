"use strict";

const fs = require("fs");
const path = require("path");
const {
  asciiCompare,
  matchFilePattern,
  extractAddedDiffLines,
  looksLikeUnifiedDiff,
  toPosix
} = require("./router");

const RULE_STOP_WORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "into", "when", "will",
  "have", "has", "are", "not", "but", "can", "may", "use", "used", "using",
  "without", "before", "after", "only", "all", "any", "per", "via", "should",
  "must", "never", "always", "avoid", "ensure", "check", "verify", "handle",
  "handling", "missing", "proper", "leads", "causes", "cause", "error",
  "errors", "failure", "failures", "issue", "issues", "risk", "risks", "code",
  "file", "files", "line", "lines", "data", "state", "system", "value", "values"
]);

const SLOP_PATTERNS = [
  /Improper handling of .+ configuration without defensive exception handling leads to runtime crashes or resource leaks\./i,
  /Using .+ without proper initialization or lifecycle boundary checks causes runtime instability/i
];

function sanitizeText(str) {
  return String(str || "")
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "")
    .replace(/\r\n/g, "\n")
    .trim();
}

function cleanDoublePrefix(line) {
  return sanitizeText(line)
    .replace(/^\*\*\[([^\]]+)\]\*\*:\s*-\s*\*\*[^*]+\*\*:\s*/, "**$1**: ")
    .replace(/^\*\*\[([^\]]+)\]\*\*:\s*/, "**$1**: ");
}

function isSlopRule(text) {
  const clean = sanitizeText(text);
  if (!clean || clean.length < 15) return true;
  if (/^\*?No promoted rules yet\.?\*?$/i.test(clean)) return true;
  return SLOP_PATTERNS.some((re) => re.test(clean));
}

function estimateTokens(text) {
  const str = typeof text === "string" ? text : JSON.stringify(text || "");
  return Math.ceil(str.length / 4);
}

function tokenizeRuleText(text) {
  const clean = sanitizeText(text)
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase();
  const seen = new Set();
  for (const tok of clean.split(/[^a-z0-9_-]+/)) {
    const t = tok.replace(/^[-_]+|[-_]+$/g, "");
    if (t.length < 2 || RULE_STOP_WORDS.has(t)) continue;
    seen.add(t);
    if (seen.size >= 36) break;
  }
  return Array.from(seen).sort(asciiCompare);
}

function inferSeverity(text, section) {
  const lower = String(text || "").toLowerCase();
  if (
    /\b(sqli|sql injection|rce|command injection|xss|ssrf|csrf|prompt injection|privilege escalation|auth bypass|secret|credential|private key|double charge|data loss|corruption|drop table|deadlock|outage|crash|oom|fatal|critical|blocker)\b/.test(
      lower
    )
  ) {
    return "critical";
  }
  if (section === "typical-failure") return "high";
  if (
    /\b(race condition|leak|timeout|replay|idempoten|unbounded|fallback|rollback|encryption|tls|injection|bypass|break|stale|drift|dos|exhaustion|freeze|anr|truncate|cascade|high)\b/.test(
      lower
    )
  ) {
    return "high";
  }
  if (section === "line-level" || section === "learned") return "medium";
  return "low";
}

function parseTitleAndFix(rawBullet) {
  const cleaned = cleanDoublePrefix(rawBullet);
  let title = "";
  let body = cleaned;
  let fix = "";

  const boldMatch = cleaned.match(/^\*\*([^*]{2,120})\*\*[:\s—–-]+([\s\S]+)$/);
  if (boldMatch) {
    title = sanitizeText(boldMatch[1]);
    body = sanitizeText(boldMatch[2]);
  } else {
    const arrowIdx = cleaned.indexOf("->");
    const firstSentence = (arrowIdx > 0 ? cleaned.slice(0, arrowIdx) : cleaned).split(/[.;]/)[0];
    title = sanitizeText(firstSentence).slice(0, 90);
  }

  const arrowParts = body.split(/\s*(?:->|→)\s*/);
  if (arrowParts.length >= 2) {
    fix = sanitizeText(arrowParts.slice(1).join(" -> "));
    body = sanitizeText(arrowParts[0]);
  } else {
    const fixMatch = body.match(/\b(?:Fix|Remedy|Mitigation|Instead|Use|Enforce):\s*([\s\S]+)$/i);
    if (fixMatch) {
      fix = sanitizeText(fixMatch[1]);
    }
  }

  if (!title) title = body.slice(0, 80);
  return { title, text: body, fix };
}

function extractMarkdownRules(mdContent, leaf) {
  const lines = sanitizeText(mdContent).split("\n");
  const rules = [];
  let section = "";

  // Strip YAML frontmatter
  let startIdx = 0;
  if (lines[0] === "---") {
    for (let i = 1; i < lines.length; i++) {
      if (lines[i] === "---") {
        startIdx = i + 1;
        break;
      }
    }
  }

  for (let i = startIdx; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const name = h2[1].toLowerCase();
      if (name.includes("typical failure")) section = "typical-failure";
      else if (name.includes("line-level") || name.includes("line level")) section = "line-level";
      else if (name.includes("learned edge")) section = "learned";
      else if (name.includes("edge case")) section = "edge-case";
      else if (name.includes("verification")) section = "verification";
      else section = "";
      continue;
    }

    if (!section || section === "verification") continue;

    if (section === "typical-failure" && line.startsWith("|")) {
      // Skip header and separator rows
      if (/^\|\s*:?-{2,}/.test(line)) continue;
      const cols = line
        .split("|")
        .slice(1, -1)
        .map((c) => sanitizeText(c));
      if (cols.length < 2) continue;
      if (/^failure(\s+mode)?$/i.test(cols[0]) || /^signal$/i.test(cols[1])) continue;
      const title = cols[0];
      const text = cols.length >= 3 ? `${cols[0]} — Signal: ${cols[1]} | Impact: ${cols[2]}` : `${cols[0]} — ${cols[1]}`;
      if (isSlopRule(text)) continue;
      rules.push({
        leafId: leaf.id,
        pillar: leaf.pillar || "",
        subdomain: leaf.subdomain || "",
        section,
        severity: inferSeverity(text, section),
        title,
        text,
        fix: cols[3] || "",
        fileTypes: Array.isArray(leaf.file_types) ? leaf.file_types : [],
        tags: Array.isArray(leaf.tags) ? leaf.tags : []
      });
      continue;
    }

    const bullet = line.match(/^[-*]\s+(.+)$/);
    if (!bullet) continue;
    const content = bullet[1].trim();
    if (/^\*\(Cap:/i.test(content) || /^<!--/.test(content)) continue;
    if (isSlopRule(content)) continue;

    const { title, text, fix } = parseTitleAndFix(content);
    if (isSlopRule(text)) continue;

    rules.push({
      leafId: leaf.id,
      pillar: leaf.pillar || "",
      subdomain: leaf.subdomain || "",
      section,
      severity: inferSeverity(`${title} ${text}`, section),
      title,
      text,
      fix,
      fileTypes: Array.isArray(leaf.file_types) ? leaf.file_types : [],
      tags: Array.isArray(leaf.tags) ? leaf.tags : []
    });
  }

  return rules;
}

function fingerprintRule(leafId, title, text) {
  const norm = `${leafId}::${sanitizeText(title).toLowerCase()}::${sanitizeText(text).toLowerCase()}`
    .replace(/[^a-z0-9:]+/g, " ")
    .trim();
  return norm.slice(0, 140);
}

function compileRules(treeIndex, skillDir) {
  const resolvedSkillDir = path.resolve(skillDir);
  const leaves = Array.isArray(treeIndex)
    ? treeIndex
    : treeIndex && Array.isArray(treeIndex.leaves)
      ? treeIndex.leaves
      : [];

  const seenFingerprints = new Set();
  const seenTextGlobal = new Set();
  const rawRules = [];

  // 1. Curated markdown leaves (highest trust / core invariants)
  for (const leaf of leaves) {
    if (!leaf || !leaf.id) continue;
    const relPath = leaf.path ? toPosix(leaf.path) : `playbooks/${leaf.id}.md`;
    const absPath = path.resolve(resolvedSkillDir, relPath);
    if (!absPath.startsWith(resolvedSkillDir + path.sep) || !fs.existsSync(absPath)) continue;
    let content;
    try {
      content = fs.readFileSync(absPath, "utf8");
    } catch (_) {
      continue;
    }
    for (const r of extractMarkdownRules(content, leaf)) {
      const fp = fingerprintRule(r.leafId, r.title, r.text);
      const textFp = sanitizeText(r.text).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 120);
      if (seenFingerprints.has(fp) || (textFp.length >= 40 && seenTextGlobal.has(textFp))) continue;
      seenFingerprints.add(fp);
      if (textFp.length >= 40) seenTextGlobal.add(textFp);
      rawRules.push(r);
    }
  }

  // 2. Long-tail unique rules from skill/rules-catalog.json (if present)
  const catalogPath = path.join(resolvedSkillDir, "rules-catalog.json");
  if (fs.existsSync(catalogPath)) {
    try {
      const cat = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
      const catRules = Array.isArray(cat) ? cat : Array.isArray(cat.rules) ? cat.rules : [];
      for (const entry of catRules) {
        if (!entry || !entry.leafId) continue;
        const title = sanitizeText(entry.title || "");
        const text = sanitizeText(entry.text || "");
        const fix = sanitizeText(entry.fix || "");
        if (isSlopRule(`${title} ${text}`)) continue;
        const fp = fingerprintRule(entry.leafId, title, text);
        const textFp = text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 120);
        if (seenFingerprints.has(fp) || (textFp.length >= 40 && seenTextGlobal.has(textFp))) continue;
        seenFingerprints.add(fp);
        if (textFp.length >= 40) seenTextGlobal.add(textFp);

        const parts = String(entry.leafId).split("/");
        const validSeverity = ["critical", "high", "medium", "low"].includes(String(entry.severity || "").toLowerCase())
          ? String(entry.severity).toLowerCase()
          : inferSeverity(`${title} ${text}`, "catalog");

        rawRules.push({
          origId: entry.id ? sanitizeText(entry.id) : "",
          leafId: sanitizeText(entry.leafId),
          pillar: sanitizeText(entry.pillar || parts[0] || ""),
          subdomain: sanitizeText(entry.subdomain || parts[1] || ""),
          section: sanitizeText(entry.section || "catalog"),
          severity: validSeverity,
          title: title || text.slice(0, 80),
          text,
          fix,
          fileTypes: Array.isArray(entry.fileTypes) ? entry.fileTypes.map(sanitizeText).filter(Boolean) : [],
          tags: Array.isArray(entry.tags) ? entry.tags.map((t) => sanitizeText(t).toLowerCase()).filter(Boolean) : []
        });
      }
    } catch (_) {
      // Ignore malformed optional rules-catalog.json rather than crashing index build
    }
  }

  // Deterministic ordering and stable IDs
  rawRules.sort(
    (a, b) =>
      asciiCompare(a.leafId, b.leafId) ||
      asciiCompare(a.section, b.section) ||
      asciiCompare(a.title, b.title) ||
      asciiCompare(a.text, b.text)
  );

  const usedIds = new Set();
  const rules = rawRules.map((r, idx) => {
    let id = r.origId && !usedIds.has(r.origId) ? r.origId : `R-${String(idx + 1).padStart(5, "0")}`;
    if (usedIds.has(id)) id = `R-${String(idx + 1).padStart(5, "0")}`;
    usedIds.add(id);

    const tokens = tokenizeRuleText(`${r.title} ${r.text} ${r.fix} ${(r.tags || []).join(" ")}`);
    return {
      id,
      leafId: r.leafId,
      pillar: r.pillar,
      subdomain: r.subdomain,
      section: r.section,
      severity: r.severity,
      title: r.title,
      text: r.text,
      fix: r.fix,
      fileTypes: r.fileTypes,
      tags: r.tags,
      tokens
    };
  });

  return {
    v: 1,
    totalRules: rules.length,
    rules
  };
}

const SEVERITY_WEIGHT = {
  critical: 5,
  high: 3,
  medium: 1.5,
  low: 0.5
};

const OVERLAY_RULE_KEYWORDS = {
  security: ["auth", "jwt", "oauth", "rbac", "sqli", "sql", "injection", "xss", "ssrf", "csrf", "hmac", "webhook", "secret", "credential", "iam", "token", "password", "permission", "prompt"],
  "data-integrity": ["idempotency", "transaction", "lock", "deadlock", "migration", "schema", "cascade", "ledger", "payment", "amount", "decimal", "float", "rollback", "atomicity", "billing"],
  privacy: ["pii", "gdpr", "ccpa", "hipaa", "privacy", "retention", "erasure", "consent", "redact", "tenant", "email", "phone", "ssn", "ip"],
  reliability: ["timeout", "retry", "backoff", "circuit", "breaker", "dlq", "queue", "rate", "limit", "oom", "memory", "leak", "sigterm", "probe", "healthcheck", "backpressure", "pagination", "finops"]
};

function formatRuleApproxTokens(rule) {
  const parts = [rule.id, rule.severity, rule.title, rule.text];
  if (rule.fix) parts.push("Fix:", rule.fix);
  return estimateTokens(parts.join(" ") + "\n");
}

function queryRules(
  rulesIndex,
  {
    files = [],
    query = "",
    contentHints = "",
    diff = "",
    overlays = [],
    leaves = [],
    maxRules = 25,
    maxTokens = 2500
  } = {}
) {
  const rules = Array.isArray(rulesIndex)
    ? rulesIndex
    : rulesIndex && Array.isArray(rulesIndex.rules)
      ? rulesIndex.rules
      : [];

  const filesList = (Array.isArray(files) ? files : files ? [files] : [])
    .map((f) => String(f || "").trim())
    .filter(Boolean);
  const leafIdList = (Array.isArray(leaves) ? leaves : [])
    .map((l) => (typeof l === "string" ? l : l && l.id ? l.id : ""))
    .filter(Boolean);
  const leafSet = new Set(leafIdList);

  const overlayIds = (Array.isArray(overlays) ? overlays : [])
    .map((o) => (typeof o === "string" ? o : o && o.id ? o.id : ""))
    .map((id) => id.replace(/^overlays\//, "").replace(/\.md$/, ""))
    .filter(Boolean);

  const rawHints = String(contentHints || "");
  const effectiveDiff = diff ? extractAddedDiffLines(diff) : "";
  const effectiveHints = [
    effectiveDiff,
    rawHints ? (looksLikeUnifiedDiff(rawHints) ? extractAddedDiffLines(rawHints) : rawHints) : ""
  ]
    .filter(Boolean)
    .join("\n");

  const queryTokens = tokenizeRuleText([query, effectiveHints].filter(Boolean).join(" "));
  const queryTokenSet = new Set(queryTokens);

  const overlayKeywordSet = new Set();
  for (const oid of overlayIds) {
    for (const kw of OVERLAY_RULE_KEYWORDS[oid] || []) {
      overlayKeywordSet.add(kw);
    }
  }

  // Compute token DF for fast BM25-like weighting
  const totalDocs = rules.length || 1;
  const df = new Map();
  if (queryTokenSet.size > 0) {
    for (const r of rules) {
      for (const t of r.tokens || []) {
        if (queryTokenSet.has(t)) df.set(t, (df.get(t) || 0) + 1);
      }
    }
  }

  const scored = [];
  for (const r of rules) {
    let score = 0;

    // 1. Affinity to routed primary leaves
    const inLeaf = leafSet.has(r.leafId);
    if (inLeaf) {
      const rank = leafIdList.indexOf(r.leafId);
      score += rank === 0 ? 12 : rank === 1 ? 8 : 5;
    }

    // 2. Query / diff-added token overlap (IDF-weighted)
    let tokenHits = 0;
    if (queryTokenSet.size > 0 && Array.isArray(r.tokens)) {
      for (const t of r.tokens) {
        if (queryTokenSet.has(t)) {
          tokenHits++;
          const idf = Math.log((totalDocs + 1) / ((df.get(t) || 1) + 1)) + 1;
          score += Math.min(6, idf);
        }
      }
    }

    // 3. Overlay risk alignment
    let ovHits = 0;
    if (overlayKeywordSet.size > 0 && Array.isArray(r.tokens)) {
      for (const t of r.tokens) {
        if (overlayKeywordSet.has(t)) ovHits++;
      }
      if (ovHits > 0) score += Math.min(6, ovHits * 1.5);
    }

    // Require at least one real relevance anchor before expensive glob matching
    if (!inLeaf && tokenHits === 0 && ovHits === 0) continue;

    // 4. File pattern match (only on already-relevant candidate rules)
    if (filesList.length > 0 && Array.isArray(r.fileTypes) && r.fileTypes.length > 0) {
      let bestFile = 0;
      for (const f of filesList) {
        for (const pat of r.fileTypes) {
          const fm = matchFilePattern(f, pat);
          if (fm.matched && fm.score > bestFile) bestFile = fm.score;
        }
      }
      if (bestFile > 0) score += Math.min(6, bestFile * 0.25);
    }

    // 5. Severity priority tie-breaker & core section preference
    score += SEVERITY_WEIGHT[r.severity] || 1;
    if (r.section === "typical-failure") score += 2;
    else if (r.section === "learned") score += 0.5;

    scored.push({
      score: Number(score.toFixed(2)),
      rule: r,
      cost: formatRuleApproxTokens(r)
    });
  }

  scored.sort((a, b) => b.score - a.score || asciiCompare(a.rule.id, b.rule.id));

  const limitRules = Number.isInteger(maxRules) && maxRules >= 0 ? maxRules : 25;
  const budgetTokens = Number.isInteger(maxTokens) && maxTokens >= 0 ? maxTokens : 2500;
  const selected = [];
  let approxTokens = 0;

  for (const item of scored) {
    if (selected.length >= limitRules) break;
    if (approxTokens + item.cost > budgetTokens) continue;
    approxTokens += item.cost;
    selected.push({ ...item.rule, score: item.score });
  }

  return {
    rules: selected,
    totalMatched: scored.length,
    approxTokens,
    budgetTokens,
    leafIds: leafIdList,
    overlays: overlayIds
  };
}

module.exports = {
  compileRules,
  queryRules,
  estimateTokens,
  tokenizeRuleText,
  extractMarkdownRules,
  isSlopRule
};
