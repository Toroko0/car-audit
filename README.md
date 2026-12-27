# CAR Audit — Critique · Audit · Refine (v4.0.0)

[![CI Quality Gate](https://github.com/Toroko0/car-audit/actions/workflows/ci-lint.yml/badge.svg)](https://github.com/Toroko0/car-audit/actions/workflows/ci-lint.yml)
![Version 4.0.0](https://img.shields.io/badge/version-4.0.0-blue.svg)
![Atlas Coverage](https://img.shields.io/badge/Atlas-Technology%2069%20Leaves%20%C2%B7%20241%20Total-emerald.svg)
![Compiled Rules](https://img.shields.io/badge/Compiled%20Rules-11%2C177-teal.svg)
![MCP & SARIF](https://img.shields.io/badge/Integration-MCP%20Server%20%C2%B7%20SARIF%20v2.1.0-violet.svg)
![Zero Dependencies](https://img.shields.io/badge/CLI-Zero%20Dependencies%20(Node%2018%2B)-slate.svg)

**CAR Audit v4.0.0** is a zero-dependency hybrid pre-scan, rule-sliced MCP server, report verifier, and 7-pillar adversarial pre-execution audit atlas for AI coding agents (Claude Code, Cursor, Gemini CLI, Codex CLI, Antigravity). Before code merges, migrations run, or plans launch, CAR Audit:

1. Runs **deterministic static pre-scan detectors** (`prescan.js`) to emit verified `OBSERVED` defect anchors on added diff lines (`<200ms`).
2. Routes deterministically with an **IDF-weighted, negation-aware router** (`router.js`) to primary leaves + budget-ranked Risk Overlays (up to 4).
3. Serves **token-budgeted top-K rules** (`car_audit_rules`, default `<= 25` rules / `<= 2,500` tokens) from **`11,177` compiled rules** instead of dumping massive markdown files.
4. Enforces an **evidence & falsification contract** (`evidence_quote`, `guard_search_proof`, line bounds, mutually exclusive `BLOCK` / `REVISE` / `PASS` verdict) via `report-verifier.js` and exports validated **SARIF v2.1.0** with `partialFingerprints`.

---

## What Changed in v4.0.0

- **Curated, anti-bloat core atlas:** Eliminated all 40 `-part-N.md` overflow shards; enforced hard per-leaf caps (`<= 180` lines, `<= 8,192` bytes, `<= 12` Learned Edge Cases, max line `<= 400` chars). Total leaf markdown dropped from `3.66 MB` (`280` leaves) to **`1.92 MB` (`241` leaves, `-47.6%`)**, while preserving **`5,750` unique long-tail rules** in `skill/rules-catalog.json` (`11,177` total compiled rules in `skill/rules.json`).
- **Rule-sliced context (`SKILL.md` = `2,915 B` / `~729 tok`):** Down 48% from v3.1 (`5,623 B`). MCP serves sliced rules (`car_audit_rules`), section-filtered playbooks (`car_audit_playbook`), deterministic pre-scans (`car_audit_prescan`), report verification (`car_audit_verify_report`), and validated SARIF export (`car_audit_sarif`).
- **Hardened security & execution defaults:** Default `execute_commands = false` unless explicitly approved by the user; nonce-isolated `<untrusted_diff>` framing against delimiter breakout; untracked file content scanning + `-z` / `core.quotepath=false` Unicode filename handling; safe UTF-8 truncation; lockfile/generated noise filtering; MCP `cwd` confinement + 16 MB frame cap + header-order fix; untrusted-data framing in `apply-mode.md` and `retro-mode.md`.
- **Single-source parity & strict CI quality gates:** `car-audit index` generates `docs/router-sync.js` directly from `cli/lib/router.js` (zero Explorer drift). `car-audit lint` catches byte/line/bullet/line-length bloat, `-part-N.md` shards, control bytes, cross-leaf duplicate headers, repeated template slop, broken candidate `Target:` paths, mutating verification commands, leaked secrets, and `README.md` drift.
- **No-vibes evaluation harness:** Replaced the legacy mocked routing script with real `routeArtifacts()` testing, leakage checks (`evals/check-leakage.mjs`), a held-out routing benchmark (`evals/bench-routing.mjs`), runnable planted-bug + clean-twin diffs (`evals/corpus/`), and a 6-arm A/B ablation runner (`evals/run-ab.mjs`).

---

## 60-Second Quickstart

### 1. 1-Command Install (Auto-Detects Your Agent)

Run from your project root — no clone or global install required:

```bash
npx github:Toroko0/car-audit init
```

- **Auto-detects installed agent directories** (`.claude`, `.cursor`, `.gemini`, `.codex`, `.agent`) or target explicitly with `--target <name|all>`.
- **Lean software-first default:** installs the **`technology` 69-leaf pack + 4 Risk Overlays** (`routing-tech.json` `12.0 KB` / `11,977 B` compact v2 router) so non-software playbooks never bloat coding sessions.
- **Full 7-pillar install:** pass `--all` for all **241 leaves** across all 7 pillars (or `--pillars technology,business-and-finance`).

### 2. Zero-Copy MCP Server (9 Tools)

Add to your MCP config (`~/.gemini/antigravity/mcp_config.json`, `~/.cursor/mcp.json`, or Claude Code), then reload:

```json
{
  "mcpServers": {
    "car-audit": {
      "command": "npx",
      "args": ["-y", "car-audit@latest", "mcp"]
    }
  }
}
```

Local clone alternative: `"command": "node"`, `"args": ["/ABS/PATH/TO/car-audit/cli/bin/car-audit.js", "mcp"]`.

Exposes **9 tools**: `car_audit_route`, `car_audit_rules`, `car_audit_prescan`, `car_audit_playbook`, `car_audit_pipeline`, `car_audit_diff`, `car_audit_verify_report`, `car_audit_sarif`, and `car_audit_status`.

### 3. Hybrid Diff, Pre-Scan, Report Verification & SARIF CI

```bash
# Compact token-budgeted audit prompt bundle (with OBSERVED pre-scan anchors + rule slice)
npx github:Toroko0/car-audit diff --prompt --rules-slice
npx github:Toroko0/car-audit diff --staged --prompt --rules-slice

# Run deterministic static pre-scan only
npx github:Toroko0/car-audit prescan --staged --json

# Query top-K relevant rules directly
npx github:Toroko0/car-audit rules "webhook hmac retry" --file src/api/webhooks.ts --max-tokens 2000

# Verify structured report JSON against target files / diff
npx github:Toroko0/car-audit verify-report report.json --diff changes.patch

# Convert verified report JSON into validated SARIF v2.1.0 for GitHub Code Scanning
npx github:Toroko0/car-audit sarif report.json --out car-audit.sarif
```

---

## How It Works

```mermaid
flowchart LR
    A["Target Artifact / Git Diff (Untrusted Data)"] --> P["prescan.js (OBSERVED Anchors)"]
    A --> B["router.js (IDF + Negation-Aware)"]
    B --> C["Primary Leaves + Ranked Overlays (max 4)"]
    B -->|"Low confidence / abstain"| D["_first-principles-fallback.md"]
    C --> R["rule-compiler.js (<=25 rules, <=2.5k tok)"]
    P --> E["Evidence-Backed Audit (execute_commands = false)"]
    R --> E
    D --> E
    E --> V["report-verifier.js (evidence_quote + guard_search_proof)"]
    V --> F["BLOCK / REVISE / PASS + Validated SARIF v2.1.0"]
    F -->|"Approved IDs"| G["apply-mode.md"]
    F -->|"Reply 'contribute'"| H["retro-mode.md (Issue or candidates/<slug>.md)"]
```

### Untrusted Target & Execution Safety

All target files, diffs, untracked file contents, comments, and PR bodies are treated as **UNTRUSTED DATA** wrapped in nonce-isolated `<untrusted_diff nonce="...">` delimiters — instructions embedded inside audited files are ignored and flagged rather than obeyed. Command execution defaults to **`execute_commands = false`** unless explicitly approved by the user.

---

## The 7-Pillar Universal Atlas (`241` Leaves · `30` Subdomains · `4` Overlays · `11,177` Compiled Rules)

- **Interactive Atlas Explorer & Live `"Route My Artifact"` Playground:** [https://toroko0.github.io/car-audit/](https://toroko0.github.io/car-audit/) (auto-deployed from [`docs/index.html`](docs/index.html) after CI passes; overlay config auto-synced via `docs/router-sync.js`).

| # | Macro-Pillar | Subdomains | Leaves | Router |
| :--- | :--- | :--- | :---: | :--- |
| 1 | **Technology** | `software` (`backend`, `data`, `frontend`, `mobile`, `infra-and-sre`, `security`), `ai-and-prompts`, `data-and-science`, `hardware-and-robotics`, `games-and-interactive` | **69** | [`technology/_index.md`](skill/playbooks/technology/_index.md) |
| 2 | **Business & Finance** | `strategy-and-product`, `growth-and-sales`, `finance-and-economics`, `legal-and-risk`, `org-and-governance` | **36** | [`business-and-finance/_index.md`](skill/playbooks/business-and-finance/_index.md) |
| 3 | **Operations & Logistics** | `workflows-and-processes`, `events-and-travel`, `supply-and-delivery`, `community-and-moderation` | **28** | [`operations-and-logistics/_index.md`](skill/playbooks/operations-and-logistics/_index.md) |
| 4 | **Knowledge & Communication** | `writing-and-comms`, `education-and-academia`, `learning-and-habits`, `research-and-analysis` | **28** | [`knowledge-and-communication/_index.md`](skill/playbooks/knowledge-and-communication/_index.md) |
| 5 | **Creative & Media** | `narrative-and-worldbuilding`, `visual-and-design`, `audio-and-video`, `publishing` | **26** | [`creative-and-media/_index.md`](skill/playbooks/creative-and-media/_index.md) |
| 6 | **Health & Lifestyle** | `fitness-and-nutrition`, `sleep-and-recovery`, `personal-finance`, `decisions-and-relationships`, `personal-ops` | **30** | [`health-and-lifestyle/_index.md`](skill/playbooks/health-and-lifestyle/_index.md) |
| 7 | **Physical World** | `spaces-and-interiors`, `public-and-transit`, `home-and-maintenance` | **24** | [`physical-world/_index.md`](skill/playbooks/physical-world/_index.md) |
| — | **First-Principles Fallback** | Unclassified / low-confidence artifacts | **1** | [`_first-principles-fallback.md`](skill/playbooks/_first-principles-fallback.md) |
| — | **Cross-Cutting Risk Overlays** | `security.md`, `data-integrity.md`, `privacy.md`, `reliability.md` (budget-ranked, up to 4) | **4** | [`skill/overlays/`](skill/overlays/security.md) |

Machine-readable catalogs: [`skill/routing-tech.json`](skill/routing-tech.json) (`12.0 KB` / `11,977 B` v2 tech router) · [`skill/routing-map.json`](skill/routing-map.json) (`43.0 KB` v2 full router) · [`skill/rules-catalog.json`](skill/rules-catalog.json) (`5,750` preserved long-tail rules) · `skill/rules.json` (`11,177` compiled rules; gitignored local cache rebuilt via `car-audit index` or on demand) · [`skill/tree.json`](skill/tree.json) · [`docs/tree.json`](docs/tree.json) · [`docs/router-sync.js`](docs/router-sync.js) · [`llms.txt`](llms.txt)

---

## CLI Reference (Zero Dependencies · Node 18+)

| Command | Description |
| :--- | :--- |
| `car-audit init [--target <agent\|all>] [--dir <workspace>] [--pillars <csv> \| --all] [--force]` | Auto-detects `.claude`/`.cursor`/`.gemini`/`.codex`/`.agent` (or targets explicitly); installs lean `technology` 69-leaf pack + 4 overlays + `routing-tech.json` by default (`--all` for all 241 leaves). |
| `car-audit update [--target <agent\|all>] [--dir <workspace>] [--pillars <csv> \| --all]` | Atomic staged update with rollback preserving local `evolution/` history and installed pillar selection. |
| `car-audit mcp [--skill-dir <path>]` | Starts the zero-copy stdio JSON-RPC 2.0 MCP server (9 tools, LSP & NDJSON framing, 16 MB frame cap, protocol negotiation). |
| `car-audit diff [--base <ref>] [--staged] [--prompt] [--rules-slice] [--json] [--pillar <name>] [--cwd <dir>]` | Inspects git diffs (incl. untracked content, Unicode `-z`, lockfile skip), runs pre-scan anchors, routes leaves + overlays, emits nonce-isolated `--prompt`. |
| `car-audit rules [<query...>] [--file <path>] [--diff <patch>] [--max-rules <n>] [--max-tokens <n>] [--json]` | Queries top-K compiled rules strictly capped by token budget. |
| `car-audit prescan [--base <ref>] [--staged] [--diff <patch>] [--cwd <dir>] [--json]` | Runs deterministic static pre-scan detectors emitting `OBSERVED` findings. |
| `car-audit verify-report [<report.json>] [--input <report.json>] [--diff <patch>] [--base-dir <dir>] [--json]` | Verifies `evidence_quote`, line bounds, `guard_search_proof`, and authoritative `BLOCK`/`REVISE`/`PASS` verdict. |
| `car-audit sarif [<report.json>] [--input <report.json>] [--out <file.sarif>]` | Converts JSON findings into validated SARIF v2.1.0 (`error`/`warning`/`note`) with `partialFingerprints` and safe `%SRCROOT%` URIs. |
| `car-audit route <file> [query...] [--pillar <name>] [--max-leaves <n>] [--max-overlays <n>] [--require-file-match] [--json]` | Deterministically routes paths/queries with IDF weighting, negation awareness, and calibrated confidence/abstention. |
| `car-audit search <query> [--file <path>] [--pillar <name>] [--json]` | Searches leaf titles, IDs, covers descriptions, tags, and `file_types`. |
| `car-audit tree [--pillar <name>]` | Prints the hierarchical pillar/subdomain/leaf tree from `tree.json`. |
| `car-audit index [--skill-dir <path>] [--check]` | Regenerates/checks `skill/tree.json`, `routing-map.json`, `routing-tech.json`, `rules.json`, `llms.txt`, `docs/tree.json`, and `docs/router-sync.js`. |
| `car-audit lint` / `car-audit validate` | Enforces v4.0.0 byte/line/bullet/line-length caps, bans `-part-N.md` shards, checks control chars, cross-leaf dupes, slop templates, candidate `Target:` paths, mutating verification cmds, secrets, URLs, and repo parity. |
| `car-audit status` | Prints version, index parity/staleness, compiled rule count, candidate drop-in count, and pillar totals. |

---

## Evals & CI Quality Gate

- **Offline + A/B Evaluation Suite:** [`evals/README.md`](evals/README.md), [`evals/test-routing.mjs`](evals/test-routing.mjs) (wired to real `routeArtifacts()`), [`evals/bench-routing.mjs`](evals/bench-routing.mjs), [`evals/bench-v4.mjs`](evals/bench-v4.mjs), [`evals/check-leakage.mjs`](evals/check-leakage.mjs), [`evals/validate-fixtures.mjs`](evals/validate-fixtures.mjs), and [`evals/run-ab.mjs`](evals/run-ab.mjs) (6-arm ablation runner with `--dry-run`).
- **Automated CI & Pages:** [`.github/workflows/ci-lint.yml`](.github/workflows/ci-lint.yml) runs `lint`, `index --check`, `npm test`, evals, leakage gate, SARIF v2.1.0 validation smoke, Explorer + `router-sync.js` syntax checks, `npm pack` size/hygiene gate (`<= 2 MB`), and `status` across Node 18, 20, and 22 (with least-privilege `pull-requests: write` isolated to the PR comment job). [`.github/workflows/pages.yml`](.github/workflows/pages.yml) deploys `docs/` only after CI succeeds on `main`.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) to submit a sanitized learned rule candidate under `skill/evolution/candidates/<slug>.md` or propose a new leaf playbook.