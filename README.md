# C.A.R. Audit (`car-audit`)

**A simulation-first, folder-as-agents stress-test & architecture audit engine for AI coding agents and LLMs.**

Instead of spawning noisy multi-agent sub-personas (which lose context on handoffs and burn tokens), `car-audit` keeps **one continuous agent** navigating a scoped 23-file directory tree—batch-loading only the exact mode, report rubric, stress catalog, and 1–2 domain playbooks needed for the current turn.

Every audit produces a prioritized **C.A.R. (Change · Add · Remove)** roadmap with stable IDs (`C1`, `A1`, `R1`), an ROI-ranked Top-5 Execution Summary Table, proposal-first surgical application, and a **two-tier self-improving retrospective loop** with hard anti-bloat line caps.

---

## Why Folder-as-Agents?

| Problem with Multi-Agent / Monolith Prompts | How `car-audit` Solves It |
|---|---|
| Sub-agents drop context across handoffs | Single continuous agent shifts lenses by loading scoped files |
| Giant prompt files pollute every turn | `SKILL.md` (59 lines) routes Turn 2+ to `apply-mode.md` only |
| Domain cross-contamination | 12 isolated `playbooks/*.md` (1 primary + max 1 secondary) |
| "Self-improving" prompts rot into bloat | 2-tier graduation (`Hits: 1` staging → `Hits >= 2` or fast-track) + hard line caps enforced in CI |
| Vague, opinionated LLM critiques | Simulation-first walkthroughs, exact Target handles, Chesterton's fence, and cost accounting |

---

## Quick Start

### Option 1: Install via CLI (Zero Dependencies, Node 18+)

```bash
# Clone and install into your workspace or agent harness
git clone https://github.com/Toroko0/car-audit.git
cd car-audit

# Install into Gemini / Antigravity, Claude Code, Cursor, Codex, or a custom directory
node cli/bin/car-audit.js init --target antigravity   # .agent/skills/car-audit
node cli/bin/car-audit.js init --target gemini        # .gemini/skills/car-audit
node cli/bin/car-audit.js init --target claude        # .claude/skills/car-audit
node cli/bin/car-audit.js init --target cursor        # .cursor/rules/car-audit.mdc + .car-audit/skill
node cli/bin/car-audit.js init --target codex         # .codex/skills/car-audit
```

### Option 2: Non-Destructive Update (Preserves Your Local `evolution/`)

```bash
node cli/bin/car-audit.js update --target antigravity
```

### Option 3: Validate Line Budgets & Internal Links

```bash
node cli/bin/car-audit.js lint
node cli/bin/car-audit.js status
```

---

## Usage Inside Your Agent

- **Run an audit:** `"CAR audit this architecture spec"` · `"Stress-test my study plan"` · `"Audit just Section 3"`
- **Apply selected fixes (Turn 2+):** `"Apply C1, A2, R1"` · `"Do the top 5"` · `"All Highs"`
- **Challenge or inspect a finding:** `"Why is A1 Must-Have?"` · `"I disagree with R1 because..."`
- **Teach the skill from misses or pushback:** `"Retro this audit—you missed the concurrency bug"` → review `S-A1` / `S-C1` patch → `"Apply S-A1"`

---

## Repository Structure

```text
car-audit/
├── skill/                       # Pure 23-file folder-as-agents core (v2.1)
│   ├── SKILL.md                 # Ultra-lean router + 12-playbook table (≤ 95 lines)
│   ├── modes/                   # audit-pipeline.md, apply-mode.md, retro-mode.md
│   ├── core/                    # report-spec.md (exact skeleton, rubrics, self-check)
│   ├── catalogs/                # stress-scenarios.md (11 dimensions), analytical-lenses.md
│   ├── playbooks/               # 12 isolated domain experts (each ≤ 110 lines)
│   ├── evolution/               # promotion-policy.md, candidate-rules.md, changelog.md
│   └── examples/                # worked-audit.md (calibration reference)
├── cli/                         # Zero-dependency Node.js installer, updater & budget linter
├── evals/                       # Golden flawed & clean fixtures for LLM regression testing
└── .github/                     # CI line-budget linter workflow & PR templates
```

---

## Roadmap

- **v2.1 (Current):** 23-file folder-as-agents core, 1-hop batch loading, zero-dependency CLI (`init`, `update`, `lint`, `status`), CI budget enforcement.
- **v2.2:** Publish CLI to npm (`npx car-audit@latest init`) + community playbook pack installer (`car-audit add playbook <name>`).
- **v2.5:** Automated multi-model LLM eval runner (`evals/run-evals.py`) scoring true-positive catch rate vs. false-positive noise.
- **v3.0:** Optional MCP server (`car-audit-mcp`) for deterministic ROI sorting, Pre-Send Self-Check validation, and `.car-audit/` per-repo Round N history.

---

## Contributing

Contributions are welcome—especially new domain playbooks and generalized `Learned Edge Cases` graduated from real audits. See [CONTRIBUTING.md](CONTRIBUTING.md) and run `node cli/bin/car-audit.js lint` before opening a PR.

## License

[MIT](LICENSE)
