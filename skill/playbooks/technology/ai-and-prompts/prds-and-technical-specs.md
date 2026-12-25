---
id: technology/ai-and-prompts/prds-and-technical-specs
pillar: technology
subdomain: ai-and-prompts
tags: [prd, specs, requirements, traceability, acceptance-criteria]
file_types: ["*prd*", "*spec*", "*rfc*"]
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

## Line-Level & Implementation Checks
- **Explicit units & bounds on every threshold**: Scan every numeric requirement for explicit units (`ms` vs `s`, `KiB` vs `KB`, `UTC` vs local), inclusive/exclusive operators (`>=` vs `>`), and rounding rules.
- **Nullable & default value completeness**: Check every field table or JSON payload example specifies behavior when optional fields are omitted, `null`, or empty string `""`.
- **Example-vs-prose parity**: Compare every inline JSON/SQL/UI example line-by-line against the prose rules (field names, types, requiredness, status codes) to catch drift.
- **Weasel-word scan**: Flag vague adjectives (`fast`, `scalable`, `user-friendly`, `gracefully`, `etc.`) lacking a measurable numeric SLA or concrete fallback state.

## Verification Commands
- `npx markdownlint-cli2 "**/*.md"` — checks spec markdown formatting, heading hierarchy, and broken table syntax.
- `rg -n -i "\\b(fast|scalable|gracefully|user-friendly|appropriate|reasonable|etc\\.)\\b" docs/ 2>/dev/null || true` — flags subjective/untestable spec phrasing for refinement.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **AI Technical Spec Non-Deterministic State Handling Gap**: Authoring technical specs for LLM integrations without defining fallback behavior for API timeouts and content filter refusals leads to unhandled runtime errors. Specify concrete fallback states for all LLM failure modes.
- **AI Feature PRDs Omitting Latency and Token Budgets**: Approving AI feature specs without explicit p95 latency targets and per-request token cost ceilings leads to unshippable multi-step agent chains. Specify hard p95 latency and unit-cost budgets alongside accuracy metrics in every AI PRD.
- **Spec Inconsistent RFC 2119 Requirement Keywords**: Mixing casual lowercase modal verbs with uppercase RFC 2119 keywords (`MUST`, `SHOULD`, `MAY`) without a conformance clause leaves mandatory versus optional behavior ambiguous; declare RFC 2119 usage explicitly and reserve uppercase keywords strictly for normative requirements.
- **Spec Missing Deprecation and Sunset Window**: Specifying breaking schema or API field removals without a deprecation window, `Sunset` header, or dual-read/dual-write period breaks existing consumers on rollout; define an explicit backward-compatibility horizon and sunset date before implementation.
- **Spec Omits Idempotency and Retry Semantics**: Defining mutating endpoints in a technical spec without specifying `Idempotency-Key` headers, replay status codes, or `Retry-After` behavior causes divergent client and server retry implementations; document idempotency key scope, TTL, and conflict responses for every write endpoint.
- **Technical PRD Missing Explicit Non-Goals and Rollback Criteria**: Drafting technical specifications that list desired capabilities without explicit non-goals, failure states, and rollback triggers invites silent scope creep and ambiguous launch sign-off. Include a dedicated out-of-scope section, degraded-mode behavior, and measurable go-or-no-go launch gates in every spec.
- Designing new database schemas or API contracts solely around the ideal end state leaves running services broken during rolling deploys while old and new versions coexist. Document an expand-and-contract migration sequence keeping both schemas compatible across every deploy step.
- Writing AI feature specs listing only aspirational capabilities without explicit non-goals lets engineers and reviewers pile edge-case automation onto v1 until launch stalls. Dedicate an explicit non-goals section detailing deferred scenarios and fallback UX when confidence drops.
- Shipping open-ended agentic endpoints without per-session token ceilings exposes unit margins to automated abuse or runaway retry loops. Define hard token budgets and rate-limit fallbacks in the PRD.
- Shipping generative features without an explicit p95 timeout and deterministic fallback leaves core workflows blocked during provider latency spikes. Specify streaming, retry caps, and graceful degraded UI states in the PRD.
- Include at least three adversarial edge-case inputs and expected refusal or fallback outputs inside every AI feature specification. Happy-path prompt demos hide silent hallucinations on ambiguous or out-of-scope user queries.
- Writing AI feature specifications that define only successful model outputs leaves engineers with no product contract for safety refusals, rate limits, or timeout fallbacks. Specify degraded UI states, retry budgets, and non-AI fallback paths for every model-backed interaction.
- Include an explicit non-goals section listing adjacent features intentionally deferred from the current milestone in every PRD and technical specification. Unstated boundaries allow stakeholders to assume excluded integrations are implicitly committed.
- Writing AI feature PRDs solely around desired capabilities without listing explicit non-goals invites silent scope expansion into fragile unvalidated edge cases; include a short non-goals section defining what v1 intentionally excludes.
- Injecting per-request timestamps or session IDs at the start of system prompts defeats prefix prompt caching and multiplies input token costs. Keep static instructions first and append dynamic context at the end.

- Mixing lowercase and uppercase normative words like must or should makes requirements ambiguous for implementers and automated evaluators. Cite RFC 8174 boilerplate so only all-capitals keywords carry normative weight.
- Evaluating product specs by page count encourages sprawling prose that buries security limits and failure states under filler commentary. Keep the core contract scannable on one page with mandatory requirement keywords and move background exploration into a linked appendix.
- Specifying a single global inference endpoint without regional residency constraints silently routes regulated prompts across restricted jurisdictions. Define mandatory region pinning, zero-retention flags, and cross-border fallback prohibitions directly in the specification before implementation.
- Combining a hard low-latency response requirement with mandatory multi-step reasoning prompts in the same specification creates an unsatisfiable target that forces silent truncation or timeout fallbacks. Pair reasoning depth requirements with realistic p95 latency budgets and streaming progress semantics.
- When pricing specs omit decimal precision and tie-breaking rounding mode, binary floating-point drift causes totals to diverge by one cent across services. Require fixed-point decimal representation and explicit half-even rounding rules.
- When async workflow specs omit processing lease timeouts and crash recovery, failed workers leave records stranded in an in-progress state permanently. Define a mandatory lease TTL, atomic compare-and-set transition, and automatic rollback to retryable or dead-letter state.
- Leaving log, prompt, and payload retention periods unspecified in a technical PRD causes implementations to retain sensitive user records indefinitely by default. Define explicit time-to-live bounds, deletion jobs, and archival exemptions inside every data-handling requirement.
- Specs that describe normal document sizes without defining what happens at maximum context capacity cause silent tail truncation or abrupt request failures on large inputs. Specify exact token ceiling, overflow strategy such as chunking or rejection, and user-facing error semantics.
- Specifications that describe only forward rollout leave engineers improvising when a partial release fails midway. Include explicit rollback triggers and backward-compatible recovery steps in every spec before approval.
- Leaving the non-goals section blank in a product or AI prompt specification lets reviewers silently assume edge features are in scope, ballooning delivery timelines mid-sprint. List explicit out-of-scope behaviors and failure boundaries in every spec before engineering sign-off.
- Defining usage billing or quota math without integer minor units causes binary floating-point rounding drift at high call volumes. Specify integer minor units or exact decimal precision, rounding mode, and boundary test cases in every technical spec.
