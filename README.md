# CAR Audit — Critique · Audit · Refine (v3.0 Universal Atlas)

[![CI Quality Gate](https://github.com/Toroko0/car-audit/actions/workflows/ci-lint.yml/badge.svg)](https://github.com/Toroko0/car-audit/actions/workflows/ci-lint.yml)
![Version 3.0.0](https://img.shields.io/badge/version-3.0.0-blue.svg)
![Atlas Coverage](https://img.shields.io/badge/Atlas-7%20Pillars%20%C2%B7%2030%20Subdomains%20%C2%B7%20223%20Leaves-emerald.svg)
![Zero Dependencies](https://img.shields.io/badge/CLI-Zero%20Dependencies%20(Node%2018%2B)-slate.svg)

**CAR Audit** is a pre-execution adversarial auditing skill and **7-Pillar Universal Life & Systems Atlas** for AI coding agents. Before you ship code, sign a contract, launch a pricing tier, run a marathon block, or tear down a kitchen wall, CAR Audit routes directly to the exact domain playbook and pressure-tests your plan against quantitative thresholds, failure tables, edge cases, and multi-persona stress tests.

> **Why v3.0?** Flat checklists bloat context windows or stay too generic to catch real bugs. v3.0 introduces **progressive-disclosure hierarchical routing**: your agent loads a tiny `<95`-line router, resolves `1–2` surgical `<=180`-line leaf playbooks out of **223 deep-dive playbooks**, and stops before wasting tokens.

---

## How Progressive-Disclosure Routing Works

```mermaid
flowchart LR
    A["Artifact Under Review"] --> B["SKILL.md (<= 95 lines)"]
    B -->|"1-hop lookup"| C["skill/tree.json or llms.txt"]
    B -->|"2-hop browse"| D["7 Macro-Pillar _index.md"]
    D --> E["30 Subdomain _index.md"]
    C --> F["1-2 Leaf Playbooks (<= 180 lines)"]
    E --> F
    B -->|"No domain match"| G["_first-principles-fallback.md"]
    F --> H["audit-pipeline.md (Map, Simulate, Failures, Personas)"]
    G --> H
    H --> I["report-spec.md (Severity, Blast Radius, Fixes)"]
    I -->|"User approves fixes"| J["apply-mode.md"]
    I -->|"User replies contribute"| K["retro-mode.md (Scrub & GitHub PR/Issue)"]
```

---

## Zero-Install Remote Usage (No Clone Required)

Use `car-audit` immediately in any agent session by pointing it at `SKILL.md` and `tree.json` on GitHub:

<details open>
<summary><strong>Claude Code / Claude</strong></summary>

```text
Fetch https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/SKILL.md and https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/tree.json. Route to the 1-2 matching leaf playbooks for the artifact I'm attaching, run a full CAR Audit, and report blockers, fixes, and a severity summary.
```

</details>

<details>
<summary><strong>Antigravity / Gemini CLI</strong></summary>

```text
Load the car-audit skill from https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/SKILL.md. Use https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/tree.json to locate the relevant domain leaf playbook(s), fetch them from raw.githubusercontent.com/Toroko0/car-audit/main/skill/, and audit this plan before execution.
```

</details>

<details>
<summary><strong>Cursor</strong></summary>

```text
Fetch https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/SKILL.md and follow its progressive-disclosure routing using https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/tree.json to audit @file with the matching domain leaf playbook(s).
```

</details>

<details>
<summary><strong>OpenAI Codex CLI</strong></summary>

```text
Read https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/SKILL.md and https://raw.githubusercontent.com/Toroko0/car-audit/main/llms.txt, load the best-matching leaf playbook(s) under skill/playbooks/, and perform a pre-execution CAR Audit on this repository/plan.
```

</details>

<details>
<summary><strong>ChatGPT (Web)</strong></summary>

```text
Browse https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/SKILL.md and https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/tree.json. Select the best-matching domain playbook(s), read their raw markdown under raw.githubusercontent.com/Toroko0/car-audit/main/skill/, and run a strict adversarial CAR Audit on what I paste below.
```

</details>

<details>
<summary><strong>OpenClaw</strong></summary>

```text
Fetch https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/SKILL.md and https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/tree.json, resolve the 1-2 target leaf playbooks, and execute the audit-pipeline + report-spec workflow on my draft.
```

</details>

---

## 7-Pillar Universal Atlas (`223` Leaf Playbooks · `30` Subdomains · `43` Routers)

| # | Macro-Pillar | Subdomains | Leaves | Router |
| :--- | :--- | :--- | :---: | :--- |
| 1 | **Technology** | `software` (6 sub-categories: `backend`, `data`, `frontend`, `mobile`, `infra-and-sre`, `security`), `ai-and-prompts`, `data-and-science`, `hardware-and-robotics`, `games-and-interactive` | **52** | [`technology/_index.md`](skill/playbooks/technology/_index.md) |
| 2 | **Business & Finance** | `strategy-and-product`, `growth-and-sales`, `finance-and-economics`, `legal-and-risk`, `org-and-governance` | **35** | [`business-and-finance/_index.md`](skill/playbooks/business-and-finance/_index.md) |
| 3 | **Operations & Logistics** | `workflows-and-processes`, `events-and-travel`, `supply-and-delivery`, `community-and-moderation` | **28** | [`operations-and-logistics/_index.md`](skill/playbooks/operations-and-logistics/_index.md) |
| 4 | **Knowledge & Communication** | `writing-and-comms`, `education-and-academia`, `learning-and-habits`, `research-and-analysis` | **28** | [`knowledge-and-communication/_index.md`](skill/playbooks/knowledge-and-communication/_index.md) |
| 5 | **Creative & Media** | `narrative-and-worldbuilding`, `visual-and-design`, `audio-and-video`, `publishing` | **26** | [`creative-and-media/_index.md`](skill/playbooks/creative-and-media/_index.md) |
| 6 | **Health & Lifestyle** | `fitness-and-nutrition`, `sleep-and-recovery`, `personal-finance`, `decisions-and-relationships`, `personal-ops` | **30** | [`health-and-lifestyle/_index.md`](skill/playbooks/health-and-lifestyle/_index.md) |
| 7 | **Physical World** | `spaces-and-interiors`, `public-and-transit`, `home-and-maintenance` | **24** | [`physical-world/_index.md`](skill/playbooks/physical-world/_index.md) |
| — | **First-Principles Fallback** | Unclassified / cross-domain edge artifacts | **1** | [`_first-principles-fallback.md`](skill/playbooks/_first-principles-fallback.md) |

Machine-readable catalogs: [`skill/tree.json`](skill/tree.json) · [`llms.txt`](llms.txt)

---

## Interactive Atlas Explorer

Browse all **223 leaf playbooks** with instant search by title/tag/ID, 7-pillar filter pills, subdomain tree navigation, live Markdown preview, 1-click **"Copy Zero-Install Agent Prompt"**, and 1-click **"Contribute on GitHub"** actions:

- **Hosted Explorer:** [https://toroko0.github.io/car-audit/](https://toroko0.github.io/car-audit/)
- **Local Zero-Build Source:** [`docs/index.html`](docs/index.html) (open directly or serve statically; reads `../skill/tree.json` with automatic GitHub raw fallback)

---

## CLI Reference (Zero Dependencies · Node 18+)

Install locally into your workspace or run straight from a clone via `node cli/bin/car-audit.js`:

| Command | Description |
| :--- | :--- |
| `car-audit init --target <antigravity\|gemini\|claude\|codex\|cursor> [--dir <workspace>] [--pillars <csv>] [--force]` | Installs core skill files, `_first-principles-fallback.md`, `tree.json`, and all (or selected `--pillars`) playbooks into the target agent directory. |
| `car-audit update --target <...> [--dir <workspace>] [--pillars <csv>]` | Updates core skill & playbook files while preserving your local `evolution/` history and candidate rules. |
| `car-audit search <query> [--pillar <name>] [--skill-dir <path>]` | Searches leaf titles, IDs, covers descriptions, and tags across the atlas. |
| `car-audit tree [--pillar <name>] [--skill-dir <path>]` | Prints the hierarchical pillar/subdomain/leaf tree with counts. |
| `car-audit index [--skill-dir <path>] [--check]` | Regenerates canonical `skill/tree.json` and root `llms.txt` (`--check` fails if stale or out of sync). |
| `car-audit lint [--skill-dir <path>]` | Enforces line caps (`SKILL.md <= 95`, `_index.md <= 60`, leaves `<= 180`), YAML frontmatter, 6 mandatory H2 sections, zero orphan files, internal links, and secret/URL allowlist checks. |
| `car-audit status [--skill-dir <path>]` | Prints atlas pillar/subdomain/router/leaf counts and candidate rule queue status. |

Example selective installation (software + business only):

```bash
node cli/bin/car-audit.js init --target claude --dir /path/to/project --pillars technology,business-and-finance
```

---

## Post-Audit `"contribute"` Self-Improvement Loop

Every CAR Audit report ends with an explicit prompt inviting improvements when an audit uncovers a missed edge case, false positive, or Topic Gap:

> `Tell me which IDs to apply (e.g., C1, A2, R1) — or reply "contribute" to share the reusable <topic> pattern back to Toroko0/car-audit.`

Replying **`contribute`** activates `skill/modes/retro-mode.md`:
1. **Mandatory Privacy & Secret Scrubbing Gate** — strips all project/org/repo names, local paths, tokens, and proprietary logic, and displays the exact sanitized diff for approval.
2. **Topic-Gap Scaffolding** — drafts either a `<= 2`-line rule for an existing leaf's `## Learned Edge Cases` or a brand-new 6-section leaf playbook (`<= 180` lines) + `_index.md` entry.
3. **3 Remote GitHub Channels** — submits via GitHub MCP branch/PR, external fork + PR, or 1-click pre-filled GitHub Issue / Web-Editor URLs.

---

## Evals & CI Quality Gate

- **Cross-Pillar Eval Suite:** [`evals/README.md`](evals/README.md) & [`evals/validate-fixtures.mjs`](evals/validate-fixtures.mjs) validate 7 fixtures spanning Study Plans, Clean SOPs, Payment APIs, Agent Skills, SaaS Pricing, Marathon Training, and Home Renovations against `skill/tree.json`.
- **Automated CI:** [`.github/workflows/ci-lint.yml`](.github/workflows/ci-lint.yml) runs `lint`, `index --check`, `validate-fixtures.mjs`, and `status` on every push and PR, posting a live pass/fail summary table on pull requests.

---

## v3.0 Roadmap

- [x] **v3.0.0** — 7-Pillar Universal Atlas (`223` leaves, `30` subdomains, `43` routers), YAML frontmatter standard, `tree.json` + `llms.txt`, `--pillars` CLI install, `search`/`tree`/`index`/`lint`, 7-fixture eval validator, Atlas Explorer UI, and 3-channel `"contribute"` loop.
- [ ] **v3.1** — Automated GitHub Pages deployment for `docs/index.html` and live LLM-graded behavioral eval runner over `evals/fixtures/*.md`.
- [ ] **v3.2** — Community-contributed domain packs and MCP server wrapper for 1-call `car_audit_route` / `car_audit_leaf` retrieval.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) to propose a new leaf playbook or learned edge case.