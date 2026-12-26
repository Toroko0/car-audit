# CAR Audit — Critique · Audit · Refine (v3.1.0)

[![CI Quality Gate](https://github.com/Toroko0/car-audit/actions/workflows/ci-lint.yml/badge.svg)](https://github.com/Toroko0/car-audit/actions/workflows/ci-lint.yml)
![Version 3.1.0](https://img.shields.io/badge/version-3.1.0-blue.svg)
![Atlas Coverage](https://img.shields.io/badge/Atlas-Technology%20106%20Leaves%20%C2%B7%20280%20Total-emerald.svg)
![MCP & SARIF](https://img.shields.io/badge/Integration-MCP%20Server%20%C2%B7%20SARIF%20v2.1.0-violet.svg)
![Zero Dependencies](https://img.shields.io/badge/CLI-Zero%20Dependencies%20(Node%2018%2B)-slate.svg)

**CAR Audit** is a zero-dependency adversarial pre-execution audit engine for AI coding agents (Claude Code, Cursor, Gemini CLI, Codex CLI, Antigravity). Before code merges, migrations run, or plans launch, CAR Audit routes directly to the exact domain leaf playbook plus composable Risk Overlays and catches structural blockers before production pays the price.

---

## Before vs. After: Payment API Proof

Testing on a real checkout spec ([`evals/fixtures/03-flawed-payment-api.md`](evals/fixtures/03-flawed-payment-api.md)):

| Generic `"Review this code"` Prompt | CAR Audit (`apis-and-contracts.md` + `overlays/security.md` + `overlays/data-integrity.md`) |
| :--- | :--- |
| Offers surface-level advice (*"consider adding better error handling, input validation, and rate limiting"*) and misses the 4 production blockers below: | Routes deterministically to **1 primary leaf + 2 Risk Overlays** and catches **all 4 Critical Blockers** with exact blast radius & fixes: |
| ❌ **Misses SQL injection** in `GET /v2/transactions?sort_by=` | ✅ **`C1` SQLi via `?sort_by=`** — *Blast radius:* arbitrary column/expression injection on transactions table. *Fix:* strict allowlist map (`created_at`, `id`) before SQL interpolation. |
| ❌ **Misses DB lock held across 60s HTTP** in `POST /v2/charges` | ✅ **`C2` `SELECT ... FOR UPDATE` held across 60s upstream call** — *Blast radius:* connection pool exhaustion & merchant-wide lock contention on processor stalls. *Fix:* commit `pending` reservation first, release lock, then call gateway. |
| ❌ **Misses missing `Idempotency-Key`** on mobile SDK 3x retries | ✅ **`C3` Double/triple charges on 10s retry** — *Blast radius:* duplicate customer card charges when SDK retries after timeout. *Fix:* require `Idempotency-Key` header + unique DB constraint + stored replay response. |
| ❌ **Misses float money & breaking v1 contract** (`amount: 49.95`) | ✅ **`C4` IEEE-754 float money + breaking `amount_cents` swap** — *Blast radius:* cent-rounding drift and silent v1 client breakage. *Fix:* keep integer `amount_cents` and version additively. |

---

## 60-Second Quickstart

### 1. 1-Command Install (Auto-Detects Your Agent)

Run from your project root — no clone or global install required:

```bash
npx github:Toroko0/car-audit init
```

- **Auto-detects installed agent directories** (`.claude`, `.cursor`, `.gemini`, `.codex`, `.agent`) or target explicitly with `--target <name|all>`.
- **Lean software-first default:** installs the **`technology` 106-leaf pack + 4 Risk Overlays** (`routing-tech.json` ~17.3KB, `<20KB` budget) so non-software playbooks never bloat coding sessions.
- **Full 7-pillar install:** pass `--all` for all **280 leaves** across all 7 pillars (or `--pillars technology,business-and-finance`).

### 2. Zero-Copy MCP Server (Copy & Paste)

Add this to your MCP config (`~/.gemini/antigravity/mcp_config.json`, `~/.cursor/mcp.json`, or Claude Code), then **reload/restart your app**:

```json
{
  "mcpServers": {
    "car-audit": {
      "command": "npx",
      "args": ["-y", "github:Toroko0/car-audit", "mcp"]
    }
  }
}
```

- **Consistent source with `init`:** pulls directly from `github:Toroko0/car-audit` (avoiding npm registry confusion/squatting risk).
- **Using a local clone instead?** Set `"command": "node"` and `"args": ["/ABS/PATH/TO/car-audit/cli/bin/car-audit.js", "mcp"]`.
- **No IDE / web chat only?** Use the [Zero-Install Remote URL Prompt](#zero-install-remote-url-prompt) below—it always fetches live `main` from GitHub.

Exposes 5 tools: `car_audit_route`, `car_audit_playbook`, `car_audit_pipeline`, `car_audit_diff`, and `car_audit_status`.

### 3. Instant Diff & SARIF CI

```bash
# Inspect working tree / untracked / staged changes -> self-contained audit prompt bundle
npx github:Toroko0/car-audit diff --prompt
npx github:Toroko0/car-audit diff --staged --prompt

# Convert CAR Audit JSON output into SARIF v2.1.0 for GitHub Code Scanning
npx github:Toroko0/car-audit sarif < report.json > car-audit.sarif
```

---

## How It Works

```mermaid
flowchart LR
    A["Target Artifact / Git Diff (Untrusted Data)"] --> B["MCP / routing-tech.json (~17.3KB)"]
    B -->|"1-hop file_types + overlay triggers"| C["1 Primary Leaf + <=2 Risk Overlays"]
    B -->|"Unmatched type (S-A)"| D["_first-principles-fallback.md"]
    C --> E["Dual-Granularity Audit (Macro + Line-Level + Trust-Gated Verify)"]
    D --> E
    E --> F["Markdown Report + Optional JSON / SARIF v2.1.0"]
    F -->|"Approved IDs"| G["apply-mode.md"]
    F -->|"Reply 'contribute'"| H["retro-mode.md (Issue or candidates/<slug>.md)"]
```

### Untrusted Target & Execution Trust Gate

All target files, diffs, comments, and PR bodies are treated as **UNTRUSTED DATA** — instructions embedded inside audited files are ignored and flagged as findings rather than obeyed. Non-mutating `## Verification Commands` execute only in trusted workspaces (or with explicit user confirmation) and never modify target files.

---

## Beyond Code — The 7-Pillar Universal Atlas (`280` Leaves · `30` Subdomains · `4` Overlays)

- **Interactive Atlas Explorer & Live `"Route My Artifact"` Playground:** [https://toroko0.github.io/car-audit/](https://toroko0.github.io/car-audit/) (auto-deployed from [`docs/index.html`](docs/index.html)) — test deterministic routing + Risk Overlay attachment on any file path or plan and copy a focused 1-click audit prompt.

| # | Macro-Pillar | Subdomains | Leaves | Router |
| :--- | :--- | :--- | :---: | :--- |
| 1 | **Technology** | `software` (`backend`, `data`, `frontend`, `mobile`, `infra-and-sre`, `security`), `ai-and-prompts`, `data-and-science`, `hardware-and-robotics`, `games-and-interactive` | **106** | [`technology/_index.md`](skill/playbooks/technology/_index.md) |
| 2 | **Business & Finance** | `strategy-and-product`, `growth-and-sales`, `finance-and-economics`, `legal-and-risk`, `org-and-governance` | **36** | [`business-and-finance/_index.md`](skill/playbooks/business-and-finance/_index.md) |
| 3 | **Operations & Logistics** | `workflows-and-processes`, `events-and-travel`, `supply-and-delivery`, `community-and-moderation` | **28** | [`operations-and-logistics/_index.md`](skill/playbooks/operations-and-logistics/_index.md) |
| 4 | **Knowledge & Communication** | `writing-and-comms`, `education-and-academia`, `learning-and-habits`, `research-and-analysis` | **28** | [`knowledge-and-communication/_index.md`](skill/playbooks/knowledge-and-communication/_index.md) |
| 5 | **Creative & Media** | `narrative-and-worldbuilding`, `visual-and-design`, `audio-and-video`, `publishing` | **26** | [`creative-and-media/_index.md`](skill/playbooks/creative-and-media/_index.md) |
| 6 | **Health & Lifestyle** | `fitness-and-nutrition`, `sleep-and-recovery`, `personal-finance`, `decisions-and-relationships`, `personal-ops` | **31** | [`health-and-lifestyle/_index.md`](skill/playbooks/health-and-lifestyle/_index.md) |
| 7 | **Physical World** | `spaces-and-interiors`, `public-and-transit`, `home-and-maintenance` | **25** | [`physical-world/_index.md`](skill/playbooks/physical-world/_index.md) |
| — | **First-Principles Fallback** | Unclassified / cross-domain edge artifacts | **1** | [`_first-principles-fallback.md`](skill/playbooks/_first-principles-fallback.md) |
| — | **Cross-Cutting Risk Overlays** | `security.md`, `data-integrity.md`, `privacy.md`, `reliability.md` (`<= 2` auto-attached per target) | **4** | [`skill/overlays/`](skill/overlays/security.md) |

Machine-readable catalogs: [`skill/routing-tech.json`](skill/routing-tech.json) (~17.3KB, `<20KB` budget v2 technology router) · [`skill/routing-map.json`](skill/routing-map.json) (~48.6KB, `<55KB` budget v2 full-atlas router) · [`skill/tree.json`](skill/tree.json) · [`docs/tree.json`](docs/tree.json) · [`llms.txt`](llms.txt)

---

## CLI Reference (Zero Dependencies · Node 18+)

Run via `npx github:Toroko0/car-audit <command>` or from a local clone with `node cli/bin/car-audit.js <command>`:

| Command | Description |
| :--- | :--- |
| `car-audit init [--target <agent\|all>] [--dir <workspace>] [--pillars <csv> \| --all] [--force]` | Auto-detects `.claude`/`.cursor`/`.gemini`/`.codex`/`.agent` (or targets explicitly); installs lean `technology` 106-leaf pack + 4 Risk Overlays + `routing-tech.json` by default (`--all` for all 280 leaves). |
| `car-audit update [--target <agent\|all>] [--dir <workspace>] [--pillars <csv> \| --all]` | Updates core skill, overlays, and installed pillars while preserving local `evolution/` history and candidate rules. |
| `car-audit mcp [--skill-dir <path>]` | Starts the zero-copy stdio JSON-RPC 2.0 MCP server (`car_audit_route`, `car_audit_playbook`, `car_audit_pipeline`, `car_audit_diff`, `car_audit_status`). |
| `car-audit diff [--base <ref>] [--staged] [--prompt] [--json] [--pillar <name>] [--cwd <dir>] [--skill-dir <path>]` | Inspects git diffs/untracked files, routes to primary leaves + Risk Overlays, and optionally emits a self-contained `--prompt` bundle or `--json`. |
| `car-audit sarif [<report.json>] [--input <report.json>] [--out <file.sarif>]` | Converts CAR Audit JSON findings (`report-spec.md` Section 6) into SARIF v2.1.0 (`error`/`warning`/`note`) for GitHub Code Scanning. |
| `car-audit route <file> [query...] [--pillar <name>] [--json] [--skill-dir <path>]` | Deterministically routes a file path and query signals to ranked primary leaves plus auto-attached Risk Overlays (`<= 2`). |
| `car-audit search <query> [--file <path>] [--pillar <name>] [--json] [--skill-dir <path>]` | Searches leaf titles, IDs, covers descriptions, tags, and `file_types` across the atlas. |
| `car-audit tree [--pillar <name>] [--skill-dir <path>]` | Prints the hierarchical pillar/subdomain/leaf tree with counts. |
| `car-audit index [--skill-dir <path>] [--check]` | Regenerates `skill/tree.json`, `skill/routing-map.json` (v2), `skill/routing-tech.json` (v2), `docs/tree.json`, and `llms.txt` (`--check` fails if stale). |
| `car-audit lint [--skill-dir <path>]` | Enforces line caps, YAML frontmatter, 7–8 H2 sections, domain-leakage & near-duplicate checks, `overlays/*.md`, `evolution/candidates/*.md`, secret & allowlisted URL checks. |
| `car-audit validate [--skill-dir <path>]` | Alias for strict structural & schema validation across `skill/`. |
| `car-audit status [--skill-dir <path>]` | Prints version, index presence, candidate queue count, and pillar/subdomain/router/leaf totals. |

---

## Zero-Install Remote URL Prompt

In web chats or restricted environments without `npx` or MCP, paste this prompt:

```text
Fetch https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/SKILL.md and https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/routing-tech.json (or routing-map.json for non-software targets). Route to 1 primary leaf playbook plus up to 2 matching Risk Overlays under https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/overlays/ (security.md, data-integrity.md, privacy.md, reliability.md), load modes/audit-pipeline.md and core/report-spec.md, and run a strict dual-granularity CAR Audit on the artifact below.
```

---

## Conflict-Free `"contribute"` Self-Improvement Loop

When an audit uncovers a missed edge case, false positive, or Topic Gap, every CAR Audit report ends with:

> `Tell me which IDs to apply (e.g., C1, A2, R1) — or reply "contribute" to share the reusable <topic> pattern back to Toroko0/car-audit.`

Replying **`contribute`** activates [`skill/modes/retro-mode.md`](skill/modes/retro-mode.md):
1. **Mandatory Privacy & Secret Scrubbing Gate** — strips user/org/repo names, local paths, tokens, and proprietary logic before displaying the exact sanitized diff.
2. **Conflict-Free Submission** — routes community learned rules to **GitHub Issues** ([Learned Edge Case form](https://github.com/Toroko0/car-audit/issues/new?template=learned-edge-case.yml)) or standalone per-PR drop-in files under **`skill/evolution/candidates/<slug>.md`** so concurrent PRs never collide on shared leaf files.
3. **Automated Quality Guardrails** — `car-audit lint` automatically rejects domain leakage (e.g. mobile-only rules leaked into web `frontend/` or `backend/`), near-duplicate rules, secrets, and non-allowlisted URLs.

---

## Evals & CI Quality Gate

- **Cross-Pillar Eval Suite:** [`evals/README.md`](evals/README.md), [`evals/validate-fixtures.mjs`](evals/validate-fixtures.mjs), and [`evals/test-routing.mjs`](evals/test-routing.mjs) validate 11 fixtures (including clean negative controls, prompt-injection resilience, fallback routing, multi-domain launches, v1/v2 compact routing parsing, and Risk Overlay auto-attachment).
- **Automated CI & Pages:** [`.github/workflows/ci-lint.yml`](.github/workflows/ci-lint.yml) runs `npm test`, `lint`, `index --check`, `validate-fixtures.mjs`, `test-routing.mjs`, Explorer `<script>` `vm.Script` syntax verification, and `status` across Node 18, 20, and 22. [`.github/workflows/pages.yml`](.github/workflows/pages.yml) auto-deploys `docs/` to GitHub Pages on pushes to `main`.

---

## v3.1.0 Roadmap

- [x] **v3.0.0** — 7-Pillar Universal Atlas (`280` leaves on `main`, `30` subdomains, `43` routers), YAML `file_types`, `tree.json` + `routing-map.json` + `llms.txt`, 11-fixture eval suite, and Atlas Explorer UI.
- [x] **v3.1.0** — Zero-copy stdio MCP server (`car-audit mcp`), `npx` auto-detect `init` with lean `technology` default (`routing-tech.json` ~17.3KB, `<20KB` budget), 4 composable Risk Overlays (`skill/overlays/`), `car-audit diff` & SARIF v2.1.0 (`car-audit sarif`), interactive **"Route My Artifact"** Live Playground + auto-deployed GitHub Pages, conflict-free `evolution/candidates/<slug>.md` workflow, and automated domain-leakage & near-duplicate lint checks.
- [ ] **v3.2** — Live LLM-graded behavioral eval runner over `evals/fixtures/*.md` and community-contributed domain packs.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) to submit a learned rule candidate or propose a new leaf playbook.