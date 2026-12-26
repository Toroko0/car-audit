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

function splitCamelCase(text) {
  return String(text || "")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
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

function compileFileKeywordMatcher(stem, suffixes = "(?:s|es|ed|ing|d)?") {
  const clean = String(stem || "").trim().toLowerCase();
  if (!clean) return null;
  return new RegExp(`(?:^|[^a-z0-9])${escapeRegex(clean)}${suffixes}(?:$|[^a-z0-9])`, "i");
}

// Strict boundary suffix overrides for short/ambiguous stems that collide with common words
// (e.g., auth vs author, order vs border/recorder, acl vs oracle/spectacle, cron vs acronym,
// pool vs carpool, queue vs dequeue, spec vs spectacle, skill vs skills-json).
const STRICT_STEM_SUFFIXES = {
  auth: "(?:n|z)?",
  order: "(?:s)?",
  acl: "(?:s)?",
  cron: "(?:s)?",
  pool: "(?:s|ed|ing)?",
  queue: "(?:s|d|ing)?",
  spec: "(?:s)?",
  skill: "(?:s)?",
  rule: "(?:s)?",
  admin: "(?:s)?",
  cache: "(?:s|d)?",
  rag: "",
  api: "(?:s)?",
  ops: "",
  key: "(?:s)?",
  jwt: "(?:s)?",
  pii: "",
  pay: "(?:s|ed|ing|ment|ments|out|outs)?",
  payment: "(?:s)?",
  log: "(?:s|ged|ging|ger)?",
  sign: "(?:s|ed|ing)?",
  lock: "(?:s|ed|ing)?",
  audit: "(?:s|ed|ing)?",
  sync: "(?:s|ed|ing)?",
  test: "(?:s|ed|ing)?",
  form: "(?:s)?",
  ci: "",
  cd: "",
  iac: "",
  iam: "",
  sla: "(?:s)?",
  slo: "(?:s)?",
  tls: "",
  dns: "",
  etl: "",
  sql: "",
  css: "",
  ui: "",
  ux: "",
  id: "(?:s)?",
  pr: "(?:s)?",
  db: "(?:s)?",
  reconcil: "[a-z]*"
};

function getStemSuffix(stem) {
  const key = String(stem || "").toLowerCase();
  if (Object.prototype.hasOwnProperty.call(STRICT_STEM_SUFFIXES, key)) {
    return STRICT_STEM_SUFFIXES[key];
  }
  return "(?:s|es|ed|ing|d)?";
}

// Overlay definitions split file patterns into:
// - criticalFilePatterns: high-precision infra/risk files that can attach the overlay on their own (weight 5)
// - softFilePatterns: token-boundary hints (weight 3) that require corroboration (another signal or content hit)
const RAW_OVERLAY_DEFS = [
  {
    id: "security",
    path: "overlays/security.md",
    title: "Overlay: Security",
    criticalFilePatterns: [
      "*webhook*",
      "*oauth*",
      "*jwt*",
      "*security*",
      "*rbac*",
      "SKILL.md",
      "*payment*",
      "*checkout*",
      ".env*",
      "*.pem",
      "*.key"
    ],
    softFilePatterns: [
      "*auth*",
      "*login*",
      "*session*",
      "*acl*",
      "*permission*",
      "*middleware*",
      "*prompt*",
      "*skill*",
      "*admin*",
      "*iam*",
      "*secret*",
      "*credential*",
      "*token*"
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
      { term: "pull_request_target", weight: 5 },
      { term: "dangerouslysetinnerhtml", weight: 5 },
      { term: "aws_iam_policy", weight: 5 },
      { term: "addjavascriptinterface", weight: 5 },
      { term: "flag_mutable", weight: 5 },
      // High (weight 3)
      { term: "webview", weight: 3 },
      { term: "javascriptenabled", weight: 3 },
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
      { term: "without confirmation", weight: 3 },
      { term: "auto-approve", weight: 3 },
      { term: "system instruction", weight: 3 },
      { term: "system prompt", weight: 3 },
      { term: "trust boundary", weight: 3 },
      { term: "payment token", weight: 3 },
      { term: "privilege escalation", weight: 3 },
      { term: "auth bypass", weight: 3 },
      { term: "shell=true", weight: 3 },
      { term: "pendingintent", weight: 3 },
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
      { term: "decrypt", weight: 2 },
      { term: "iam", weight: 2 }
    ]
  },
  {
    id: "data-integrity",
    path: "overlays/data-integrity.md",
    title: "Overlay: Data Integrity",
    criticalFilePatterns: [
      "*payment*",
      "*billing*",
      "*checkout*",
      "*ledger*",
      "*migration*",
      "*.sql",
      "*.prisma",
      "*webhook*"
    ],
    softFilePatterns: [
      "*invoice*",
      "*refund*",
      "*order*",
      "*schema*",
      "*wallet*",
      "*transaction*",
      "*payout*",
      "*charge*"
    ],
    weightedKeywords: [
      // Critical (weight 5)
      { term: "idempotency", weight: 5 },
      { term: "idempotency-key", weight: 5 },
      { term: "idempotency_key", weight: 5 },
      { term: "for update", weight: 5 },
      { term: "minor_units", weight: 5 },
      { term: "cents", weight: 3 },
      { term: "double charge", weight: 5 },
      { term: "double-charge", weight: 5 },
      { term: "rounding drift", weight: 5 },
      { term: "float money", weight: 5 },
      { term: "on delete cascade", weight: 5 },
      { term: "drop column", weight: 5 },
      { term: "drop table", weight: 5 },
      { term: "outbox", weight: 5 },
      { term: "crdt", weight: 5 },
      // High (weight 3)
      { term: "offline sync", weight: 3 },
      { term: "conflict resolution", weight: 3 },
      { term: "floating-point", weight: 3 },
      { term: "atomicity", weight: 3 },
      { term: "rollback", weight: 3 },
      { term: "partial rollback", weight: 3 },
      { term: "destructive cascade", weight: 3 },
      { term: "race condition", weight: 3 },
      { term: "deadlock", weight: 3 },
      { term: "ledger", weight: 3 },
      { term: "alter table", weight: 3 },
      { term: "truncate table", weight: 3 },
      { term: "create index concurrently", weight: 3 },
      // Medium (weight 2)
      { term: "transaction", weight: 2 },
      { term: "transactions", weight: 2 },
      { term: "commit", weight: 2 },
      { term: "mutex", weight: 2 },
      { term: "lock", weight: 2 },
      { term: "locks", weight: 2 },
      { term: "locking", weight: 2 },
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
      { term: "state machine", weight: 2 },
      { term: "stripe", weight: 2 }
    ]
  },
  {
    id: "privacy",
    path: "overlays/privacy.md",
    title: "Overlay: Privacy",
    criticalFilePatterns: [
      "*privacy*",
      "*gdpr*",
      "*ccpa*",
      "*hipaa*",
      "*pii*"
    ],
    softFilePatterns: [
      "*consent*",
      "*retention*",
      "*telemetry*",
      "*analytics*",
      "*profile*",
      "*erasure*"
    ],
    weightedKeywords: [
      // Critical (weight 5)
      { term: "pii", weight: 5 },
      { term: "gdpr", weight: 5 },
      { term: "ccpa", weight: 5 },
      { term: "hipaa", weight: 5 },
      { term: "data export", weight: 3 },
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
      { term: "ipaddress", weight: 2 },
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
    criticalFilePatterns: [
      "Dockerfile",
      "Dockerfile.*",
      "docker-compose*.yml",
      "*.tf",
      "*terraform*",
      "*helm*",
      "*k8s*",
      "*kubernetes*",
      "*ingress*"
    ],
    softFilePatterns: [
      "*worker*",
      "*queue*",
      "*cron*",
      "*retry*",
      "*cache*",
      "*pool*",
      "*gateway*",
      "*proxy*",
      "*nginx*"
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
      { term: "kind: deployment", weight: 5 },
      { term: "apps/v1", weight: 5 },
      { term: "kv cache", weight: 5 },
      { term: "rto", weight: 5 },
      { term: "rpo", weight: 5 },
      { term: "dr failover", weight: 5 },
      { term: "graceful drain", weight: 5 },
      // High (weight 3)
      { term: "cold start", weight: 3 },
      { term: "autoscaling", weight: 3 },
      { term: "hpa", weight: 3 },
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
      { term: "unlimited", weight: 2 },
      { term: "rate_limit", weight: 2 }
    ]
  }
];

const OVERLAY_SPECS = RAW_OVERLAY_DEFS.map((spec) => ({
  id: spec.id,
  path: spec.path,
  title: spec.title,
  criticalFilePatterns: spec.criticalFilePatterns,
  softFilePatterns: spec.softFilePatterns,
  filePatterns: [...spec.criticalFilePatterns, ...spec.softFilePatterns],
  keywords: spec.weightedKeywords.map((k) => k.term),
  _matchers: spec.weightedKeywords
    .map((k) => ({ term: k.term, weight: k.weight, regex: compileKeywordMatcher(k.term) }))
    .filter((m) => m.regex)
}));

// Lightweight, zero-dependency framework/import/API signature rules.
// Maps high-signal content/code patterns directly to canonical leaf IDs.
const TECH_SIGNAL_RULES = [
  {
    name: "stripe-webhook",
    regex: /\b(stripe|webhook|timingsafeequal|hmac|svix|x-hub-signature|stripe-signature)\b/i,
    leafBoosts: {
      "technology/software/backend/apis-and-contracts": 14,
      "technology/software/frontend/forms-and-checkout-flows": 4
    }
  },
  {
    name: "sql-transactions",
    regex: /\b(select\s+.+\s+for\s+update|deadlock|pg_stat|vacuum|explain\s+analyze|postgres|postgresql|prisma|drizzle|sequelize|sqlalchemy)\b/i,
    leafBoosts: {
      "technology/software/data/databases-and-schemas": 14
    }
  },
  {
    name: "sql-migrations",
    regex: /\b(alter\s+table|drop\s+column|drop\s+table|create\s+index\s+concurrently|on\s+delete\s+cascade|flyway|alembic|liquibase|prisma\s+migrate)\b/i,
    leafBoosts: {
      "technology/software/data/migrations-and-backups": 16,
      "technology/software/data/databases-and-schemas": 6
    }
  },
  {
    name: "auth-jwt-oauth",
    regex: /\b(jwt\.verify|jsonwebtoken|oauth2?|oidc|rbac|argon2|bcrypt|session_id|csrf|passkey|webauthn|req\.headers\.authorization)\b/i,
    leafBoosts: {
      "technology/software/backend/auth-and-sessions": 15,
      "technology/software/security/appsec-and-threat-modeling": 6
    }
  },
  {
    name: "rag-vector",
    regex: /\b(langchain|llamaindex|chromadb|pinecone|qdrant|weaviate|pgvector|retriever|rerank|chunk_size|embeddings?|vectorstore)\b|(?:^|\/)rag\/|\brag\b[\s\S]{0,60}\b(?:llm|vector|chunk|embed|retriev|index|prompt|context|citation|ground)\b|\b(?:llm|vector|chunk|embed|retriev|context)\b[\s\S]{0,60}\brag\b/i,
    leafBoosts: {
      "technology/ai-and-prompts/rag-and-context-engineering": 16
    }
  },
  {
    name: "k8s-manifest",
    regex: /\bapiVersion:\s*apps\/v1\b|\bkind:\s*(?:Deployment|StatefulSet|DaemonSet|Ingress)\b/i,
    leafBoosts: {
      "technology/software/infra-and-sre/containers-and-k8s": 18
    }
  },
  {
    name: "multi-agent-orch",
    regex: /\b(multi[- ]agent|orchestrator|handoffs?|supervisor\s+agent|subagents?|agent\s+routing)\b/i,
    leafBoosts: {
      "technology/ai-and-prompts/multi-agent-orchestration": 18
    }
  },
  {
    name: "mcp-protocol",
    regex: /\b(modelcontextprotocol|tools\/call|mcp_servers|mcpserver|jsonrpc)\b/i,
    leafBoosts: {
      "technology/ai-and-prompts/mcp-and-tool-use": 16,
      "technology/software/security/ai-and-agent-security": 6
    }
  },
  {
    name: "prompt-injection",
    regex: /\b(prompt[- ]injection|ignore previous instructions|system prompt|untrusted_input|guardrails?)\b/i,
    leafBoosts: {
      "technology/software/security/ai-and-agent-security": 14,
      "technology/ai-and-prompts/system-prompts-and-personas": 10
    }
  },
  {
    name: "appsec-vuln",
    regex: /\b(sql\s+injection|sqli|xss|ssrf|dangerouslysetinnerhtml|innerhtml|eval\(|exec\(|pickle\.loads)\b/i,
    leafBoosts: {
      "technology/software/security/appsec-and-threat-modeling": 14
    }
  },
  {
    name: "api-caching-pagination",
    regex: /\b(cache-control|etag|if-none-match|cursor\s+pagination|offset\s+pagination|vary:\s*|rate[- ]limit)\b/i,
    leafBoosts: {
      "technology/software/backend/api-caching-and-pagination": 16
    }
  },
  {
    name: "cloud-iac",
    regex: /\b(terraform|aws_iam_|ec2\.vpc|natgateways|pulumi|terragrunt|cloudformation|finops|cdk)\b/i,
    leafBoosts: {
      "technology/software/infra-and-sre/cloud-iac-and-finops": 16,
      "technology/software/security/secrets-iam-and-supply-chain": 8
    }
  },
  {
    name: "k8s-docker",
    regex: /\b(dockerfile|livenessprobe|readinessprobe|helmfile|kubernetes|sigterm|graceful\s+shutdown|poddisruptionbudget)\b/i,
    leafBoosts: {
      "technology/software/infra-and-sre/containers-and-k8s": 15
    }
  },
  {
    name: "ci-cd",
    regex: /\b(github\/workflows|actions\/checkout|pull_request_target|gitlab-ci|jenkinsfile)\b/i,
    leafBoosts: {
      "technology/software/infra-and-sre/ci-cd-and-deployments": 15
    }
  },
  {
    name: "browser-apis",
    regex: /\b(indexeddb|serviceworker|webrtc|rtcpeerconnection|navigator\.serviceworker|cachestorage)\b/i,
    leafBoosts: {
      "technology/software/frontend/browser-apis-and-storage": 16
    }
  },
  {
    name: "css-layout",
    regex: /(@keyframes|grid-template-columns|prefers-reduced-motion|flexbox|container\s+query)/i,
    leafBoosts: {
      "technology/software/frontend/css-layout-and-animations": 16
    }
  },
  {
    name: "android-compose",
    regex: /(@composable|collectasstate|remember\s*\{|lazycolumn|jetpack\s+compose)/i,
    leafBoosts: {
      "technology/software/mobile/compose-ui-and-state": 18
    }
  },
  {
    name: "android-media",
    regex: /\b(exoplayer|media3|camerax|mediaitem\.fromuri|mediacodec|audiotrack)\b/i,
    leafBoosts: {
      "technology/software/mobile/android-media-and-camera": 18
    }
  },
  {
    name: "android-hardware",
    regex: /\b(bluetoothlescanner|nfcadapter|fusedlocationproviderclient|sensormanager|ble)\b/i,
    leafBoosts: {
      "technology/software/mobile/android-platform-apis-and-hardware": 18
    }
  },
  {
    name: "android-proguard",
    regex: /(-keepclassmembers|-keep\s+class|proguard|r8\s+shrink)/i,
    leafBoosts: {
      "technology/software/mobile/proguard-r8-rules": 18
    }
  },
  {
    name: "android-gradle",
    regex: /\b(android\s*\{|ksp\(|com\.android\.application|buildfeatures|agp)\b/i,
    leafBoosts: {
      "technology/software/mobile/android-build-and-gradle": 16
    }
  },
  {
    name: "checkout-forms",
    regex: /\b(idempotency[-_ ]key|minor_units|payment[-_ ]token|checkout|paymentintents?|stripe\.charges)\b/i,
    leafBoosts: {
      "technology/software/backend/apis-and-contracts": 10,
      "technology/software/frontend/forms-and-checkout-flows": 4
    }
  },
  {
    name: "rest-api-endpoint",
    regex: /(?:^|[\s`("'])(?:GET|POST|PUT|PATCH|DELETE)\s+\/[a-z0-9][a-z0-9_\/:{}-]*/i,
    leafBoosts: {
      "technology/software/backend/apis-and-contracts": 14
    }
  },
  {
    name: "gdpr-privacy",
    regex: /\b(right\s+to\s+be\s+forgotten|gdpr|ccpa|hipaa|personal\s+data)\b/i,
    leafBoosts: {
      "business-and-finance/legal-and-risk/privacy-and-data-retention": 12
    }
  },
  {
    name: "queue-workers",
    regex: /\b(dlq|dead[- ]letter|bullmq|sqs|rabbitmq|celery|kafka|message\s+queue|background\s+job|retry\s+storm|backpressure)\b/i,
    leafBoosts: {
      "technology/software/backend/microservices-and-queues": 16
    }
  }
];

function extractTechSignals(text, files = []) {
  const joinedFiles = (Array.isArray(files) ? files : []).join(" ");
  const nonCommentText = String(text || "")
    .split(/\r?\n/)
    .filter((line) => !/^\s*(?:\/\/|#|\/\*|\*|--|<!--)/.test(line))
    .join("\n");
  const haystack = [joinedFiles, nonCommentText].filter(Boolean).join("\n");
  if (!haystack) return { names: [], boosts: new Map() };

  const names = [];
  const boosts = new Map();
  for (const rule of TECH_SIGNAL_RULES) {
    if (rule.regex.test(haystack)) {
      names.push(rule.name);
      for (const [leafId, w] of Object.entries(rule.leafBoosts)) {
        boosts.set(leafId, (boosts.get(leafId) || 0) + w);
      }
    }
  }
  return { names, boosts };
}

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

function isKeywordGlob(normPat) {
  return !normPat.includes("/") && /^\*[a-z0-9][a-z0-9_-]*\*$/i.test(normPat);
}

function isBareExtensionGlob(normPat) {
  return !normPat.includes("/") && /^\*\.[a-z0-9_-]+(?:\.[a-z0-9_-]+)*$/i.test(normPat);
}

function matchFilePattern(filePath, pattern, options = {}) {
  const normFile = toPosix(String(filePath || "").trim()).replace(/^\.\//, "");
  const normPat = toPosix(String(pattern || "").trim()).replace(/^\.\//, "");
  if (!normFile || !normPat) return { matched: false, score: 0 };

  const hasSlash = normPat.includes("/");
  const target = hasSlash ? normFile : path.posix.basename(normFile);
  const keywordGlob = isKeywordGlob(normPat);

  if (keywordGlob && !options.rawSubstring) {
    // Check camelCase-split basename AND full path segments for strict token boundaries
    const stem = normPat.slice(1, -1);
    const matcher = compileFileKeywordMatcher(stem, getStemSuffix(stem));
    const normTarget = splitCamelCase(target).toLowerCase();
    const normFull = splitCamelCase(normFile).toLowerCase();
    const matchedBase = matcher && matcher.test(normTarget);
    const matchedPath = !matchedBase && matcher && matcher.test(normFull);
    if (!matchedBase && !matchedPath) {
      return { matched: false, score: 0 };
    }
    return { matched: true, score: matchedBase ? 15 : 13, isKeywordGlob: true };
  }

  const exactCi = globToRegExp(normPat, true);
  if (!exactCi.test(target)) {
    return { matched: false, score: 0 };
  }

  const exactCase = globToRegExp(normPat, false).test(target);
  const hasWildcard = normPat.includes("*") || normPat.includes("?");
  const isBareExtension = isBareExtensionGlob(normPat);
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
  return { matched: true, score, isBareExtension };
}

function buildPatternFrequencies(leaves) {
  const freq = new Map();
  for (const leaf of leaves) {
    const seen = new Set();
    for (const pat of leaf.file_types || []) {
      const k = String(pat || "").toLowerCase();
      if (!k || seen.has(k)) continue;
      seen.add(k);
      freq.set(k, (freq.get(k) || 0) + 1);
    }
  }
  return freq;
}

function idfWeight(df, totalDocs) {
  if (totalDocs <= 1) return 1;
  return Math.log((totalDocs + 1) / (df + 1)) + 1;
}

const GENERIC_DOC_EXT_PATTERNS = new Set([
  "*.txt",
  "*.md",
  "*.json",
  "*.yaml",
  "*.yml",
  "*.csv",
  "*.xml"
]);

function matchLeafFileTypes(leaf, targetFile, patternFreq = null, totalLeaves = 1) {
  let bestScore = 0;
  let bestIsBareExt = false;
  const matchedPatterns = [];
  for (const pat of leaf.file_types || []) {
    const res = matchFilePattern(targetFile, pat);
    if (res.matched) {
      matchedPatterns.push(pat);
      const patLower = String(pat).toLowerCase();
      let s = res.score;
      if (GENERIC_DOC_EXT_PATTERNS.has(patLower)) {
        s = Math.min(4, s);
      } else if (patternFreq && totalLeaves > 1) {
        const df = patternFreq.get(patLower) || 1;
        // Scale base score by IDF normalized around a moderately specific pattern (df ~ 3)
        const idf = idfWeight(df, totalLeaves);
        const normFactor = idf / idfWeight(3, totalLeaves);
        // Bare extensions stay bounded so they can't drown real signals
        if (res.isBareExtension) {
          s = Math.min(12, Math.max(3, s * Math.min(1.0, normFactor)));
        } else {
          s = Math.max(4, s * Math.min(1.4, Math.max(0.55, normFactor)));
        }
      }
      if (s > bestScore) {
        bestScore = s;
        bestIsBareExt = Boolean(res.isBareExtension);
      }
    }
  }
  return {
    matched: matchedPatterns.length > 0,
    score: Number(bestScore.toFixed(2)),
    matchedPatterns,
    onlyBareExt: matchedPatterns.length > 0 && bestIsBareExt
  };
}

// Extract only added (+) lines from a unified diff (plus hunk file paths if needed).
// Returns "" if input is not a diff, or the cleaned added code lines.
function looksLikeUnifiedDiff(text) {
  const s = String(text || "");
  if (!s) return false;
  if (/^diff --git /m.test(s) || /^@@ -\d+(?:,\d+)? \+\d+(?:,\d+)? @@/m.test(s)) {
    return true;
  }
  const lines = s.split(/\r?\n/);
  let plus = 0;
  let minus = 0;
  for (const l of lines) {
    if (/^\+(?!\+\+)/.test(l)) plus++;
    else if (/^-(?!--)/.test(l)) minus++;
  }
  return (plus >= 1 && minus >= 1) || (minus >= 1 && plus === 0 && lines.every((l) => !l.trim() || /^[-+@\s]/.test(l)));
}

function extractAddedDiffLines(diffText) {
  const lines = String(diffText || "").replace(/\r\n/g, "\n").split("\n");
  const added = [];
  for (const line of lines) {
    if (line.startsWith("+++") || line.startsWith("---")) continue;
    if (line.startsWith("diff --git ") || line.startsWith("index ") || line.startsWith("@@ ")) continue;
    if (line.startsWith("+")) {
      added.push(line.slice(1));
    }
  }
  return added.join("\n");
}

// Detect explicit negation/absence of a hazard or data class on a comment or prose clause
// WITHOUT suppressing control-absence risk phrasing (e.g., "without Idempotency-Key", "skips HMAC").
const CONTROL_TERMS = new Set([
  "idempotency",
  "idempotency-key",
  "idempotency_key",
  "hmac",
  "signature",
  "timingsafeequal",
  "csrf",
  "rate limit",
  "rate limits",
  "rate-limit",
  "rate limiting",
  "auth",
  "authz",
  "authn",
  "oauth",
  "jwt",
  "rbac",
  "permission",
  "permissions",
  "sanitize",
  "timeout",
  "timeouts",
  "retry",
  "circuit breaker",
  "graceful shutdown",
  "healthcheck",
  "health check",
  "consent",
  "redaction",
  "redact",
  "encrypt",
  "for update",
  "rollback",
  "atomicity",
  "lock",
  "locks",
  "foreign key"
]);

function isCommentLine(line) {
  return /^\s*(?:\/\/|#|\/\*|\*|--|<!--)/.test(String(line || ""));
}

const NEGATION_CLAUSE_RE =
  /\b(?:no|not|never|none|zero|without|avoid|avoids|avoiding|don'?t|do\s+not|does\s+not|doesn'?t|free\s+of|exempt\s+from|ban|bans|forbid|forbids)\b/i;

function isTermNegatedInLine(line, term) {
  const cleanTerm = String(term || "").toLowerCase();
  if (CONTROL_TERMS.has(cleanTerm)) return false;
  const matcher = compileKeywordMatcher(cleanTerm);
  if (!matcher) return false;
  const lower = String(line || "").toLowerCase();
  const match = lower.match(matcher);
  if (!match || match.index === undefined) return false;

  const prefixWindow = lower.slice(Math.max(0, match.index - 32), match.index);
  if (isCommentLine(line) && NEGATION_CLAUSE_RE.test(prefixWindow)) {
    return true;
  }
  // Even outside comments, explicit prohibitions like "do not use eval(" or "not handling personal data"
  if (/\b(?:do\s+not|don'?t|never|no)\s+(?:use|handle|handling|store|storing|log|logging|allow|accept)\s+$/.test(prefixWindow)) {
    return true;
  }
  if (/\b(?:not\s+handling|not\s+storing|free\s+of|exempt\s+from)\s+$/.test(prefixWindow)) {
    return true;
  }
  return false;
}

function stripNegatedTerms(text, term) {
  const lines = String(text || "").split(/\r?\n/);
  const matcher = compileKeywordMatcher(term);
  if (!matcher) return false;
  for (const line of lines) {
    if (!matcher.test(line)) continue;
    if (!isTermNegatedInLine(line, term)) {
      return true;
    }
  }
  return false;
}

function tokenizeIdentifier(str) {
  return splitCamelCase(String(str || ""))
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2);
}

function scoreLeafQueryTerms(leaf, terms, termDf = null, totalLeaves = 1) {
  let score = 0;
  const idLower = String(leaf.id || "").toLowerCase();
  const slug = idLower.split("/").pop() || "";
  const idTokens = new Set(tokenizeIdentifier(idLower));
  const slugTokens = new Set(tokenizeIdentifier(slug));
  const titleTokens = new Set(tokenizeIdentifier(leaf.title || ""));
  const tagPhrases = (leaf.tags || []).map((t) => String(t).toLowerCase());
  const tagTokens = new Set();
  for (const tag of tagPhrases) {
    for (const tok of tokenizeIdentifier(tag)) tagTokens.add(tok);
  }
  const coversTokens = new Set(tokenizeIdentifier(leaf.covers || ""));
  const fileTypeTokens = new Set();
  for (const ft of leaf.file_types || []) {
    const cleanFt = String(ft).toLowerCase();
    fileTypeTokens.add(cleanFt);
    for (const tok of tokenizeIdentifier(cleanFt)) fileTypeTokens.add(tok);
  }

  for (const rawTerm of terms || []) {
    const t = String(rawTerm || "").trim().toLowerCase();
    if (!t) continue;
    const isExtLike = /^\*?\.[a-z0-9_-]+$/.test(t);
    const idf = termDf && totalLeaves > 1
      ? Math.min(1.6, Math.max(0.45, idfWeight(termDf.get(t) || 1, totalLeaves) / idfWeight(4, totalLeaves)))
      : 1;

    let termScore = 0;
    if (slug === t || idLower === t || idLower.endsWith("/" + t)) {
      termScore += 10;
    } else if (slugTokens.has(t)) {
      termScore += 6;
    } else if (idTokens.has(t)) {
      termScore += 2.5;
    }

    if (titleTokens.has(t)) termScore += 5;

    if (tagPhrases.includes(t) || tagTokens.has(t)) {
      termScore += 6;
    }

    if (isExtLike && fileTypeTokens.has(t)) {
      termScore += 4;
    } else if (!isExtLike && fileTypeTokens.has(t) && t.length >= 3 && !PATH_STOP_TOKENS.has(t)) {
      termScore += 3;
    }

    if (coversTokens.has(t)) termScore += 2;

    const polysemyFactor = GENERIC_POLYSEMY_TERMS.has(t) ? 0.3 : 1;
    score += termScore * idf * polysemyFactor;
  }
  return Number(score.toFixed(2));
}

const GENERIC_POLYSEMY_TERMS = new Set([
  "setting",
  "settings",
  "studio",
  "training",
  "system",
  "systems",
  "state",
  "graph",
  "budget",
  "job",
  "jobs",
  "rag",
  "plan",
  "plans",
  "design",
  "model",
  "models",
  "mode",
  "flow",
  "flows",
  "guide",
  "review",
  "reviews",
  "audit",
  "audits",
  "check",
  "checks",
  "rule",
  "rules",
  "list",
  "item",
  "items",
  "event",
  "events",
  "track",
  "level"
]);

function buildTermFrequencies(leaves) {
  const df = new Map();
  for (const leaf of leaves) {
    const tokens = new Set([
      ...tokenizeIdentifier(leaf.id),
      ...tokenizeIdentifier(leaf.title),
      ...tokenizeIdentifier(leaf.covers),
      ...(leaf.tags || []).flatMap((t) => [String(t).toLowerCase(), ...tokenizeIdentifier(t)]),
      ...(leaf.file_types || []).flatMap((f) => tokenizeIdentifier(f))
    ]);
    for (const tok of tokens) {
      if (tok.length >= 2) df.set(tok, (df.get(tok) || 0) + 1);
    }
  }
  return df;
}

function isOverflowShard(leaf) {
  return /-part-\d+$/i.test(String(leaf.id || ""));
}

function filterOverflowLeaves(leaves) {
  const ids = new Set(leaves.map((l) => l.id));
  return leaves.filter((leaf) => {
    if (!isOverflowShard(leaf)) return true;
    const parentId = leaf.id.replace(/-part-\d+$/i, "");
    return !ids.has(parentId);
  });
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

function isOverlayTestPath(filePath) {
  const norm = toPosix(filePath).toLowerCase();
  const base = path.posix.basename(norm);
  return (
    /(?:^|\/)(?:__tests__|tests?)\//.test(norm) ||
    /\.(?:test|spec)\.[a-z0-9]+$/.test(base) ||
    /^test_[^/]+\.py$/.test(base) ||
    /_test\.go$/.test(base)
  );
}

function stripDiffCommentLines(addedText, filesList) {
  const isCodeFile = filesList.some((f) =>
    /\.(?:ts|tsx|js|jsx|mjs|cjs|py|go|rs|java|kt|rb|php|sql|tf|hcl|yml|yaml|sh|c|cpp|h|cs)$/i.test(f)
  );
  return String(addedText || "")
    .split(/\r?\n/)
    .filter((line) => {
      const t = line.trim();
      if (!t) return false;
      if (t.startsWith("//") || t.startsWith("/*") || t.startsWith("*") || t.startsWith("--") || t.startsWith("<!--")) {
        return false;
      }
      if (isCodeFile && t.startsWith("#")) return false;
      return true;
    })
    .join("\n");
}

function detectOverlaysInternal(files, text, maxOverlays = 4) {
  const filesList = (Array.isArray(files) ? files : files ? [files] : [])
    .map((f) => String(f || "").trim())
    .filter(Boolean);
  const rawText = String(text || "");
  const isDiff = looksLikeUnifiedDiff(rawText);
  const effectiveText = isDiff
    ? stripDiffCommentLines(extractAddedDiffLines(rawText), filesList)
    : rawText;
  const nonTestFiles = filesList.filter((f) => !isOverlayTestPath(f));
  const allCandidates = [];

  for (const spec of OVERLAY_SPECS) {
    let score = 0;
    let signalCount = 0;
    let hasCriticalFile = false;
    let hasCriticalKeyword = false;
    const matchedSignals = [];

    let critFileHits = 0;
    let softFileHits = 0;
    for (const f of nonTestFiles) {
      let hit = false;
      for (const pat of spec.criticalFilePatterns) {
        if (matchFilePattern(f, pat).matched) {
          critFileHits++;
          hasCriticalFile = true;
          signalCount++;
          if (critFileHits === 1) score += 5;
          else if (critFileHits <= 3) score += 1;
          matchedSignals.push(`file:${pat}`);
          hit = true;
          break;
        }
      }
      if (hit) continue;
      for (const pat of spec.softFilePatterns) {
        if (matchFilePattern(f, pat).matched) {
          softFileHits++;
          signalCount++;
          // Soft file match alone (weight 3) needs corroboration
          if (softFileHits === 1) score += 3;
          else if (softFileHits <= 3) score += 1;
          matchedSignals.push(`file:${pat}`);
          break;
        }
      }
    }

    if (effectiveText) {
      const effectiveSplit = splitCamelCase(effectiveText);
      for (const m of spec._matchers) {
        if (stripNegatedTerms(effectiveText, m.term) || stripNegatedTerms(effectiveSplit, m.term)) {
          score += m.weight;
          signalCount++;
          if (m.weight >= 5) hasCriticalKeyword = true;
          matchedSignals.push(m.term);
        }
      }
      // Code-level inbound webhook handler boundary (catches diff snippets without *webhook* filename)
      if (
        spec.id === "security" &&
        !hasCriticalKeyword &&
        /\bwebhooks?\b/i.test(effectiveText) &&
        /(?:\.(?:post|put)\s*\(|req\.body|request\.body|json\.parse|request\.get_json|def\s+\w*webhook|function\s+\w*webhook|handlewebhook)/i.test(effectiveText)
      ) {
        score += 3;
        signalCount++;
        hasCriticalKeyword = true;
        matchedSignals.push("webhook-handler");
      }
    }

    // Critical files attach immediately (score >= 5); critical keywords attach at >= 5;
    // soft/medium-only accumulations require >= 2 signals AND score >= 8 to suppress doc noise.
    const passesRule =
      (hasCriticalFile && score >= 5) ||
      (hasCriticalKeyword && score >= 5) ||
      (signalCount >= 2 && score >= 8);
    allCandidates.push({
      id: spec.id,
      path: spec.path,
      title: spec.title,
      score,
      signalCount,
      hasCriticalSignal: hasCriticalFile || hasCriticalKeyword,
      triggered: passesRule,
      matchedSignals: Array.from(new Set(matchedSignals)).slice(0, 8)
    });
  }

  allCandidates.sort((a, b) => b.score - a.score || asciiCompare(a.id, b.id));
  const triggered = allCandidates
    .filter((c) => c.triggered)
    .map(({ triggered: _t, hasCriticalSignal: _h, signalCount: _s, ...rest }) => rest);
  const limit = Number.isInteger(maxOverlays) && maxOverlays >= 0 ? maxOverlays : 4;
  return {
    overlays: triggered.slice(0, limit),
    allOverlayCandidates: allCandidates
  };
}

function detectOverlays(files, text, maxOverlays = 4) {
  return detectOverlaysInternal(files, text, maxOverlays).overlays;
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
  "util",
  "helper",
  "helpers",
  "common",
  "shared",
  "content",
  "misc",
  "notes",
  "data",
  "types",
  "com",
  "org",
  "java",
  "kotlin",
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
  "audit",
  "note",
  "notes",
  "use",
  "using",
  "new"
]);

const HIGH_RISK_FILE_PATTERNS = [
  "*.sql",
  "*.prisma",
  "*.tf",
  "*.tfvars",
  "Dockerfile",
  "Dockerfile.*",
  ".github/workflows/*.yml",
  ".github/workflows/*.yaml",
  ".env*",
  "SKILL.md",
  "proguard-rules.*",
  "*webhook*",
  "*payment*",
  "*checkout*",
  "*migration*",
  "*auth*",
  "*rbac*",
  "*iam*"
];

function isHighRiskFile(filePath) {
  return HIGH_RISK_FILE_PATTERNS.some((pat) => matchFilePattern(filePath, pat).matched);
}

function extractPathTokens(filesList) {
  const tokens = new Set();
  for (const file of filesList) {
    const posix = toPosix(file).replace(/^\.\//, "");
    const parts = posix.split("/").filter(Boolean);
    for (let i = 0; i < parts.length; i++) {
      let seg = parts[i];
      if (i === parts.length - 1) {
        seg = seg.replace(/\.[a-z0-9]+$/i, "");
      }
      for (const piece of splitCamelCase(seg).toLowerCase().split(/[^a-z0-9]+/)) {
        if (piece.length >= 2 && !PATH_STOP_TOKENS.has(piece)) {
          tokens.add(piece);
        }
      }
    }
  }
  return Array.from(tokens);
}

function tokenizeQuery(text) {
  return splitCamelCase(String(text || ""))
    .toLowerCase()
    .split(/[^a-z0-9_-]+/)
    .map((t) => t.replace(/^[-_]+|[-_]+$/g, ""))
    .filter((t) => t.length >= 2 && !QUERY_STOP_WORDS.has(t));
}

function scoreContentHints(leaf, contentText, termDf = null, totalLeaves = 1) {
  if (!contentText) return 0;
  let score = 0;
  const contentTokens = new Set(tokenizeIdentifier(contentText));
  const contentLower = contentText.toLowerCase();
  const slug = String(leaf.id || "").split("/").pop() || "";

  for (const tok of tokenizeIdentifier(slug)) {
    if (tok.length >= 4 && !QUERY_STOP_WORDS.has(tok) && !PATH_STOP_TOKENS.has(tok) && contentTokens.has(tok)) {
      const idf = termDf && totalLeaves > 1
        ? Math.min(1.5, Math.max(0.5, idfWeight(termDf.get(tok) || 1, totalLeaves) / idfWeight(4, totalLeaves)))
        : 1;
      const poly = GENERIC_POLYSEMY_TERMS.has(tok) ? 0.3 : 1;
      score += 2.5 * idf * poly;
    }
  }
  for (const tag of leaf.tags || []) {
    const raw = String(tag).toLowerCase();
    if (raw.length < 3 || (raw === "rag" && !/\b(?:llm|vector|chunk|embed|retriev|index|prompt|context|langchain|chromadb|pinecone|pgvector)\b/i.test(contentLower))) continue;
    const phrase = raw.replace(/-/g, " ");
    const matcher = compileKeywordMatcher(phrase);
    const hyphenMatcher = raw.includes("-") ? compileKeywordMatcher(raw) : null;
    if ((matcher && matcher.test(contentLower)) || (hyphenMatcher && hyphenMatcher.test(contentLower))) {
      const idf = termDf && totalLeaves > 1
        ? Math.min(1.5, Math.max(0.5, idfWeight(termDf.get(raw) || 1, totalLeaves) / idfWeight(4, totalLeaves)))
        : 1;
      const poly = GENERIC_POLYSEMY_TERMS.has(raw) ? 0.3 : 1;
      score += 3.5 * idf * poly;
    }
  }
  return Math.min(16, Number(score.toFixed(2)));
}

function routeArtifacts({
  catalog,
  index,
  files = [],
  query = "",
  contentHints = "",
  diff = "",
  pillar = null,
  maxLeaves = 3,
  maxOverlays = 4,
  requireFileMatch = false
} = {}) {
  const sourceCatalog = index || catalog;
  const allNormalized = normalizeRoutingLeaves(sourceCatalog);
  const normalizedLeaves = filterOverflowLeaves(allNormalized);
  const totalLeaves = normalizedLeaves.length || 1;
  const patternFreq = buildPatternFrequencies(normalizedLeaves);
  const termDf = buildTermFrequencies(normalizedLeaves);

  const filesList = (Array.isArray(files) ? files : files ? [files] : [])
    .map((f) => String(f || "").trim())
    .filter(Boolean);
  const pillarFilter = pillar ? String(pillar).trim().toLowerCase() : null;

  const queryTerms = tokenizeQuery(query);
  const pathTokens = extractPathTokens(filesList);
  // Deduplicate combined terms — eliminates query+path double counting!
  const combinedTerms = Array.from(new Set([...queryTerms, ...pathTokens]));

  const rawDiff = String(diff || "");
  const rawHints = String(contentHints || "");
  const effectiveHints = [
    rawDiff ? stripDiffCommentLines(extractAddedDiffLines(rawDiff), filesList) : "",
    rawHints
      ? (looksLikeUnifiedDiff(rawHints)
          ? stripDiffCommentLines(extractAddedDiffLines(rawHints), filesList)
          : rawHints)
      : ""
  ]
    .filter(Boolean)
    .join("\n");

  const isRawHintsDiff = rawHints ? looksLikeUnifiedDiff(rawHints) : false;
  const headingText = !rawDiff && rawHints && !isRawHintsDiff
    ? rawHints
        .split(/\r?\n/)
        .map((l) => l.match(/^#{1,3}\s+(.+)$/))
        .filter(Boolean)
        .map((m) => m[1])
        .join(" ")
    : "";
  const headingTerms = headingText ? Array.from(new Set(tokenizeQuery(headingText))) : [];

  const techSig = extractTechSignals([query, effectiveHints].filter(Boolean).join("\n"), filesList);
  const hasRichSignal =
    queryTerms.length > 0 ||
    effectiveHints.trim().length > 0 ||
    techSig.names.length > 0;

  const hasHighRiskFiles = filesList.some(isHighRiskFile);
  const fallbackThreshold = hasRichSignal ? 10 : 7;
  const matches = [];

  for (const leaf of normalizedLeaves) {
    if (pillarFilter && leaf.pillar.toLowerCase() !== pillarFilter) continue;

    let fileScore = 0;
    let highRiskFileScore = 0;
    let onlyBareExt = true;
    const matchedPatternSet = new Set();
    let matchedFileCount = 0;

    for (const f of filesList) {
      const fm = matchLeafFileTypes(leaf, f, patternFreq, totalLeaves);
      if (fm.matched) {
        matchedFileCount++;
        if (!fm.onlyBareExt) onlyBareExt = false;
        if (fm.score > fileScore) fileScore = fm.score;
        if (isHighRiskFile(f) && fm.score > highRiskFileScore) {
          highRiskFileScore = fm.score;
        }
        for (const p of fm.matchedPatterns) matchedPatternSet.add(p);
      }
    }

    if (requireFileMatch && filesList.length > 0 && matchedFileCount === 0) {
      continue;
    }

    // Dampen bulk extension dilution in multi-file diffs:
    // benign *.tsx files can gain at most +3, while matching a high-risk file gets +4 priority
    const multiFileBonus =
      matchedFileCount > 1 ? Math.min(onlyBareExt ? 3 : 6, (matchedFileCount - 1) * 1.25) : 0;
    const riskFileBonus = hasHighRiskFiles && highRiskFileScore > 0 ? 4 : 0;
    const totalFileScore = matchedFileCount > 0 ? fileScore + multiFileBonus + riskFileBonus : 0;

    const termScore =
      combinedTerms.length > 0 ? scoreLeafQueryTerms(leaf, combinedTerms, termDf, totalLeaves) : 0;
    const queryOnlyScore =
      queryTerms.length > 0 ? scoreLeafQueryTerms(leaf, queryTerms, termDf, totalLeaves) : 0;
    const headingScore =
      headingTerms.length > 0
        ? Math.min(14, Number((scoreLeafQueryTerms(leaf, headingTerms, termDf, totalLeaves) * 0.55).toFixed(2)))
        : 0;
    const hintScore = effectiveHints
      ? scoreContentHints(leaf, effectiveHints, termDf, totalLeaves)
      : 0;
    const techScore = techSig.boosts.get(leaf.id) || 0;
    const textOnlyScore = Number((queryOnlyScore + hintScore + headingScore + techScore).toFixed(2));

    // Avoid accidental single-word path hits when no query/content/extension matched
    if (
      filesList.length > 0 &&
      !hasRichSignal &&
      matchedFileCount === 0 &&
      termScore < 8
    ) {
      continue;
    }

    // Slight boost for technology/software leaves on ties with non-tech leaves when code files are present
    const codeTieBreaker =
      filesList.length > 0 &&
      /\.(ts|tsx|js|jsx|mjs|cjs|py|go|rs|java|kt|sql|prisma|tf|hcl|yml|yaml|css|scss|pro|gradle)$/i.test(
        filesList.join(" ")
      ) &&
      leaf.pillar === "technology"
        ? 0.25
        : 0;

    // Canonical primary leaf tie-breaker for bare domain-defining extensions
    let canonicalTie = 0;
    for (const f of filesList) {
      const ext = path.posix.extname(toPosix(f).toLowerCase());
      if (ext === ".sql" && leaf.id === "technology/software/data/databases-and-schemas") canonicalTie = Math.max(canonicalTie, 1.5);
      else if (ext === ".prisma" && leaf.id === "technology/software/data/databases-and-schemas") canonicalTie = Math.max(canonicalTie, 1.5);
      else if ((ext === ".tf" || ext === ".tfvars" || ext === ".hcl") && leaf.id === "technology/software/infra-and-sre/cloud-iac-and-finops") canonicalTie = Math.max(canonicalTie, 1.5);
      else if ((ext === ".css" || ext === ".scss") && leaf.id === "technology/software/frontend/css-layout-and-animations") canonicalTie = Math.max(canonicalTie, 1.5);
      else if (ext === ".pro" && leaf.id === "technology/software/mobile/proguard-r8-rules") canonicalTie = Math.max(canonicalTie, 1.5);
    }

    const totalScore = Number(
      (totalFileScore + termScore + hintScore + headingScore + techScore + codeTieBreaker + canonicalTie).toFixed(2)
    );
    if (totalScore <= 0) continue;

    matches.push({
      score: totalScore,
      textOnlyScore,
      leaf,
      onlyBareExt: matchedFileCount > 0 && onlyBareExt && termScore === 0 && hintScore === 0 && headingScore === 0 && techScore === 0,
      matchedPatterns: Array.from(matchedPatternSet)
    });
  }

  matches.sort((a, b) => b.score - a.score || asciiCompare(a.leaf.path, b.leaf.path));

  const top = matches[0] || null;
  const second = matches[1] || null;
  const topScore = top ? top.score : 0;
  const margin = top ? Number((top.score - (second ? second.score : 0)).toFixed(2)) : 0;

  // Count how many leaves share the exact top score (rounded to 0.1) to detect generic extension ties
  const tiedTopCount = top
    ? matches.filter((m) => Math.abs(m.score - topScore) < 0.15).length
    : 0;

  let usedFallback = false;
  let fallbackReason = null;
  let confidence = "low";

  const hasOnlyWeakPattern =
    top &&
    top.matchedPatterns.every((p) => {
      const m = String(p).toLowerCase().match(/^\*([a-z0-9_-]+)\*$/);
      return m && GENERIC_POLYSEMY_TERMS.has(m[1]);
    });

  if (!top) {
    usedFallback = true;
    fallbackReason = "no-match";
    confidence = "abstain";
  } else if (
    !requireFileMatch &&
    (topScore < fallbackThreshold ||
      (tiedTopCount >= 2 &&
        margin === 0 &&
        !top.onlyBareExt &&
        techSig.names.length === 0 &&
        topScore < 18 &&
        hasOnlyWeakPattern))
  ) {
    usedFallback = true;
    fallbackReason = topScore < fallbackThreshold ? "below-confidence-threshold" : "ambiguous-weak-tie";
    confidence = "abstain";
  } else if (top.onlyBareExt && tiedTopCount >= 5) {
    confidence = "low";
    fallbackReason = "ambiguous-extension-tie";
  } else if (topScore >= 20 && margin >= 3) {
    confidence = "high";
  } else if (topScore >= 12 && margin >= 1) {
    confidence = "medium";
  } else if (tiedTopCount >= 3 && margin < 0.5) {
    confidence = "low";
  } else {
    confidence = "medium";
  }

  const leafLimit =
    maxLeaves === Infinity
      ? matches.length
      : Number.isInteger(maxLeaves) && maxLeaves >= 0
        ? maxLeaves
        : 3;

  // Multi-domain text-diversity selection: always keep matches[0] (respecting explicit file matches).
  // When substantial prose/headings span >=2 CORROBORATED distinct pillars (>=2 leaves >= textFloor,
  // or a single leaf >= max(30, 0.65 * topText)), promote top text-matched leaves from qualified
  // pillars/subdomains before filling remaining slots by total score.
  let selectedMatches = matches.slice(0, leafLimit);
  if (!usedFallback && leafLimit >= 3 && matches.length > leafLimit && !pillarFilter) {
    const byText = [...matches].sort(
      (a, b) => b.textOnlyScore - a.textOnlyScore || b.score - a.score || asciiCompare(a.leaf.path, b.leaf.path)
    );
    const topText = byText[0] ? byText[0].textOnlyScore : 0;
    const textFloor = Math.max(18, topText * 0.38);
    const pillarCounts = new Map();
    const pillarBest = new Map();
    for (const m of byText) {
      if (m.textOnlyScore < textFloor) continue;
      pillarCounts.set(m.leaf.pillar, (pillarCounts.get(m.leaf.pillar) || 0) + 1);
      if (!pillarBest.has(m.leaf.pillar)) pillarBest.set(m.leaf.pillar, m);
    }

    const qualifiedPillars = new Set();
    for (const [p, count] of pillarCounts.entries()) {
      const best = pillarBest.get(p);
      if (count >= 2 || (best && best.textOnlyScore >= Math.max(30, topText * 0.65))) {
        qualifiedPillars.add(p);
      }
    }

    if (
      qualifiedPillars.size >= 2 &&
      (effectiveHints.length >= 250 || headingTerms.length >= 3)
    ) {
      const strongQualified = byText.filter(
        (m) => qualifiedPillars.has(m.leaf.pillar) && m.textOnlyScore >= textFloor
      );
      const picked = [];
      const pickedIds = new Set();
      const usedPillars = new Set();
      const usedSubdomains = new Set();

      const addMatch = (m) => {
        if (!m || pickedIds.has(m.leaf.id) || picked.length >= leafLimit) return false;
        picked.push(m);
        pickedIds.add(m.leaf.id);
        usedPillars.add(m.leaf.pillar);
        usedSubdomains.add(`${m.leaf.pillar}/${m.leaf.subdomain}`);
        return true;
      };

      // Always keep highest total-score leaf at slot #1
      addMatch(matches[0]);
      // Pass 1: top leaf from each remaining qualified pillar
      for (const m of strongQualified) {
        if (!usedPillars.has(m.leaf.pillar)) addMatch(m);
      }
      // Pass 2: top distinct pillar/subdomain within qualified pillars (captures multi-section specs)
      for (const m of strongQualified) {
        const subKey = `${m.leaf.pillar}/${m.leaf.subdomain}`;
        if (!usedSubdomains.has(subKey)) addMatch(m);
      }
      // Pass 3: fill remaining slots by total score
      for (const m of matches) {
        if (picked.length >= leafLimit) break;
        addMatch(m);
      }
      selectedMatches = picked;
    }
  }

  const leaves = usedFallback
    ? []
    : selectedMatches.map((m) => ({
        ...m.leaf,
        score: m.score,
        matched_file_types: m.matchedPatterns
      }));

  const overlayText = [query, effectiveHints].filter(Boolean).join("\n");
  const { overlays, allOverlayCandidates } = detectOverlaysInternal(filesList, overlayText, maxOverlays);

  return {
    leaves,
    totalMatches: usedFallback ? 0 : matches.length,
    overlays,
    allOverlayCandidates,
    fallback: "playbooks/_first-principles-fallback.md",
    usedFallback,
    fallbackReason,
    confidence,
    margin,
    topScore,
    techSignals: techSig.names
  };
}

module.exports = {
  OVERLAY_SPECS,
  TECH_SIGNAL_RULES,
  toPosix,
  asciiCompare,
  titleCase,
  globToRegExp,
  matchFilePattern,
  matchLeafFileTypes,
  scoreLeafQueryTerms,
  normalizeRoutingLeaves,
  filterOverflowLeaves,
  extractAddedDiffLines,
  extractTechSignals,
  looksLikeUnifiedDiff,
  isTermNegatedInLine,
  detectOverlays,
  routeArtifacts
};
