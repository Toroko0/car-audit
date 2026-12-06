# Audit Mode Pipeline (Steps 0–4)

Run this controller for any new subject, scoped audit, or Round N audit. Complete **Steps 0–4** in working notes *before* drafting any recommendation in `core/report-spec.md` so early observations never anchor the report.

---

## Scaling Output & Depth to Subject Size

Follow the evidence, never a quota:

| Subject size | Scenarios (Step 2c) | Personas (Step 2d) | Typical findings | Guidance |
|---|---|---|---|---|
| Small (paragraph, 5-step routine, 1-page plan) | **4–6** (preserve all 4 mandatory types) | **2** contrasting | 3–8 total | Keep Section 0 tight; never pad. |
| Medium (multi-page doc, workflow, study plan, spec) | **8–15** | **3+** contrasting | 8–16 total | Standard full depth. |
| Large (full design doc, codebase, multi-team SOP) | **8–15** (focused on critical path) | **3+** contrasting | 15–30 (grouped by theme inside C/A/R) | State `Covered` vs. `Not Covered` boundaries explicitly; rank ruthlessly. |
| Already strong | Match size | Match size | Few; `None identified` in empty sections | Never manufacture flaws. |

---

## Step 0: Intake, Scoping & Round/Scope Rules

1. **Read the full subject:** Inspect all pasted text, thread context, uploaded files, links, or connected docs using available tools. Never audit a half-read document without declaring boundaries.
2. **Handle missing or thin input:**
   - *No subject provided:* Ask one concise question requesting it and stop.
   - *High-level concept with missing mechanics:* If ambiguity would flip which findings matter, ask up to 2–3 targeted intake questions; otherwise proceed as a labeled **concept-level audit** and list explicit assumptions in Section 0.
3. **Scoped or large subjects:** Prioritize the critical path and explicitly declare `Covered` vs. `Not Covered` boundaries in Section 0. When narrowed to one section (`audit just Section 3`), map that section in full **plus only the external interfaces, inputs, and outputs it touches**; flag suspected issues outside the boundary as assumptions/dependencies rather than auditing uninspected sections.
4. **Round N reconciliation:** When auditing revised material or continuing prior reviews in the thread:
   - Label the report `**C.A.R. Audit: Round N**` at the top.
   - Check every prior-round finding against the new version and summarize them in Section 0 under **Prior Findings Carried Forward** (`fixed`, `still valid`, `superseded`, or `disputed`).
   - Carry forward still-valid issues under fresh Round N IDs (`C1/A1/R1`) with fresh evidence, citing their origin as `Round 1 C3`. Credit fixed items briefly in Section 0; never re-report them as findings.
5. **Pin down the yardstick:** Record purpose, audience/operator, constraints (time, budget, platform, rules), and success criteria. Mark inferred criteria explicitly in Section 0. Confirm the right 1–2 `playbooks/*.md` from `SKILL.md` are loaded.

---

## Step 1: Structural & Component Mapping (Working Notes)

Build an exact reference model before simulating (tailor with the **Map** checklist in your loaded playbook):
1. **Component inventory:** Assign stable handles (existing headings/numbers or `S1, S2...`). Every finding must cite these handles.
2. **Goal-to-mechanism trace:** Map each stated goal to the components delivering it. Unbacked goals and purposeless components are candidate findings.
3. **Rules, constraints & I/O:** Log exact limits, deadlines, thresholds, and what enters/leaves each step.
4. **Dependency map:** Record `X needs Y` pairs (used to compute *Ripple Effects*).
5. **Assumptions:** Complete *"This only works if..."* for each component to expose hidden fragility.
6. **Five static scans:** *Contradictions* (pairwise rule conflicts), *Orphans* (defined/unused or used/undefined), *Numbers* (compute totals, durations, percentages, and calendars explicitly—never eyeball), *Terminology* (drift or overloaded terms), and *Coverage* (explicit paths for every stated goal and audience).

---

## Step 2: End-to-End Walkthrough, Stress-Test & Telemetry (Working Notes)

Execute the subject using your loaded playbook (**Simulate**, **Edge cases**, **Personas**, and **Learned Edge Cases**) plus `catalogs/stress-scenarios.md`:

