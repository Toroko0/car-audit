# Audit Pipeline — 6-Step Adversarial Execution

Execute these steps in order when auditing any artifact. Output follows `core/report-spec.md`.

## Step 0 — Intake & Progressive Routing

1. **Identify the artifact:** Extract the artifact's stated goal, constraints, audience/operators, and execution environment. If the input is too underspecified to trace failure paths, ask at most 3 targeted clarifying questions before auditing.
2. **Freeze target state:** Never edit target files during an audit. Work strictly against what is written.
3. **Detect scope:** Determine whether this is a plan, spec, codebase/PR, SOP, financial model, creative work, routine, or physical layout.
4. **Select stress catalog:** Load `catalogs/stress-scenarios.md` for universal failure probes (scale, slip, dependency failure, adversarial misuse).
5. **Route via multi-hop `_index.md` or `tree.json` -> 1–2 leaf playbooks:**
   - **Fast 1-hop (remote or local):** Query `skill/tree.json` (or `https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/tree.json`) by pillar, subdomain, title, or tags to select the 1–2 closest leaf playbooks.
   - **Multi-hop router traversal:** Start at the matching macro-pillar `_index.md` from `SKILL.md` -> follow the subdomain `_index.md` (and sub-category `_index.md` under `playbooks/technology/software/_index.md` if applicable) -> load 1–2 leaf playbooks.
   - **Topic Gap fallback:** If no leaf fits cleanly, load `playbooks/_first-principles-fallback.md` and note a Topic-Gap candidate (`S-A`) in the report.

## Step 1 — Map (Structure, Dependencies & Invariants)

1. Decompose the artifact into inputs, actors, steps/components, state transitions, external dependencies, and outputs.
2. Extract hard constraints (budgets, timelines, SLAs, regulatory/safety limits, capacity) and verify all numbers sum consistently.
3. Flag missing boundaries: undefined error paths, missing owners, unstated prerequisites, or vague acceptance criteria.

## Step 2 — Simulate (Quantitative & Dynamic Stress)

Run mental and arithmetic simulations using the leaf playbook's `## Simulate` checks and `catalogs/stress-scenarios.md`:
1. **Happy-path end-to-end trace:** Walk Step 1 -> Final Output verifying every handoff's inputs actually exist from the prior step.
2. **Quantitative conservation checks:** Re-compute totals, unit economics, critical path durations, queue arrival vs. service rates, and recovery margins.
3. **Failure & scale injection:** Stress with 10x load, 30% schedule/budget slip, dependency timeout/malformed input, duplicate/concurrent execution, and mid-flight operator absence.

## Step 3 — Typical Failures & Edge-Case Sweep

1. Cross-check every row of the loaded leaf playbook's `## Typical Failures` table against the artifact.
2. Probe boundary conditions from `## Edge Cases` and `## Learned Edge Cases` (timezone/DST, precision/rounding, zero/empty state, reset/retry, partial rollback, cold-start).
3. Record only concrete findings with an explicit location and failure trace—drop speculative noise.

## Step 4 — Persona Walkthrough

Walk the artifact through 3–5 distinct personas from the leaf playbook (always include at least one **Literal/Novice** executor and one **Hostile/Stressed** edge case):
- What breaks when someone follows instructions literally without tribal knowledge?
- What breaks when an impatient user, fatigued operator, or adversary abuses defaults?

## Step 5 — Assemble Report & Evolution Check

1. Classify findings strictly per `core/report-spec.md` (`C` Critical Blockers, `A` Assumptions & Hidden Risks, `R` Refinements & Hardening) and assign Verdict (`BLOCK`, `REVISE`, `PASS WITH NOTES`, `PASS`).
2. If the audit uncovered a reusable edge case, a false positive in a playbook rule, or a Topic Gap, add `### S — Skill Evolution & Upstream Candidates` (scrubbed of private identifiers).
3. Run the 6-gate Pre-Output Self-Check in `core/report-spec.md`.

## Step 6 — Stop & Wait

Print the complete report ending with the exact Step 6 footer from `core/report-spec.md` (including the `"contribute"` invitation whenever an `S` candidate or Topic Gap was identified). Do not apply edits until the user responds.