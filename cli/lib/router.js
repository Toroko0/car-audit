"use strict";

const path = require("path");

function toPosix(p) {
  return String(p).replace(/\\/g, "/");
}

function asciiCompare(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function titleCase(slug) {
  return String(slug || "")
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function compileKeywordMatcher(term) {
  const clean = String(term || "").trim().toLowerCase();
  if (!clean) return null;
  const parts = clean.split(/\s+/).map(escapeRegex).join("\\s+");
  const startsWord = /^[a-z0-9]/.test(clean);
  const endsWord = /[a-z0-9]$/.test(clean);
  const prefix = startsWord ? "(?:^|[^a-z0-9])" : "";
  const suffix = endsWord ? "(?:$|[^a-z0-9])" : "";
  return new RegExp(`${prefix}${parts}${suffix}`, "i");
}

const RAW_OVERLAY_DEFS = [
  {
    id: "security",
    path: "overlays/security.md",
    title: "Overlay: Security",
    filePatterns: [
      "*auth*",
      "*login*",
      "*oauth*",
      "*jwt*",
      "*session*",
      "*security*",
      "*webhook*",
      "*rbac*",
      "*acl*",
      "*permission*",
      "*middleware*",
      "*prompt*",
      "SKILL.md",
      "*skill*",
      "*payment*",
      "*checkout*",
      "*admin*"
    ],
    weightedKeywords: [
      // Critical (weight 5)
      { term: "sql injection", weight: 5 },
      { term: "sqli", weight: 5 },
      { term: "prompt injection", weight: 5 },
      { term: "prompt-injection", weight: 5 },
      { term: "ignore previous instructions", weight: 5 },
      { term: "untrusted_input", weight: 5 },
      { term: "untrusted input", weight: 5 },
      { term: "untrusted data", weight: 5 },
      { term: "xss", weight: 5 },
      { term: "ssrf", weight: 5 },
      { term: "csrf", weight: 5 },
      { term: "hmac", weight: 5 },
      { term: "timingsafeequal", weight: 5 },
      { term: "idor", weight: 5 },
      { term: "bola", weight: 5 },
      // High (weight 3)
      { term: "webhook", weight: 3 },
      { term: "webhooks", weight: 3 },
      { term: "signature", weight: 3 },
      { term: "oauth", weight: 3 },
      { term: "jwt", weight: 3 },
      { term: "rbac", weight: 3 },
      { term: "authz", weight: 3 },
      { term: "authn", weight: 3 },
      { term: "eval(", weight: 3 },
      { term: "exec(", weight: 3 },
      { term: "arbitrary sql", weight: 3 },
      { term: "timestamp replay", weight: 3 },
      { term: "replay attack", weight: 3 },
      { term: "terraform destroy", weight: 3 },
      { term: "without asking for confirmation", weight: 3 },
      { term: "auto-approve", weight: 3 },
      { term: "system instruction", weight: 3 },
      { term: "system prompt", weight: 3 },
      { term: "trust boundary", weight: 3 },
      { term: "card_token", weight: 3 },
      { term: "privilege escalation", weight: 3 },
      { term: "auth bypass", weight: 3 },
      // Medium (weight 2)
      { term: "auth", weight: 2 },
      { term: "login", weight: 2 },
      { term: "token", weight: 2 },
      { term: "tokens", weight: 2 },
      { term: "secret", weight: 2 },
      { term: "secrets", weight: 2 },
      { term: "credential", weight: 2 },
      { term: "credentials", weight: 2 },
      { term: "password", weight: 2 },
      { term: "passwords", weight: 2 },
      { term: "api key", weight: 2 },
      { term: "api_key", weight: 2 },
      { term: "bearer", weight: 2 },
      { term: "cors", weight: 2 },
      { term: "csp", weight: 2 },
      { term: "sanitize", weight: 2 },
      { term: "admin", weight: 2 },
      { term: "permission", weight: 2 },
      { term: "permissions", weight: 2 },
      { term: "override", weight: 2 },
      { term: "delete from", weight: 2 },
      { term: "encrypt", weight: 2 },
      { term: "decrypt", weight: 2 }
    ]
  },
  {
    id: "data-integrity",
    path: "overlays/data-integrity.md",
    title: "Overlay: Data Integrity",
    filePatterns: [
      "*payment*",
      "*billing*",
      "*checkout*",
      "*ledger*",
      "*invoice*",
      "*refund*",
      "*order*",
      "*migration*",
      "*schema*",
      "*.sql",
      "*wallet*",
      "*transaction*"
    ],
    weightedKeywords: [
      // Critical (weight 5)
      { term: "idempotency", weight: 5 },
      { term: "idempotency-key", weight: 5 },
      { term: "for update", weight: 5 },
      { term: "amount_cents", weight: 5 },
      { term: "double charge", weight: 5 },
      { term: "double-charge", weight: 5 },
      { term: "rounding drift", weight: 5 },
      { term: "float money", weight: 5 },
      // High (weight 3)
      { term: "floating-point", weight: 3 },
      { term: "atomicity", weight: 3 },
      { term: "rollback", weight: 3 },
      { term: "partial rollback", weight: 3 },
      { term: "destructive cascade", weight: 3 },
      { term: "on delete cascade", weight: 3 },
      { term: "race condition", weight: 3 },
      { term: "deadlock", weight: 3 },
      { term: "ledger", weight: 3 },
      // Medium (weight 2)
      { term: "transaction", weight: 2 },
      { term: "transactions", weight: 2 },
      { term: "commit", weight: 2 },
      { term: "mutex", weight: 2 },
      { term: "lock", weight: 2 },
      { term: "locks", weight: 2 },
      { term: "concurrency", weight: 2 },
      { term: "concurrent", weight: 2 },
      { term: "payment", weight: 1 },
      { term: "payments", weight: 1 },
      { term: "charge", weight: 1 },
      { term: "charges", weight: 1 },
      { term: "payout", weight: 2 },
      { term: "payouts", weight: 2 },
      { term: "refund", weight: 1 },
      { term: "refunds", weight: 1 },
      { term: "invoice", weight: 1 },
      { term: "invoices", weight: 1 },
      { term: "billing", weight: 1 },
      { term: "balance", weight: 2 },
      { term: "currency", weight: 2 },
      { term: "decimal", weight: 2 },
      { term: "migration", weight: 2 },
      { term: "migrations", weight: 2 },
      { term: "schema", weight: 2 },
      { term: "foreign key", weight: 2 },
      { term: "dedup", weight: 2 },
      { term: "deduplicate", weight: 2 },
      { term: "upsert", weight: 2 },
      { term: "state machine", weight: 2 }
    ]
  },
  {
    id: "privacy",
    path: "overlays/privacy.md",
    title: "Overlay: Privacy",
    filePatterns: [
      "*privacy*",
      "*gdpr*",
      "*ccpa*",
      "*pii*",
      "*consent*",
      "*retention*",
      "*telemetry*",
      "*analytics*",
      "*profile*"
    ],
    weightedKeywords: [
      // Critical (weight 5)
      { term: "pii", weight: 5 },
      { term: "gdpr", weight: 5 },
      { term: "ccpa", weight: 5 },
      { term: "hipaa", weight: 5 },
      { term: "export_customer_pii", weight: 5 },
      { term: "personal data", weight: 5 },
      { term: "right to be forgotten", weight: 5 },
      // High (weight 3)
      { term: "data retention", weight: 3 },
      { term: "erasure", weight: 3 },
      { term: "delete account", weight: 3 },
      { term: "cross-tenant", weight: 3 },
      { term: "multi-tenant", weight: 3 },
      { term: "sub-processor", weight: 3 },
      { term: "informed consent", weight: 3 },
      { term: "cookie consent", weight: 3 },
      { term: "anonymize", weight: 3 },
      { term: "pseudonymize", weight: 3 },
      // Medium (weight 2)
      { term: "privacy", weight: 2 },
      { term: "retention", weight: 2 },
      { term: "consent", weight: 2 },
      { term: "redact", weight: 2 },
      { term: "redaction", weight: 2 },
      { term: "telemetry", weight: 2 },
      { term: "tracking", weight: 2 },
      { term: "analytics", weight: 2 },
      { term: "email", weight: 2 },
      { term: "phone", weight: 2 },
      { term: "ssn", weight: 2 },
      { term: "passport", weight: 2 },
      { term: "geolocation", weight: 2 },
      { term: "biometric", weight: 2 },
      { term: "ip address", weight: 2 },
      { term: "tenant", weight: 2 },
      { term: "tenants", weight: 2 },
      { term: "opt-out", weight: 2 },
      { term: "opt-in", weight: 2 },
      { term: "audit log", weight: 2 }
    ]
  },
  {
    id: "reliability",
    path: "overlays/reliability.md",
    title: "Overlay: Reliability",
    filePatterns: [
      "*worker*",
      "*queue*",
      "*cron*",
      "*retry*",
      "*cache*",
      "*pool*",
      "*gateway*",
      "*proxy*",
      "*nginx*",
      "Dockerfile",
      "Dockerfile.*",
      "docker-compose*.yml",
      "*.tf",
      "*terraform*",
      "*helm*",
      "*k8s*",
      "*kubernetes*"
    ],
    weightedKeywords: [
      // Critical (weight 5)
      { term: "circuit breaker", weight: 5 },
      { term: "retry storm", weight: 5 },
      { term: "graceful shutdown", weight: 5 },
      { term: "dead letter", weight: 5 },
      { term: "dead-letter", weight: 5 },
      { term: "dlq", weight: 5 },
      { term: "rate limit", weight: 5 },
      { term: "rate limits", weight: 5 },
      { term: "rate-limit", weight: 5 },
      { term: "rate limiting", weight: 5 },
      { term: "finops", weight: 5 },
      { term: "cost runaway", weight: 5 },
      { term: "sigterm", weight: 5 },
      // High (weight 3)
      { term: "offset pagination", weight: 3 },
      { term: "cursor pagination", weight: 3 },
      { term: "connection pool", weight: 3 },
      { term: "memory leak", weight: 3 },
      { term: "backpressure", weight: 3 },
      { term: "unbounded", weight: 3 },
      { term: "out of memory", weight: 3 },
      // Medium (weight 2)
      { term: "timeout", weight: 2 },
      { term: "timeouts", weight: 2 },
      { term: "retry", weight: 2 },
      { term: "retries", weight: 2 },
      { term: "backoff", weight: 2 },
      { term: "jitter", weight: 2 },
      { term: "throttle", weight: 2 },
      { term: "throttling", weight: 2 },
      { term: "pagination", weight: 2 },
      { term: "oom", weight: 2 },
      { term: "healthcheck", weight: 2 },
      { term: "health check", weight: 2 },
      { term: "liveness", weight: 2 },
      { term: "readiness", weight: 2 },
      { term: "failover", weight: 2 },
      { term: "replica", weight: 2 },
      { term: "eviction", weight: 2 },
      { term: "ttl", weight: 2 },
      { term: "slo", weight: 2 },
      { term: "sla", weight: 2 },
      { term: "queue", weight: 2 },
      { term: "unlimited", weight: 2 }
    ]
  }
];

const OVERLAY_SPECS = RAW_OVERLAY_DEFS.map((spec) => ({
  id: spec.id,
  path: spec.path,
  title: spec.title,
  filePatterns: spec.filePatterns,
  keywords: spec.weightedKeywords.map((k) => k.term),
  _matchers: spec.weightedKeywords
    .map((k) => ({ term: k.term, weight: k.weight, regex: compileKeywordMatcher(k.term) }))
    .filter((m) => m.regex)
}));

function globToRegExp(pattern, caseInsensitive = true) {
  let regex = "";
  let i = 0;
  while (i < pattern.length) {
    const ch = pattern[i];
    if (ch === "*") {
      if (pattern[i + 1] === "*") {
        if (pattern[i + 2] === "/") {
          regex += "(?:.*/)?";
          i += 3;
          continue;
        }
        regex += ".*";
        i += 2;
        continue;
      }
      regex += pattern.includes("/") ? "[^/]*" : ".*";
      i++;
    } else if (ch === "?") {
      regex += "[^/]";
      i++;
    } else if ("\\^$.|+()[]{}".includes(ch)) {
      regex += "\\" + ch;
      i++;
    } else {
      regex += ch;
      i++;
    }
  }
  return new RegExp(`^${regex}$`, caseInsensitive ? "i" : "");
}

function matchFilePattern(filePath, pattern) {
  const normFile = toPosix(String(filePath || "").trim()).replace(/^\.\//, "");
  const normPat = toPosix(String(pattern || "").trim()).replace(/^\.\//, "");
  if (!normFile || !normPat) return { matched: false, score: 0 };

  const target = normPat.includes("/") ? normFile : path.posix.basename(normFile);
  const exactCi = globToRegExp(normPat, true);
  if (!exactCi.test(target)) {
    return { matched: false, score: 0 };
  }

  const exactCase = globToRegExp(normPat, false).test(target);
  const hasWildcard = normPat.includes("*") || normPat.includes("?");
  const hasSlash = normPat.includes("/");
  const isBareExtension = !hasSlash && /^\*\.[a-z0-9_-]+$/i.test(normPat);
  const isCatchAll = normPat === "*" || normPat === "**/*";

  let score;
  if (!hasWildcard) {
    score = hasSlash ? 30 : 25;
  } else if (hasSlash) {
    score = 20;
  } else if (isCatchAll) {
    score = 2;
  } else if (isBareExtension) {
    score = 10;
  } else {
    score = 15;
  }

  if (exactCase) score += 2;
  return { matched: true, score };
}

function matchLeafFileTypes(leaf, targetFile) {
  let bestScore = 0;
  const matchedPatterns = [];
  for (const pat of leaf.file_types || []) {
    const res = matchFilePattern(targetFile, pat);
    if (res.matched) {
      matchedPatterns.push(pat);
      if (res.score > bestScore) bestScore = res.score;
    }
  }
  return { matched: matchedPatterns.length > 0, score: bestScore, matchedPatterns };
}

function scoreLeafQueryTerms(leaf, terms) {
  let score = 0;
  const idLower = String(leaf.id || "").toLowerCase();
  const titleLower = String(leaf.title || "").toLowerCase();
  const tagsLower = (leaf.tags || []).map((t) => String(t).toLowerCase());
  const fileTypesLower = (leaf.file_types || []).map((ft) => String(ft).toLowerCase());
  const coversLower = String(leaf.covers || "").toLowerCase();

  for (const rawTerm of terms || []) {
    const t = String(rawTerm || "").trim().toLowerCase();
    if (!t) continue;
    const matcher = compileKeywordMatcher(t);
    if (idLower === t || idLower.endsWith("/" + t)) score += 10;
    else if (matcher && matcher.test(idLower)) score += 4;

    if (matcher && matcher.test(titleLower)) score += 5;
    if (
      tagsLower.some(
        (tag) =>
          tag === t ||
          (matcher && matcher.test(tag)) ||
          (t.length >= 5 && tag.length >= 4 && compileKeywordMatcher(tag)?.test(t))
      )
    ) {
      score += 4;
    }
    if (fileTypesLower.some((ft) => ft === t || (matcher && matcher.test(ft)))) score += 4;
    if (matcher && matcher.test(coversLower)) score += 2;
  }
  return score;
}

function normalizeRoutingLeaves(catalog) {
  const rawLeaves = Array.isArray(catalog)
    ? catalog
    : catalog && Array.isArray(catalog.leaves)
      ? catalog.leaves
      : [];

  const normalized = [];
  for (const entry of rawLeaves) {
    if (Array.isArray(entry)) {
      const id = String(entry[0] || "").trim();
      if (!id) continue;
      const parts = id.split("/");
      const slug = parts[parts.length - 1] || id;
      const tags = Array.isArray(entry[1])
        ? entry[1].map((t) => String(t).trim().toLowerCase()).filter(Boolean)
        : [];
      const fileTypes = Array.isArray(entry[2])
        ? entry[2].map((ft) => String(ft).trim()).filter(Boolean)
        : [];
      normalized.push({
        id,
        path: `playbooks/${id}.md`,
        pillar: parts[0] || "",
        subdomain: parts[1] || "",
        title: titleCase(slug),
        covers: "",
        tags,
        file_types: fileTypes
      });
    } else if (entry && typeof entry === "object") {
      const rawPath = entry.path ? toPosix(String(entry.path).trim()) : "";
      const id = String(
        entry.id || rawPath.replace(/^playbooks\//, "").replace(/\.md$/, "")
      ).trim();
      if (!id && !rawPath) continue;
      const parts = id.split("/");
      const slug = parts[parts.length - 1] || "";
      normalized.push({
        id,
        path: rawPath || `playbooks/${id}.md`,
        pillar: String(entry.pillar || parts[0] || "").trim(),
        subdomain: String(entry.subdomain || parts[1] || "").trim(),
        title: String(entry.title || titleCase(slug)).trim(),
        covers: String(entry.covers || "").trim(),
        tags: Array.isArray(entry.tags)
          ? entry.tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean)
          : [],
        file_types: Array.isArray(entry.file_types)
          ? entry.file_types.map((ft) => String(ft).trim()).filter(Boolean)
          : []
      });
    }
  }
  return normalized;
}

function detectOverlays(files, text, maxOverlays = 2) {
  const filesList = (Array.isArray(files) ? files : files ? [files] : [])
    .map((f) => String(f || "").trim())
    .filter(Boolean);
  const contentText = String(text || "");
  const threshold = 5;
  const matched = [];

  for (const spec of OVERLAY_SPECS) {
    let score = 0;
    const matchedSignals = [];

    let fileHits = 0;
    for (const f of filesList) {
      for (const pat of spec.filePatterns) {
        if (matchFilePattern(f, pat).matched) {
          fileHits++;
          if (fileHits === 1) score += 5;
          else if (fileHits <= 3) score += 1;
          matchedSignals.push(`file:${pat}`);
          break;
        }
      }
    }

    if (contentText) {
      for (const m of spec._matchers) {
        if (m.regex.test(contentText)) {
          score += m.weight;
          matchedSignals.push(m.term);
        }
      }
    }

    if (score >= threshold) {
      matched.push({
        id: spec.id,
        path: spec.path,
        title: spec.title,
        score,
        matchedSignals: Array.from(new Set(matchedSignals)).slice(0, 8)
      });
    }
  }

  matched.sort((a, b) => b.score - a.score || asciiCompare(a.id, b.id));
  const limit = Number.isInteger(maxOverlays) && maxOverlays >= 0 ? maxOverlays : 2;
  return matched.slice(0, limit);
}

const PATH_STOP_TOKENS = new Set([
  "src",
  "lib",
  "app",
  "dist",
  "build",
  "out",
  "bin",
  "pkg",
  "internal",
  "cmd",
  "test",
  "tests",
  "spec",
  "specs",
  "docs",
  "doc",
  "index",
  "main",
  "mod",
  "utils",
  "helper",
  "helpers",
  "common",
  "shared",
  "md",
  "txt",
  "ts",
  "tsx",
  "js",
  "jsx",
  "mjs",
  "cjs",
  "py",
  "go",
  "rs",
  "java",
  "kt",
  "json",
  "yaml",
  "yml",
  "toml",
  "xml",
  "html",
  "css",
  "scss"
]);

const QUERY_STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "for",
  "from",
  "has",
  "have",
  "in",
  "into",
  "is",
  "it",
  "its",
  "of",
  "on",
  "or",
  "per",
  "that",
  "the",
  "this",
  "to",
  "via",
  "with",
  "plan",
  "file",
  "code",
  "review",
  "audit"
]);

function extractPathTokens(filesList) {
  const tokens = new Set();
  for (const file of filesList) {
    const posix = toPosix(file).replace(/^\.\//, "");
    const parts = posix.split("/").filter(Boolean);
    for (let i = 0; i < parts.length; i++) {
      let seg = parts[i].toLowerCase();
      if (i === parts.length - 1) {
        seg = seg.replace(/\.[a-z0-9]+$/i, "");
      }
      for (const piece of seg.split(/[^a-z0-9]+/)) {
        if (piece.length >= 2 && !PATH_STOP_TOKENS.has(piece)) {
          tokens.add(piece);
        }
      }
    }
  }
  return Array.from(tokens);
}

function tokenizeQuery(text) {
  return String(text || "")
    .toLowerCase()
    .split(/[^a-z0-9_-]+/)
    .map((t) => t.replace(/^[-_]+|[-_]+$/g, ""))
    .filter((t) => t.length >= 2 && !QUERY_STOP_WORDS.has(t));
}

function compareLeafPaths(a, b) {
  const aBase = String(a || "").replace(/-part-\d+\.md$/, ".md");
  const bBase = String(b || "").replace(/-part-\d+\.md$/, ".md");
  if (aBase !== bBase) return asciiCompare(aBase, bBase);
  const aMatch = String(a || "").match(/-part-(\d+)\.md$/);
  const bMatch = String(b || "").match(/-part-(\d+)\.md$/);
  const aPart = aMatch ? Number(aMatch[1]) : 0;
  const bPart = bMatch ? Number(bMatch[1]) : 0;
  if (aPart !== bPart) return aPart - bPart;
  return asciiCompare(a, b);
}

function compileHintMatcher(term) {
  const clean = String(term || "").trim().toLowerCase();
  if (!clean) return null;
  const parts = clean.split(/\s+/).map(escapeRegex).join("\\s+");
  const startsWord = /^[a-z0-9]/.test(clean);
  const endsWord = /[a-z0-9]$/.test(clean);
  const prefix = startsWord ? "(?:^|[^a-z0-9])" : "";
  const plural = endsWord && !clean.endsWith("s") ? "s?" : "";
  const suffix = endsWord ? "(?:$|[^a-z0-9])" : "";
  return new RegExp(`${prefix}${parts}${plural}${suffix}`, "i");
}

function scoreContentHints(leaf, contentLower) {
  if (!contentLower) return 0;
  let score = 0;
  const headingsLower = contentLower
    .split("\n")
    .filter((l) => /^#{1,6}\s+/.test(l))
    .join("\n");
  const slug = String(leaf.id || "").split("/").pop() || "";
  for (const rawTok of slug.replace(/-part-\d+$/, "").split("-")) {
    const tok = rawTok.toLowerCase();
    if (tok.length >= 4 && !QUERY_STOP_WORDS.has(tok)) {
      const matcher = compileHintMatcher(tok);
      if (matcher && matcher.test(contentLower)) {
        score += 2;
        if (headingsLower && matcher.test(headingsLower)) {
          score += 2;
        }
      }
    }
  }
  for (const tag of leaf.tags || []) {
    const phrase = String(tag).toLowerCase().replace(/-/g, " ");
    const hyphen = String(tag).toLowerCase();
    if (phrase.length >= 3) {
      const phraseMatcher = compileHintMatcher(phrase);
      const hyphenMatcher = hyphen !== phrase ? compileHintMatcher(hyphen) : null;
      const hitBody =
        (phraseMatcher && phraseMatcher.test(contentLower)) ||
        (hyphenMatcher && hyphenMatcher.test(contentLower));
      if (hitBody) {
        score += 3;
        if (
          headingsLower &&
          ((phraseMatcher && phraseMatcher.test(headingsLower)) ||
            (hyphenMatcher && hyphenMatcher.test(headingsLower)))
        ) {
          score += 2;
        }
      }
    }
  }
  return Math.min(score, 24);
}

function routeArtifacts({
  catalog,
  files = [],
  query = "",
  contentHints = "",
  pillar = null,
  maxLeaves = 3,
  maxOverlays = 2,
  requireFileMatch = false
} = {}) {
  const normalizedLeaves = normalizeRoutingLeaves(catalog);
  const filesList = (Array.isArray(files) ? files : files ? [files] : [])
    .map((f) => String(f || "").trim())
    .filter(Boolean);
  const pillarFilter = pillar ? String(pillar).trim().toLowerCase() : null;

  const queryTerms = tokenizeQuery(query);
  const pathTokens = extractPathTokens(filesList);
  const combinedTerms = Array.from(new Set([...queryTerms, ...pathTokens]));
  const contentHintsStr = String(contentHints || "");
  const contentLower = contentHintsStr.toLowerCase();

  const matches = [];

  for (const leaf of normalizedLeaves) {
    if (pillarFilter && leaf.pillar.toLowerCase() !== pillarFilter) continue;

    let fileScore = 0;
    const matchedPatternSet = new Set();
    let matchedFileCount = 0;

    for (const f of filesList) {
      const fm = matchLeafFileTypes(leaf, f);
      if (fm.matched) {
        matchedFileCount++;
        if (fm.score > fileScore) fileScore = fm.score;
        for (const p of fm.matchedPatterns) matchedPatternSet.add(p);
      }
    }

    if (requireFileMatch && filesList.length > 0 && matchedFileCount === 0) {
      continue;
    }

    const totalFileScore =
      matchedFileCount > 0 ? fileScore + Math.min(6, (matchedFileCount - 1) * 2) : 0;

    const termScore =
      combinedTerms.length > 0 ? scoreLeafQueryTerms(leaf, combinedTerms) : 0;
    const hintScore = contentLower ? scoreContentHints(leaf, contentLower) : 0;

    // If only files were provided (no query, no contentHints), avoid accidental random token matches
    if (
      filesList.length > 0 &&
      queryTerms.length === 0 &&
      !contentLower &&
      matchedFileCount === 0 &&
      termScore < 8
    ) {
      continue;
    }

    const totalScore = totalFileScore + termScore + hintScore;
    if (totalScore <= 0) continue;
    // Avoid weak incidental single-token hits when no file pattern matched
    if (matchedFileCount === 0 && totalScore < 6) continue;

    matches.push({
      score: totalScore,
      leaf,
      matchedPatterns: Array.from(matchedPatternSet)
    });
  }

  matches.sort((a, b) => b.score - a.score || compareLeafPaths(a.leaf.path, b.leaf.path));

  const seenFamilies = new Set();
  const dedupedMatches = [];
  for (const m of matches) {
    const familyKey = String(m.leaf.id || "").replace(/-part-\d+$/, "");
    if (seenFamilies.has(familyKey)) continue;
    seenFamilies.add(familyKey);
    dedupedMatches.push(m);
  }

  const leafLimit =
    maxLeaves === Infinity
      ? dedupedMatches.length
      : Number.isInteger(maxLeaves) && maxLeaves >= 0
        ? maxLeaves
        : 3;

  const leaves = dedupedMatches.slice(0, leafLimit).map((m) => ({
    ...m.leaf,
    score: m.score,
    matched_file_types: m.matchedPatterns
  }));

  const overlayText = [query, contentHintsStr].filter(Boolean).join("\n");
  const overlays = detectOverlays(filesList, overlayText, maxOverlays);

  return {
    leaves,
    totalMatches: dedupedMatches.length,
    overlays,
    fallback: "playbooks/_first-principles-fallback.md",
    usedFallback: leaves.length === 0
  };
}

module.exports = {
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
};
