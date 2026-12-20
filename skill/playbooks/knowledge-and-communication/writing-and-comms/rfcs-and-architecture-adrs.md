---
id: knowledge-and-communication/writing-and-comms/rfcs-and-architecture-adrs
pillar: knowledge-and-communication
subdomain: writing-and-comms
tags: [rfc, adr, architecture, tradeoffs, technical-writing]
file_types: ["*.mdx", "*.mmd"]
---
# Domain Playbook: RFCs and Architecture ADRs
*Covers: Engineering RFCs, Architecture Decision Records (ADRs), design docs, migration proposals, and cross-team technical sign-off.*

## Map
- **Problem & Non-Goals Boundary**: Separate the measurable problem, constraints, and explicit non-goals from the proposed solution.
- **Decision Drivers & Quantified Constraints**: List latency, throughput, cost, team skill, compliance, and timeline bounds with concrete numbers.
- **Options Matrix (>= 2 Real Alternatives)**: Compare the proposed design against the "do-nothing / keep current" baseline and at least one credible alternative.
- **Failure Modes, Rollout & Reversibility**: Map blast radius, data migration/backfill path, feature-flag/canary stages, and one-way vs. two-way door rollback cost.
- **Ownership & Open Questions**: Identify decider, consultees, unresolved blockers, and sign-off deadline.

## Simulate
1. **2-Minute Skim Test**: Read title, status (`Draft/Proposed/Accepted`), 3-sentence summary, and headings. Verify a staff reviewer knows *what is being decided*, *why now*, and *what alternatives were rejected* in `<= 120s`.
2. **Traceability Check**: Verify every stated requirement maps to at least one design choice and one verification metric; flag unmotivated complexity ("we chose Kafka" with no throughput/durability driver).
3. **Hostile "Compared to What?" Audit**: For every claimed win ("simpler", "faster", "cheaper"), verify a numeric baseline comparison (e.g., p99 `180ms -> 45ms`, `$4.2k/mo -> $1.1k/mo`, `2 eng-weeks` vs `6 eng-weeks`).
4. **Migration & Rollback Cost Simulation**: Calculate dual-write/backfill duration (`total_rows / backfill_rate`), cutover downtime window, and exact rollback steps if error rate exceeds `> 1%` post-cutover.
5. **Reversibility Classification**: Tag the decision as `Type-1` (irreversible: schema drop, public API contract, vendor lock-in) or `Type-2` (reversible behind interface). Require explicit risk sign-off for all `Type-1` items.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Solution-First RFC | Opens with implementation diagram before problem statement | Reviewers argue tech preferences instead of solving the bottleneck |
| Strawman Alternatives | "Alternative A: do nothing (bad); Alternative B: ours" | Hides viable simpler options and breeds reviewer distrust |
| Missing Do-Nothing Cost | Fails to quantify cost of delaying 6 months | Ships speculative rewrite with negative ROI |
| Hand-Waved Migration | "We will backfill existing records" with no plan | Cutover stalls on locked tables, schema skew, or partial state |
| Anonymous Ownership | No single decider or review deadline listed | RFC lingers in perpetual comment-thread limbo |
| Unbounded Scope Creep | Design solves 4 unrelated future problems | Delivery timeline balloons 3x before first milestone |

## Edge Cases
- **Cross-Team Breaking Contract**: Upstream schema or event changes require downstream consumers to upgrade synchronously without dual-versioning.
- **Deferred Security/Privacy Review**: Data retention, PII logging, or cross-region transfer constraints appear only as "TBD post-launch."
- **Silent Operational Tax**: Proposed system cuts dev time by 2 weeks but adds on-call paging load or stateful maintenance for a 2-person team.
- **Superseded ADR Drift**: New ADR contradicts an older accepted ADR without marking the older record `Superseded by ADR-NNN`.

## Personas
- **Skeptical Staff Engineer**: Hunts for unstated assumptions, single points of failure, and unnecessary distributed-systems complexity.
- **On-Call SRE**: Checks observability, failure recovery, runbook readiness, and blast radius during partial outages.
- **New Hire 12 Months Later**: Reads the ADR with zero Slack context to understand *why* this constraint exists before touching the code.
- **Product / Finance Partner**: Audits engineering-week cost, opportunity cost, and customer-visible delay.

## Line-Level & Implementation Checks
- **Metadata Header Completeness**: Check the top block of every RFC/ADR for explicit `Status` (`Draft / Proposed / Accepted / Superseded`), `Owner / Decider`, `Review Deadline`, and `Reversibility` (`Type-1 / Type-2`).
- **Superseded ADR Cross-Link Integrity**: Verify that if a new ADR replaces an older decision, the older ADR's status and relative link (`Superseded by ADR-NNN`) are updated bidirectionally without broken paths.
- **Quantified Baseline Comparisons**: Inspect every comparative claim (`"faster"`, `"simpler"`, `"cheaper"`) for concrete before/after numbers (`p99 180ms -> 45ms`, `$4.2k/mo -> $1.1k/mo`).
- **Migration & Rollback Command Specificity**: Check cutover/backfill sections for explicit row-count/rate math, feature-flag names, and concrete rollback triggers (`error_rate > 1%`) rather than `"we will backfill"`.
- **Mermaid & Diagram Syntax Validity**: Validate `*.mmd` and fenced ```` ```mermaid ```` blocks for valid node IDs, closed subgraphs, and matching component names against prose.

## Verification Commands
- `lychee --no-progress *.md *.mdx` — verifies cross-links between ADRs, RFCs, and referenced code/docs resolve cleanly.
- `npx @mermaid-js/mermaid-cli -i diagram.mmd -o /tmp/diagram.svg` — validates standalone Mermaid architecture diagrams render without syntax errors.
- `rg -n "TBD|TODO|post-launch|Status:|Owner:" *.md *.mdx 2>/dev/null || true` — checks RFC/ADR metadata completeness and flags deferred security/migration placeholders.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **ADR Superceded Status Dependency Link Rot**: When deprecating architecture decision records, changing an ADR's status to Superceded without updating referencing downstream ADRs leaves architectural rationale ambiguous; update all dependent ADRs with bidirectional cross-links.
- **Architecture Decision Record Omitting Rejected Alternatives**: When an RFC or ADR documents only the chosen design without recording rejected alternatives and their tradeoffs, future teams repeatedly re-propose failed paths; add an explicit alternatives-considered section.
- **Architecture Decision Records Missing Rejected Alternatives**: Recording only the chosen design in an Architecture Decision Record without documenting rejected alternatives and trade-offs causes future engineers to re-litigate settled choices. Include an explicit Alternatives Considered section with concrete rejection reasons.
- **ADR Architecture Decision Rejected Alternative Omission**: Recording architecture decision records without documenting rejected technical alternatives causes repeated re-litigation of decisions. Explicitly detail rejected options and technical trade-offs in ADR records.
