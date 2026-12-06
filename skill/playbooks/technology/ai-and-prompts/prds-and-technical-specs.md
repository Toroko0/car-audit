---
id: technology/ai-and-prompts/prds-and-technical-specs
pillar: technology
subdomain: ai-and-prompts
tags: [prd, specs, requirements, traceability, acceptance-criteria]
---
# Domain Playbook: PRDs and Technical Specs

*Covers: Requirement traceability, conflict precedence, units/defaults precision, non-functional budgets, and objective pass/fail verification.*

## Map
- **Goal-to-Requirement-to-Test Trace**: Link every product goal -> functional requirement ID -> explicit acceptance test; flag orphan goals or gold-plated requirements.
- **Conflict & Precedence Rules**: Verify spec states explicit hierarchy when rules, defaults, or legacy behaviors collide.
- **Data, Units & Boundary Precision**: Audit every threshold for units (ms vs s, KiB vs KB, UTC vs local), rounding mode, inclusive/exclusive bounds, and null defaults.
- **Non-Functional & Failure Budgets**: Check latency SLAs, concurrency targets, offline/degraded behavior, backwards compatibility, and rollback plan.
- **Buried Constraints & Examples**: Scan appendices, footnotes, and UI mocks for hidden requirements or examples that contradict prose rules.

## Simulate
- **3-Implementer Walkthrough**:
  - *Literal*: Follows wording blindly—catches ambiguous pronouns ("it", "the user"), undefined error codes, and missing defaults.
  - *Lazy*: Picks the cheapest interpretation—catches missing SLAs, skipped edge states, and unverified "should be fast" claims.
  - *Creative*: Exploits loopholes—catches missing rate limits, abuse vectors, and out-of-order state transitions.
- **Traceability Coverage Matrix**: Compute `% goals with >= 1 testable AC` and `% ACs with objective numeric/boolean pass-fail`; require 100% before engineering handoff.
- **Boundary Math & Unit Audit**: Plug min, max, 0, negative, and boundary-1 values into every business rule (e.g., `age >= 18`, `discount rounding`, `midnight UTC cutoff`).
- **Example-vs-Rule Parity Check**: Verify every JSON payload, calculation, and UX wireframe in the spec strictly obeys every stated prose rule.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Subjective acceptance criteria | "Fast response", "intuitive UI", "clean error handling" | Impossible to write automated tests; QA and engineering argue at ship |
| Contradictory mock vs prose | Wireframe shows 5 fields while text requires 7 mandatory fields | Frontend and backend build incompatible contracts |
| Undefined defaults & nulls | Spec omits behavior when optional field is absent or empty | Silent null-pointer crashes or inconsistent client/server assumptions |
| Buried breaking constraint | Critical compliance/scale rule hidden in footnote or Slack link | Discovered during final security review, forcing full re-architecture |
| Missing state transition matrix | Only happy-path `Created -> Paid` documented | Undefined behavior on `Cancel -> Refund -> Chargeback` races |
| Implicit units/timezones | "Expires in 30 days" or "limit 100MB" without timezone or base-2/10 | Off-by-one billing bugs and upload rejection mismatches |

## Edge Cases
- **Scope creep without cut line**: P0/P1/P2 priorities missing; everything marked P0 guarantees timeline slip with no safe de-scope path.
- **Legacy migration coexistence**: Spec defines greenfield v2 schema without specifying dual-write, backfill, or old-client fallback during rollout.
- **Concurrent actor collision**: Two users/jobs edit the same record simultaneously; spec omits last-write-wins vs optimistic locking rule.
- **Locale, DST & leap-year boundaries**: Monthly recurring billing on Jan 31 or SLA timer spanning DST transition lacks deterministic calendar rule.

## Personas
- **Literal Backend Engineer**: Implements exact status codes and bounds written; returns 500 or wrong state on any unstated input.
- **Lazy Contractor**: Implements happy path only if negative/error scenarios lack explicit test cases.
- **Creative Exploiter**: Finds unthrottled endpoints, negative-quantity discounts, or race windows in multi-step flows.
- **On-Call SRE (6 Months Later)**: Reads only the spec's failure/rollback section during an outage; fails if degraded modes are undocumented.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
