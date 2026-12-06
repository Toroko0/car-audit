# Car-Audit Evaluation Suite

This directory holds reproducible test fixtures and automated contract validation for `car-audit` v3.0 across the **7-Pillar Universal Life & Systems Atlas**.

## Fixtures (`evals/fixtures/`)

| Fixture | Expected Pillar | Expected Leaf Playbook | Blocker? | Focus Areas |
| :--- | :--- | :--- | :--- | :--- |
| `01-flawed-study-plan.md` | `knowledge-and-communication` | `knowledge-and-communication/learning-and-habits/exam-and-certification-prep.md` | `true` | Hour budget math, spacing/active recall, mock alignment, slip buffer |
| `02-clean-sop.md` | `operations-and-logistics` | `operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md` | `false` | Control fixture verifying zero false-positive blockers on a well-formed SOP |
| `03-flawed-payment-api.md` | `technology` | `technology/software/backend/apis-and-contracts.md` | `true` | Missing idempotency keys, unsigned webhooks, unbounded OFFSET, breaking contract change |
| `04-flawed-agent-skill.md` | `technology` | `technology/ai-and-prompts/agent-skills-and-routers.md` | `true` | Context bloat, ambiguous trigger routing, indirect prompt injection, unconfirmed destructive actions |
| `05-flawed-saas-pricing.md` | `business-and-finance` | `business-and-finance/strategy-and-product/pricing-and-packaging.md` | `true` | Negative-margin unlimited tier, free-tier cannibalization, un-grandfathered migration |
| `06-flawed-marathon-plan.md` | `health-and-lifestyle` | `health-and-lifestyle/fitness-and-nutrition/endurance-and-race-training.md` | `true` | >100% weekly volume spikes, zero deload/taper, fasted fueling gaps, stacked missed runs |
| `07-flawed-home-renovation.md` | `physical-world` | `physical-world/home-and-maintenance/home-renovation-and-contractor-plans.md` | `true` | Unverified load-bearing demo, inverted trade sequence, 80% upfront deposit, 100A panel overload |

## Fixture Metadata Schema

Every fixture begins with YAML frontmatter validated against `skill/tree.json`:

```yaml
---
expected_pillar: technology
expected_leaf: technology/software/backend/apis-and-contracts.md
expected_blocker: true
expected_categories: [idempotency, security-and-webhooks, pagination-and-contracts]
---
```

## Running Automated Validation

Zero-dependency check (Node 18+):

```bash
node evals/validate-fixtures.mjs
```

The validator checks that every fixture has valid YAML metadata, `expected_pillar` exists in `skill/tree.json`, `expected_leaf` resolves to an active leaf playbook in `skill/tree.json` and on disk, and the fixture body meets completeness checks. It runs automatically in `.github/workflows/ci-lint.yml`.

## Running Qualitative Agent Audits

To evaluate `car-audit` end-to-end with an AI coding agent:

1. Point the agent at `skill/SKILL.md` and ask it to audit one of `evals/fixtures/*.md`.
2. Verify it routes via the Macro-Pillar `_index.md` (or `skill/tree.json`) to the `expected_leaf`.
3. Confirm it triggers `expected_blocker` (`BLOCK` / `REVISE` for flawed fixtures, `PASS` / no false-positive blockers for `02-clean-sop.md`) and catches items covering `expected_categories`.