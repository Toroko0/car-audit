"use strict";

const path = require("path");

function toPosix(p) {
  return String(p || "").replace(/\\/g, "/");
}

function isTestFile(filePath) {
  const norm = toPosix(filePath).toLowerCase();
  const base = path.posix.basename(norm);
  return (
    /(?:^|\/)(?:__tests__|tests?)\//.test(norm) ||
    /\.(?:test|spec)\.[a-z0-9]+$/.test(base) ||
    /^test_[^/]+\.py$/.test(base) ||
    /_test\.go$/.test(base)
  );
}

function isDocFile(filePath) {
  const ext = path.posix.extname(toPosix(filePath).toLowerCase());
  return ext === ".md" || ext === ".txt" || ext === ".rst";
}

function isCommentOnlyLine(line, ext) {
  const t = String(line || "").trim();
  if (!t) return true;
  if (ext === ".sql") return t.startsWith("--") || t.startsWith("/*") || t.startsWith("*");
  if (ext === ".py" || ext === ".yml" || ext === ".yaml" || ext === ".sh" || ext === ".tf" || ext === ".hcl" || ext === ".env" || path.posix.basename(ext) === "dockerfile") {
    return t.startsWith("#");
  }
  return t.startsWith("//") || t.startsWith("/*") || t.startsWith("*") || t.startsWith("<!--");
}

function matchExt(filePath, exts) {
  if (!exts) return true;
  const norm = toPosix(filePath).toLowerCase();
  const base = path.posix.basename(norm);
  const ext = path.posix.extname(base);
  return exts.some((e) => {
    if (e === "dockerfile") return base === "dockerfile" || base.startsWith("dockerfile.");
    if (e === "gha") return /(?:^|\/)\.github\/workflows\/.*\.ya?ml$/.test(norm);
    return ext === e;
  });
}

const CODE_EXTS = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".py", ".go", ".rs", ".java", ".kt", ".rb", ".php"];
const JS_PY_EXTS = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".py"];
const JS_EXTS = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"];
const PY_EXTS = [".py"];
const SQL_EXTS = [".sql", ".ts", ".tsx", ".js", ".jsx", ".py", ".go", ".java", ".kt"];
const ANDROID_EXTS = [".kt", ".java", ".xml"];

