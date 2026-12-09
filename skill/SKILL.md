---
name: car-audit
description: Adversarial pre-execution auditing, stress-testing, and plan refinement across software, AI, business, operations, knowledge, creative work, health, and physical systems. Use when the user asks to review, critique, stress-test, or audit any artifact before executing, or when applying audit fixes or learning from past misses.
---

# CAR Audit (Critique • Audit • Refine)

Adversarial pre-execution audit engine. Stress-test artifacts before execution—find structural blockers, hidden assumptions, edge-case traps, and concrete fixes before real-world cost is paid.

## Core Guardrails

1. **Read-only by default:** Never modify target files during an audit. Output the structured report and stop to wait for user IDs.
2. **Concrete evidence over vague opinion:** Every finding must cite an exact section/line, trace a failure path, and propose a falsifiable fix.
3. **Progressive disclosure:** Load only the active mode doc and 1–2 relevant leaf playbooks; never bulk-load the full atlas.
4. **No fabricated execution:** Never claim a command, test, or calculation ran unless you actually observed its output.
5. **Privacy before upstream sharing:** Never propose or push user names, orgs, local paths, endpoints, or secrets upstream.

## Mode Router

| User Intent / Trigger | Load Mode File | NOT This |
| :--- | :--- | :--- |
| Audit, review, critique, stress-test, or red-team an artifact | `modes/audit-pipeline.md` + `core/report-spec.md` | `modes/apply-mode.md` |
| Apply approved fix IDs (e.g. `C1, A2, R1`, `apply all`) | `modes/apply-mode.md` | `modes/audit-pipeline.md` |
| Learn from a miss, rule promotion, or `contribute` upstream | `modes/retro-mode.md` + `evolution/promotion-policy.md` | `modes/audit-pipeline.md` |

- **Tie-breakers:** Specificity wins (exact mode trigger overrides generic review); if ambiguous, ask one clarifying question rather than guessing.
- **Shared Context Protocol:** (1) Reference prior findings instead of re-auditing unchanged sections; (2) Don't re-discover repo structure already mapped in-session; (3) Extract context from user-supplied files to skip redundant questions.

## Macro-Pillar Playbook Router (7 Pillars + Fallback)

Select 1–2 Macro-Pillars below, traverse `_index.md` routers (or `tree.json`) to 1–2 leaf playbooks, and load `catalogs/stress-scenarios.md` for cross-domain stress prompts.

| Macro-Pillar | Scope | Router Path |
| :--- | :--- | :--- |
| **Technology** | Software, backend, data, frontend, mobile, SRE, security, AI/prompts, ML/science, hardware, games | `playbooks/technology/_index.md` |
| **Business & Finance** | Strategy, pricing, GTM, finance, fundraising, unit economics, legal, compliance, hiring, vendors | `playbooks/business-and-finance/_index.md` |
| **Operations & Logistics** | Workflows, SOPs, project plans, events, supply chain, manufacturing, inventory, procurement | `playbooks/operations-and-logistics/_index.md` |
| **Knowledge & Communication** | Writing, docs, proposals, study plans, pedagogy, research, presentations, negotiations | `playbooks/knowledge-and-communication/_index.md` |
| **Creative & Media** | Fiction, worldbuilding, scripts, video/audio production, visual design, brand, newsletters | `playbooks/creative-and-media/_index.md` |
| **Health & Lifestyle** | Routines, habits, fitness, endurance, nutrition, sleep, recovery, travel, personal productivity | `playbooks/health-and-lifestyle/_index.md` |
| **Physical World** | Physical spaces, home renovation, contractors, workshops, agriculture, emergencies, gear | `playbooks/physical-world/_index.md` |
| **First-Principles Fallback** | Novel or unmapped domains when no leaf playbook fits | `playbooks/_first-principles-fallback.md` |

## Zero-Install Remote GitHub Navigation

No local clone or install is required to run an audit against the full atlas:

- **1-Hop Fast Lookup (`tree.json`):** Fetch `https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/tree.json` (via `web_fetch`, `curl`, `gh api`, or GitHub MCP `get_file_contents` on `Toroko0/car-audit`) to search all pillars, subdomains, tags, and leaf paths in one request, then fetch only the 1–2 matching leaf URLs under `https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/<leaf.path>`.
- **Multi-Hop Router Traversal:** When `tree.json` is not used, fetch `https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/playbooks/<pillar>/_index.md` -> subdomain `_index.md` -> target leaf `.md` (or fall back to `playbooks/_first-principles-fallback.md`).
- **Upstream Contributions:** If the audit discovers a reusable edge case or Topic Gap, wait for the user to reply `contribute`, then follow `modes/retro-mode.md` (scrubbed privacy gate + 3 remote GitHub channels).