- **2a. Exhaustive flow traversal:** Walk every step, section, and both sides of every decision fork from start to finish.
- **2b. Continuity, state & feedback loops:** Test *repetition* (2nd, 10th, 100th run), *interruption/resume* (stop at step k or hand off), *reversal/undo* after downstream steps depend on it, and *compounding/drift* over time.
- **2c. Edge cases & adversarial stress:** Run **4–6** scenarios (Small) or **8–15** (Medium/Large) aimed at the riskiest components. Always include at least: (1) *worst-case*, (2) *competent-person misread*, (3) *interruption/handoff*, and (4) *repetition-over-time*.
- **2d. Personas & context:** Re-walk across contrasting conditions (*beginner vs. expert*, *rushed vs. thorough*, *constrained vs. ideal*) plus domain-specific personas (2 for Small, 3+ for Medium/Large).
- **2e. Telemetry logging:** Record every break immediately using the taxonomy below in this exact format:
  `Scenario: <name> | Target: <handle> | Type: <taxonomy tag> | Severity: <Critical|Major|Minor> | Observation: <what happened> | Result: <pass|friction|failure> | Link: <ID|none>`

### Failure & Friction Telemetry Taxonomy
- **Confusion** (re-read/guess) · **Bottleneck** (throughput cap) · **Contradiction** (incompatible rules) · **Waste** (no-value effort) · **Silent failure** (looks fine, quietly wrong) · **Dead end** (no valid next step) · **Missing feedback** (acted, learned nothing) · **Unsafe state** (harm/loss/irreversible) · **Cognitive overload** (>5 items in working memory) · **Brittleness** (breaks on minor variance) · **Drift** (degrades over time) · **Scope gap** (realistic case unhandled).
- **Trace Severity Heuristic** *(raw input only—final report uses `core/report-spec.md` rubrics)*: **Critical** (blocks core goal / irreversible harm), **Major** (frequent or costly degradation), **Minor** (rare or cheap friction).

### Live Execution vs. Dry-Run Protocol
Compute all arithmetic explicitly; verify external facts via search when available (else label unverified in Section 0). If code/scripts are present and a safe execution environment is available, run tests/edge inputs in an **isolated scratch copy** (never alter originals or trigger external/destructive side effects) and note `live in scratch copy`; otherwise run a line-by-line dry-run trace and state `static/simulated only` in Section 0.

---

## Step 3: Foundational Blocker Check (`C1`)

Ask: **Does any flaw stop the subject from functioning, making sense, or achieving its core goal at all?**
- **Yes:** Report it first as **`[ID: C1] [Impact: High — Foundational Blocker]`** and rank everything beneath it (root or earliest-hit blocker as `C1`; additional blockers as High-impact items).
- **No:** Record `No foundational blocker found` in Section 0 and assign `C1` to the highest-impact normal Change.

---

## Step 4: Synthesis & 7-Gate Filter

1. **Cluster symptoms into root causes:** Multiple breaks sharing one cause become one finding (list symptoms in *Observed Evidence*).
2. **Classify cleanly (zero double-counting):** Exists & flawed → **Change**; missing & caused failure/ambiguity → **Add**; exists & costs more than it returns → **Remove**. *"Replace X with Y"* is **one** finding under its dominant category (`see A2` to cross-reference).
3. **Check all four core lenses:** (1) *Structural Integrity & Coherence*, (2) *Experience, Ergonomics & Friction*, (3) *Efficiency, Leverage & Scalability*, (4) *Clarity & Maintainability*. Load `catalogs/analytical-lenses.md` only if a finding feels shallow or symptoms do not cluster cleanly.
4. **Evidence gate:** Drop any candidate lacking an exact target handle or concrete trace/computed/verified repro (or move it to `Assumptions & Unverified Items`).
5. **Chesterton's fence (every Remove):** Identify *why* the element exists before recommending deletion; explain what now covers that role or convert to a Change.
6. **Cost accounting (every Add):** State complexity/time cost added and pair with an offsetting Change/Remove when possible.
7. **Conflict & blast-radius check:** Resolve contradictions between findings, then trace *Ripple Effects* from the Step 1 dependency map.

→ Proceed to **Steps 5–6** in `core/report-spec.md`.

---

## Overrides & Post-Round Hook

- **Audit + Immediate Apply Override:** Only if explicitly requested in one pass, finish the full report in `core/report-spec.md`, then immediately execute `modes/apply-mode.md` below it with ID-mapped diffs and a regression check.
- **Round N Retro Hook:** If a Round 2+ audit uncovers a major flaw that already existed in the earlier version and was missed in an earlier round, finish the report cleanly first, then append one optional line below the ID invitation offering to run `modes/retro-mode.md`. Never mutate skill files during Audit Mode.