const PRESCAN_RULES = [
  // --- Security: Secrets (runs on all non-doc/even-test files) ---
  {
    ruleId: "PS-SEC-001",
    category: "C",
    severity: "critical",
    allowTestFiles: true,
    allowDocs: false,
    regex: /\b(AKIA[0-9A-Z]{16}|sk_live_[0-9a-zA-Z]{16,}|ghp_[0-9a-zA-Z]{20,}|xox[baprs]-[0-9A-Za-z-]{10,}|AIza[0-9A-Za-z\-_]{30,})\b|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
    message: "Hardcoded credential, API secret, or private key material detected in source.",
    fix: "Revoke and rotate the exposed credential immediately; load it from environment variables or a secrets manager.",
    verify_cmd: "rg -n 'AKIA|sk_live_|ghp_|BEGIN .*PRIVATE KEY' ."
  },
  // --- Security: Injection & Execution ---
  {
    ruleId: "PS-SEC-002",
    category: "C",
    severity: "critical",
    exts: SQL_EXTS,
    regex: /(?:query|execute|raw|exec)\s*\(\s*(?:`[^`]*(?:SELECT|INSERT|UPDATE|DELETE|ORDER\s+BY|LIMIT|OFFSET)[^`]*\$\{|f["'][^"']*(?:SELECT|INSERT|UPDATE|DELETE|ORDER\s+BY|LIMIT|OFFSET)[^"']*\{|["'][^"']*(?:SELECT|INSERT|UPDATE|DELETE|ORDER\s+BY|LIMIT|OFFSET)[^"']*["']\s*\+)/i,
    skipRegex: /(?:allowlist|allowed_?cols?|allowed_?columns?|ALLOWED_SORT|SORT_MAP|SAFE_COLUMNS|whitelist|\bnew\s+Map\b|\.get\s*\()/i,
    useContextForSkip: true,
    message: "Potential SQL injection via interpolated or concatenated SQL query string.",
    fix: "Use parameterized query placeholders ($1, ?, %s) and an explicit allowlist map for dynamic column/sort identifiers.",
    verify_cmd: "rg -n 'query\\(`.*\\$\\{|execute\\(f[\x27\"]' src/"
  },
  {
    ruleId: "PS-SEC-003",
    category: "C",
    severity: "critical",
    exts: CODE_EXTS,
    regex: /\b(?:eval\s*\(|new\s+Function\s*\(|os\.system\s*\(|subprocess\.(?:run|Popen|call)\s*\([^)]*shell\s*=\s*True|execSync?\s*\(\s*`[^`]*\$\{)/,
    skipRegex: /\b(?:re\.compile|RegExp|eslint)\b|\/\/\s*safe/i,
    message: "Dangerous dynamic code evaluation or shell-interpolated command execution.",
    fix: "Replace eval/shell=True/interpolated exec with safe parsers or argv-array execution (execFile / subprocess.run([...], shell=False)).",
    verify_cmd: "rg -n '\\beval\\(|shell\\s*=\\s*True|execSync?\\(`' src/"
  },
  {
    ruleId: "PS-SEC-004",
    category: "C",
    severity: "critical",
    exts: JS_PY_EXTS,
    regex: /(?:signature|hmac|digest|x-[a-z-]*sig|\bsig\b)[^;\n]*(?:===|==|!==|!=)[^;\n]*(?:signature|hmac|digest|expected|computed|\bsig\b)/i,
    skipRegex: /timingSafeEqual|compare_digest/i,
    message: "Non-constant-time equality comparison on webhook signature, HMAC, or digest.",
    fix: "Use crypto.timingSafeEqual (Node) or hmac.compare_digest (Python) after verifying equal buffer lengths.",
    verify_cmd: "rg -n 'signature.*===|hmac.*==' src/"
  },
  {
    ruleId: "PS-SEC-005",
    category: "C",
    severity: "critical",
    exts: ["gha"],
    regex: /\bpull_request_target\b|\$\{\{\s*github\.event\.(?:issue|pull_request|comment|review)\.(?:title|body|head\.ref)\s*\}\}/,
    skipRegex: /^(?!run\s*:)(?!.*\bpull_request_target\b)[A-Za-z_][A-Za-z0-9_-]*:\s*["']?\$\{\{\s*github\.event\./,
    message: "GitHub Actions pull_request_target trigger or direct untrusted github.event interpolation in workflow.",
    fix: "Use pull_request for untrusted code or pass event fields via env: variables instead of inline shell interpolation.",
    verify_cmd: "rg -n 'pull_request_target|github\\.event\\.(issue|pull_request|comment)\\.(title|body)' .github/workflows/"
  },
  {
    ruleId: "PS-SEC-006",
    category: "C",
    severity: "critical",
    exts: JS_PY_EXTS,
    regex: /algorithms\s*[:=]\s*\[\s*['"]none['"]|verify_signature['"]?\s*:\s*False|jwt\.decode\s*\(/i,
    skipRegex: /jwt\.verify|verify_signature['"]?\s*:\s*True/i,
    message: "JWT decoded without cryptographic signature verification or 'none' algorithm permitted.",
    fix: "Call jwt.verify() with an explicit algorithm allowlist (e.g., ['RS256']) and issuer/audience validation.",
    verify_cmd: "rg -n 'jwt\\.decode|verify_signature.*False' src/"
  },
  {
    ruleId: "PS-SEC-007",
    category: "C",
    severity: "critical",
    exts: [".tsx", ".jsx", ".ts", ".js", ".vue", ".html"],
    regex: /\bdangerouslySetInnerHTML\b|\.innerHTML\s*=|\bv-html\s*=/,
    skipRegex: /DOMPurify\.sanitize|sanitizeHtml/i,
    message: "Direct raw HTML injection sink detected without visible sanitization.",
    fix: "Render via safe framework escaping or sanitize untrusted HTML with DOMPurify before injection.",
    verify_cmd: "rg -n 'dangerouslySetInnerHTML|\\.innerHTML\\s*=|v-html=' src/"
  },
  {
    ruleId: "PS-SEC-008",
    category: "C",
    severity: "high",
    exts: CODE_EXTS,
    regex: /Access-Control-Allow-Origin['"]?\s*[:=,]\s*['"]\*['"]/i,
    message: "Wildcard CORS Access-Control-Allow-Origin: '*' exposes endpoint responses cross-origin.",
    fix: "Restrict CORS origin to an explicit allowlist of trusted origins; never pair '*' with credentials.",
    verify_cmd: "rg -n 'Access-Control-Allow-Origin' src/"
  },
  {
    ruleId: "PS-SEC-009",
    category: "C",
    severity: "critical",
    exts: CODE_EXTS,
    regex: /\b(?:rejectUnauthorized\s*:\s*false|InsecureSkipVerify\s*:\s*true|verify\s*=\s*False)\b/,
    message: "TLS certificate verification is explicitly disabled, enabling MITM attacks.",
    fix: "Re-enable TLS verification and configure the proper CA bundle instead of disabling certificate checks.",
    verify_cmd: "rg -n 'rejectUnauthorized:\\s*false|InsecureSkipVerify:\\s*true|verify=False' src/"
  },
  {
    ruleId: "PS-SEC-011",
    category: "C",
    severity: "critical",
    exts: [".tf", ".hcl", ".json", ".yml", ".yaml"],
    regex: /"?Action"?\s*[:=]\s*(?:\[\s*)?["']\*["']/,
    message: "Wildcard IAM Action '*' grants overly broad administrative privileges.",
    fix: "Scope IAM actions and resources strictly to the minimum required permissions (least privilege).",
    verify_cmd: "rg -n 'Action.*\"\\*\"' terraform/ infra/"
  },
  {
    ruleId: "PS-SEC-012",
    category: "C",
    severity: "critical",
    exts: [".tf", ".hcl", ".yml", ".yaml"],
    regex: /0\.0\.0\.0\/0/,
    skipRegex: /egress|outbound|80|443/i,
    message: "Public CIDR 0.0.0.0/0 rule detected; verify restricted ports (SSH 22, DB 5432/3306, Redis 6379) are not exposed.",
    fix: "Restrict ingress CIDR blocks to VPC/VPN ranges or use SSM Session Manager / private endpoints.",
    verify_cmd: "rg -n '0\\.0\\.0\\.0/0' ."
  },
  {
    ruleId: "PS-SEC-013",
    category: "C",
    severity: "high",
    exts: PY_EXTS,
    regex: /\b(?:pickle\.loads?\s*\(|yaml\.load\s*\((?![^)]*SafeLoader))/,
    message: "Unsafe deserialization via pickle or yaml.load without SafeLoader allows arbitrary code execution.",
    fix: "Use json for untrusted payloads and yaml.safe_load() for YAML parsing.",
    verify_cmd: "rg -n 'pickle\\.loads?|yaml\\.load\\(' ."
  },
  {
    ruleId: "PS-SEC-014",
    category: "C",
    severity: "high",
    exts: JS_PY_EXTS,
    regex: /\b(?:fetch|axios\.(?:get|post)|requests\.(?:get|post))\s*\(\s*(?:`?\$\{?\s*(?:req(?:uest)?\.(?:query|body|params)|targetUrl|userUrl|webhookUrl|callbackUrl|redirectUrl)|(?:req(?:uest)?\.(?:query|body|params)\.|targetUrl|userUrl|webhookUrl|callbackUrl|redirectUrl))/,
    skipRegex: /(?:allowlist|allowed_?hosts?|ALLOWED_HOSTS|SAFE_HOSTS|new\s+URL|isPrivateIp)/i,
    useContextForSkip: true,
    message: "Potential SSRF: outbound HTTP request URL derived directly from request or dynamic target variable.",
    fix: "Validate URL against an explicit host/scheme allowlist and block private/link-local/metadata IP ranges (169.254.169.254).",
    verify_cmd: "rg -n '(fetch|axios|requests)\\(.*(req(uest)?\\.|targetUrl|userUrl)' src/"
  },
  {
    ruleId: "PS-SEC-015",
    category: "C",
    severity: "high",
    exts: JS_PY_EXTS,
    regex: /\b(?:system_?[pP]rompt\s*\+|role['"]?\s*:\s*['"]system['"][^\n]{0,80}\$\{)/,
    message: "Dynamic input concatenated or interpolated directly into an LLM system prompt.",
    fix: "Isolate untrusted user/retrieved text in structured data blocks with explicit delimiters rather than concatenating into system instructions.",
    verify_cmd: "rg -n 'system_?[pP]rompt\\s*\\+|role.*system.*\\$\\{' src/"
  },
  {
    ruleId: "PS-SEC-016",
    category: "C",
    severity: "critical",
    exts: ANDROID_EXTS,
    regex: /\baddJavascriptInterface\s*\(/,
    message: "Android WebView addJavascriptInterface exposes Java/Kotlin methods to untrusted web content.",
    fix: "Remove addJavascriptInterface where possible or enforce strict origin allowlists with WebMessageListener.",
    verify_cmd: "rg -n 'addJavascriptInterface' ."
  },
  // --- Data Integrity & Financial ---
  {
    ruleId: "PS-DAT-002",
    category: "C",
    severity: "critical",
    exts: JS_PY_EXTS,
    regex: /\b(?:parseFloat\s*\([^)]*(?:amount|price|total|balance)|float\s*\([^)]*(?:amount|price|total|balance))\b/i,
    message: "IEEE-754 floating-point parsing used on monetary value risks cent-rounding drift.",
    fix: "Store and compute money as integer minor units (e.g., cents) or arbitrary-precision Decimal/BigInt.",
    verify_cmd: "rg -n '(parseFloat|float)\\(.*(amount|price|total|balance)' src/"
  },
  {
    ruleId: "PS-DAT-003",
    category: "C",
    severity: "critical",
    exts: [".sql"],
    regex: /\b(?:DROP\s+TABLE\s+(?!IF\s+EXISTS)|ALTER\s+TABLE\s+\S+\s+DROP\s+COLUMN|TRUNCATE\s+TABLE)\b/i,
    message: "Destructive DDL statement drops data/schema irreversibly without expand-and-contract guard.",
    fix: "Use expand-and-contract (stop reads/writes first, verify backup, then drop in a follow-up migration).",
    verify_cmd: "rg -in 'DROP\\s+(TABLE|COLUMN)|TRUNCATE\\s+TABLE' ."
  },
  {
    ruleId: "PS-DAT-004",
    category: "A",
    severity: "high",
    exts: [".sql"],
    regex: /\bCREATE\s+(?:UNIQUE\s+)?INDEX\s+(?!CONCURRENTLY\b|IF\s+NOT\s+EXISTS\s+CONCURRENTLY)/i,
    message: "PostgreSQL CREATE INDEX without CONCURRENTLY acquires a write-blocking SHARE lock on the table.",
    fix: "Use CREATE INDEX CONCURRENTLY outside a transaction block for live production tables.",
    verify_cmd: "rg -in 'CREATE\\s+(UNIQUE\\s+)?INDEX' ."
  },
  {
    ruleId: "PS-DAT-005",
    category: "A",
    severity: "high",
    exts: [".sql"],
    regex: /\bON\s+DELETE\s+CASCADE\b/i,
    message: "ON DELETE CASCADE can trigger unintended bulk deletion across related/financial tables.",
    fix: "Confirm cascade blast radius; prefer ON DELETE RESTRICT or soft-delete archival for ledger/audit/order records.",
    verify_cmd: "rg -in 'ON\\s+DELETE\\s+CASCADE' ."
  },
  // --- Reliability, Infra & Mobile ---
  {
    ruleId: "PS-REL-001",
    category: "A",
    severity: "high",
    exts: ["dockerfile"],
    regex: /^FROM\s+[^\s@]+:latest\b/i,
    message: "Dockerfile pins base image to mutable ':latest' tag, breaking build reproducibility.",
    fix: "Pin to an immutable version tag and SHA256 digest (e.g., node:22-alpine@sha256:...).",
    verify_cmd: "rg -in '^FROM\\s+.*:latest' Dockerfile*"
  },
  {
    ruleId: "PS-REL-002",
    category: "C",
    severity: "high",
    exts: ["dockerfile", ".sh"],
    regex: /(?:curl|wget)[^|\n]+\|\s*(?:sh|bash)\b/i,
    message: "Piping remote download directly into a shell without integrity verification.",
    fix: "Download the artifact, verify its SHA256 checksum or signature, then execute.",
    verify_cmd: "rg -n '(curl|wget).*\\|\\s*(sh|bash)' ."
  },
  {
    ruleId: "PS-REL-004",
    category: "A",
    severity: "high",
    exts: ["gha"],
    regex: /^\s*-?\s*uses:\s*[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+@(?:main|master|latest)\b/,
    message: "GitHub Action pinned to a mutable branch/tag (@main/@master/@latest) enables supply-chain tampering.",
    fix: "Pin third-party actions to a full 40-character commit SHA.",
    verify_cmd: "rg -n 'uses:.*@(main|master|latest)' .github/workflows/"
  },
  {
    ruleId: "PS-REL-005",
    category: "A",
    severity: "medium",
    exts: CODE_EXTS,
    regex: /\bcatch\s*(?:\([^)]*\))?\s*\{\s*\}|^\s*except(?:\s+\w+)?\s*:\s*pass\s*$/,
    message: "Empty catch / silent except: pass swallows errors without logging, propagation, or fallback.",
    fix: "Log structured error context or rethrow; only ignore explicitly expected exceptions with a rationale comment.",
    verify_cmd: "rg -n 'catch\\s*(\\([^)]*\\))?\\s*\\{\\s*\\}|except.*:\\s*pass' src/"
  },
  {
    ruleId: "PS-REL-006",
    category: "C",
    severity: "high",
    exts: ANDROID_EXTS,
    regex: /PendingIntent\.(?:getActivity|getService|getBroadcast)\s*\(/,
    skipRegex: /FLAG_IMMUTABLE|FLAG_MUTABLE/,
    message: "Android PendingIntent missing explicit FLAG_IMMUTABLE or FLAG_MUTABLE (throws on API 31+ / hijacking risk).",
    fix: "Specify PendingIntent.FLAG_IMMUTABLE (preferred) or FLAG_MUTABLE with an explicit target component.",
    verify_cmd: "rg -n 'PendingIntent\\.get' ."
  },
  {
    ruleId: "PS-REL-006B",
    category: "A",
    severity: "high",
    exts: ANDROID_EXTS,
    regex: /\bFLAG_MUTABLE\b/,
    message: "Android PendingIntent uses FLAG_MUTABLE; verify the underlying Intent is explicit to prevent hijacking.",
    fix: "Prefer FLAG_IMMUTABLE unless mutability is required; if mutable, set an explicit component/package on the Intent.",
    verify_cmd: "rg -n 'FLAG_MUTABLE' ."
  },
  {
    ruleId: "PS-REL-007",
    category: "A",
    severity: "high",
    exts: [".xml"],
    regex: /android:allowBackup\s*=\s*"true"/,
    message: "android:allowBackup='true' permits ADB/cloud extraction of app local data and tokens.",
    fix: "Set android:allowBackup='false' or configure strict dataExtractionRules excluding sensitive storage.",
    verify_cmd: "rg -n 'allowBackup=\"true\"' ."
  }
];

function checkBlockRules(filePath, content, addedLineSet = null, isFullFile = true) {
  const findings = [];
  const norm = toPosix(filePath);
  const ext = path.posix.extname(norm).toLowerCase();
  const base = path.posix.basename(norm).toLowerCase();
  if (isTestFile(norm)) return findings;

  const lines = String(content || "").replace(/\r\n/g, "\n").split("\n");
  const isLineActive = (lineNum) => !addedLineSet || addedLineSet.has(lineNum);

  // PS-DAT-001: SELECT ... FOR UPDATE held across outbound HTTP/gateway call in the same file block
  if (JS_PY_EXTS.includes(ext) && /\bFOR\s+UPDATE\b/i.test(content)) {
    let lockLine = -1;
    let httpLine = -1;
    for (let i = 0; i < lines.length; i++) {
      if (isCommentOnlyLine(lines[i], ext)) continue;
      if (lockLine === -1 && /\bFOR\s+UPDATE\b/i.test(lines[i])) lockLine = i + 1;
      if (
        lockLine !== -1 &&
        i + 1 - lockLine <= 40 &&
        /\b(?:fetch\s*\(|axios\.|stripe\.(?:charges|paymentIntents)|requests\.(?:get|post|put)|http\.request)\b/i.test(
          lines[i]
        )
      ) {
        httpLine = i + 1;
        break;
      }
    }
    if (lockLine !== -1 && httpLine !== -1 && (isLineActive(lockLine) || isLineActive(httpLine))) {
      findings.push({
        ruleId: "PS-DAT-001",
        category: "C",
        severity: "critical",
        confidence: "OBSERVED",
        file: norm,
        line: lockLine,
        evidence_quote: lines[lockLine - 1].trim().slice(0, 180),
        message: `DB row lock (FOR UPDATE at line ${lockLine}) appears held across outbound HTTP/gateway call at line ${httpLine}.`,
        fix: "Persist a 'pending' reservation and commit/release the DB lock before making the external network call.",
        verify_cmd: `rg -n -C 5 'FOR UPDATE' ${norm}`
      });
    }
  }

  // PS-DAT-006: Charge/payment creation missing Idempotency-Key in full file
  if (isFullFile && JS_PY_EXTS.includes(ext)) {
    const chargeIdx = lines.findIndex(
      (l) => !isCommentOnlyLine(l, ext) && /\b(?:stripe\.(?:charges|paymentIntents)\.create|\/v\d+\/charges)\b/i.test(l)
    );
    if (chargeIdx !== -1 && !/idempotency/i.test(content) && isLineActive(chargeIdx + 1)) {
      findings.push({
        ruleId: "PS-DAT-006",
        category: "C",
        severity: "critical",
        confidence: "OBSERVED",
        file: norm,
        line: chargeIdx + 1,
        evidence_quote: lines[chargeIdx].trim().slice(0, 180),
        message: "Payment/charge operation detected with no Idempotency-Key handling in the same file.",
        fix: "Require an Idempotency-Key header, enforce a unique DB constraint, and replay stored responses on retry.",
        verify_cmd: `rg -n -i 'idempotency' ${norm}`
      });
    }
  }

  // PS-SEC-004B: Inbound webhook handler missing HMAC/signature verification
  if (isFullFile && JS_PY_EXTS.includes(ext)) {
    const whIdx = lines.findIndex(
      (l) =>
        !isCommentOnlyLine(l, ext) &&
        /(?:\.(?:post|put)\s*\([^)]*webhook|def\s+\w*webhook|function\s+\w*webhook|handleWebhook|webhookHandler)/i.test(l)
    );
    if (
      whIdx !== -1 &&
      !/(?:timingSafeEqual|compare_digest|constructEvent|verifySignature|verifyHmac|verify_signature|svix)/i.test(content) &&
      isLineActive(whIdx + 1)
    ) {
      findings.push({
        ruleId: "PS-SEC-004B",
        category: "C",
        severity: "critical",
        confidence: "OBSERVED",
        file: norm,
        line: whIdx + 1,
        evidence_quote: lines[whIdx].trim().slice(0, 180),
        message: "Inbound webhook handler appears to accept events without cryptographic HMAC/signature verification.",
        fix: "Verify the raw request body signature with crypto.timingSafeEqual / hmac.compare_digest (or SDK constructEvent) and enforce replay timestamp tolerance.",
        verify_cmd: `rg -n -i 'timingSafeEqual|compare_digest|constructEvent|verify' ${norm}`
      });
    }
  }

  // PS-SEC-017: Multi-tenant cache key omitting tenant/org scope
  if (isFullFile && JS_PY_EXTS.includes(ext) && /\b(?:tenantId|tenant_id|orgId|org_id)\b/.test(content)) {
    const cacheIdx = lines.findIndex(
      (l) =>
        !isCommentOnlyLine(l, ext) &&
        /\bcache[Kk]ey\s*=\s*(?:`[^`]+`|["'][^"']+["']\s*\+|f["'][^"']+["'])/.test(l) &&
        !/(?:tenant|org)/i.test(l)
    );
    if (cacheIdx !== -1 && isLineActive(cacheIdx + 1)) {
      findings.push({
        ruleId: "PS-SEC-017",
        category: "C",
        severity: "high",
        confidence: "OBSERVED",
        file: norm,
        line: cacheIdx + 1,
        evidence_quote: lines[cacheIdx].trim().slice(0, 180),
        message: "Cache key constructed without visible tenant/org namespace inside a multi-tenant file (cross-tenant leak risk).",
        fix: "Include the validated tenant_id / org_id prefix in every cache key.",
        verify_cmd: `rg -n 'cache_?[kK]ey' ${norm}`
      });
    }
  }

  // PS-REL-001b: Dockerfile missing USER directive (runs as root)
  if (isFullFile && (base === "dockerfile" || base.startsWith("dockerfile."))) {
    const fromIdx = lines.findIndex((l) => /^FROM\s+/i.test(l.trim()));
    const hasUser = lines.some((l) => /^USER\s+(?!root\b|0\b)/i.test(l.trim()));
    if (fromIdx !== -1 && !hasUser && isLineActive(fromIdx + 1)) {
      findings.push({
        ruleId: "PS-REL-001B",
        category: "A",
        severity: "high",
        confidence: "OBSERVED",
        file: norm,
        line: fromIdx + 1,
        evidence_quote: lines[fromIdx].trim().slice(0, 180),
        message: "Dockerfile defines FROM image with no non-root USER directive; container runs as root.",
        fix: "Add a dedicated non-root user and switch with USER <nonroot> before CMD/ENTRYPOINT.",
        verify_cmd: `rg -n '^USER\\s+' ${norm}`
      });
    }
  }

  // PS-REL-003: Kubernetes Deployment missing resources.limits or readinessProbe
  if (isFullFile && (ext === ".yml" || ext === ".yaml") && /^\s*kind:\s*Deployment\b/m.test(content)) {
    const kindIdx = lines.findIndex((l) => /^\s*kind:\s*Deployment\b/.test(l));
    if (kindIdx !== -1 && isLineActive(kindIdx + 1)) {
      const missing = [];
      if (!/\blimits\s*:/.test(content)) missing.push("resources.limits");
      if (!/\breadinessProbe\s*:/.test(content)) missing.push("readinessProbe");
      if (missing.length > 0) {
        findings.push({
          ruleId: "PS-REL-003",
          category: "A",
          severity: "high",
          confidence: "OBSERVED",
          file: norm,
          line: kindIdx + 1,
          evidence_quote: lines[kindIdx].trim().slice(0, 180),
          message: `Kubernetes Deployment missing ${missing.join(" and ")}.`,
          fix: `Add ${missing.join(" and ")} to the container spec to prevent OOM neighbor impact and bad rollouts.`,
          verify_cmd: `rg -n 'limits:|readinessProbe:' ${norm}`
        });
      }
    }
  }

  // PS-DAT-004B: CREATE INDEX CONCURRENTLY inside explicit BEGIN...COMMIT transaction
  if (ext === ".sql" && /\bBEGIN\b/i.test(content) && /\bCREATE\s+(?:UNIQUE\s+)?INDEX\s+CONCURRENTLY\b/i.test(content)) {
    const idx = lines.findIndex((l) => !isCommentOnlyLine(l, ext) && /\bCREATE\s+(?:UNIQUE\s+)?INDEX\s+CONCURRENTLY\b/i.test(l));
    if (idx !== -1 && isLineActive(idx + 1)) {
      findings.push({
        ruleId: "PS-DAT-004B",
        category: "C",
        severity: "critical",
        confidence: "OBSERVED",
        file: norm,
        line: idx + 1,
        evidence_quote: lines[idx].trim().slice(0, 180),
        message: "CREATE INDEX CONCURRENTLY cannot execute inside a transaction block (BEGIN...COMMIT).",
        fix: "Remove the surrounding transaction block or run this migration with autocommit enabled.",
        verify_cmd: `rg -in 'BEGIN|CONCURRENTLY' ${norm}`
      });
    }
  }

  return findings;
}

function scanSingleLine(filePath, lineNum, rawLine, findings, contextWindow = "") {
  const norm = toPosix(filePath);
  const ext = path.posix.extname(norm).toLowerCase() || path.posix.basename(norm).toLowerCase();
  if (isCommentOnlyLine(rawLine, ext)) return;

  const trimmed = rawLine.trim();
  if (!trimmed) return;

  const isTest = isTestFile(norm);
  const isDoc = isDocFile(norm);

  for (const rule of PRESCAN_RULES) {
    if (isDoc && !rule.allowDocs) continue;
    if (isTest && !rule.allowTestFiles) continue;
    if (rule.exts && !matchExt(norm, rule.exts)) continue;
    if (!rule.regex.test(trimmed)) continue;
    const skipHaystack = rule.useContextForSkip && contextWindow ? `${contextWindow}\n${trimmed}` : trimmed;
    if (rule.skipRegex && rule.skipRegex.test(skipHaystack)) continue;

    findings.push({
      ruleId: rule.ruleId,
      category: rule.category,
      severity: rule.severity,
      confidence: "OBSERVED",
      file: norm,
      line: lineNum,
      evidence_quote: trimmed.slice(0, 180),
      message: rule.message,
      fix: rule.fix,
      verify_cmd: rule.verify_cmd
    });
  }
}

function prescanFiles(filesWithContent, opts = {}) {
  const list = Array.isArray(filesWithContent) ? filesWithContent : [];
  const maxFindings = Number.isInteger(opts.maxFindings) && opts.maxFindings > 0 ? opts.maxFindings : 200;
  const findings = [];

  for (const entry of list) {
    if (findings.length >= maxFindings) break;
    const file = entry && (entry.file || entry.path);
    const content = entry && typeof entry.content === "string" ? entry.content : "";
    if (!file || !content) continue;

    const lines = content.replace(/\r\n/g, "\n").split("\n");
    for (let i = 0; i < lines.length; i++) {
      const ctx = lines.slice(Math.max(0, i - 8), i).join("\n");
      scanSingleLine(file, i + 1, lines[i], findings, ctx);
      if (findings.length >= maxFindings) break;
    }

    if (findings.length < maxFindings) {
      for (const bf of checkBlockRules(file, content, null, true)) {
        findings.push(bf);
        if (findings.length >= maxFindings) break;
      }
    }
  }

  return findings;
}

function parseUnifiedDiff(diffText) {
  const files = [];
  let current = null;
  let newLineNum = 0;

  for (const rawLine of String(diffText || "").replace(/\r\n/g, "\n").split("\n")) {
    const gitHeader = rawLine.match(/^diff --git a\/(.+?) b\/(.+)$/);
    if (gitHeader) {
      current = { file: toPosix(gitHeader[2]), isNewFile: false, addedLines: [] };
      files.push(current);
      newLineNum = 0;
      continue;
    }

    const plusFile = rawLine.match(/^\+\+\+\s+(?:b\/)?(.+)$/);
    if (plusFile) {
      const p = plusFile[1].trim();
      if (p === "/dev/null") {
        current = null;
      } else if (!current) {
        current = { file: toPosix(p), isNewFile: false, addedLines: [] };
        files.push(current);
      } else {
        current.file = toPosix(p);
      }
      continue;
    }

    const hunk = rawLine.match(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/);
    if (hunk && current) {
      if (/^@@ -0,0 \+1/.test(rawLine)) current.isNewFile = true;
      newLineNum = Number(hunk[1]);
      continue;
    }

    if (!current || newLineNum <= 0) continue;

    if (rawLine.startsWith("+")) {
      current.addedLines.push({ line: newLineNum, text: rawLine.slice(1) });
      newLineNum++;
    } else if (rawLine.startsWith("-")) {
      // Removed lines do not advance new-file line counter and are not scanned
    } else if (rawLine.startsWith(" ")) {
      newLineNum++;
    }
  }

  return files;
}

function prescanDiff(diffText, opts = {}) {
  const maxFindings = Number.isInteger(opts.maxFindings) && opts.maxFindings > 0 ? opts.maxFindings : 200;
  const fullFiles = opts.fullFiles && typeof opts.fullFiles === "object" ? opts.fullFiles : null;
  const parsedFiles = parseUnifiedDiff(diffText);
  const findings = [];

  for (const pf of parsedFiles) {
    if (findings.length >= maxFindings) break;
    const addedLineSet = new Set();
    const fullLines =
      fullFiles && typeof fullFiles[pf.file] === "string"
        ? fullFiles[pf.file].replace(/\r\n/g, "\n").split("\n")
        : null;
    for (let i = 0; i < pf.addedLines.length; i++) {
      const al = pf.addedLines[i];
      addedLineSet.add(al.line);
      const ctx = fullLines
        ? fullLines.slice(Math.max(0, al.line - 9), Math.max(0, al.line - 1)).join("\n")
        : pf.addedLines.slice(Math.max(0, i - 8), i).map((x) => x.text).join("\n");
      scanSingleLine(pf.file, al.line, al.text, findings, ctx);
      if (findings.length >= maxFindings) break;
    }

    if (findings.length < maxFindings) {
      const fullContent = fullFiles ? fullFiles[pf.file] : null;
      const blockText =
        typeof fullContent === "string"
          ? fullContent
          : pf.addedLines.map((a) => a.text).join("\n");
      const isFull = typeof fullContent === "string" || pf.isNewFile;
      for (const bf of checkBlockRules(pf.file, blockText, addedLineSet, isFull)) {
        findings.push(bf);
        if (findings.length >= maxFindings) break;
      }
    }
  }

  return findings;
}

module.exports = {
  PRESCAN_RULES,
  prescanFiles,
  prescanDiff,
  parseUnifiedDiff
};
