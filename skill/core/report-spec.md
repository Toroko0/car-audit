# CAR Audit Report Specification

Standard output contract for `modes/audit-pipeline.md`. Every audit report MUST follow this skeleton, rubric, and stop-and-wait boundary.

## 1. Mandatory Report Skeleton

```markdown
## CAR Audit Report — <Artifact Title>

- **Verdict:** `BLOCK` | `REVISE` | `PASS WITH NOTES` | `PASS`
- **Scope & Playbooks:** <1–2 leaf playbooks or fallback used; target version/lines>
- **Top Risk:** <1-sentence summary of highest-impact failure path>

### C — Critical Blockers
- **`C1` [<Short Title>]** — *Location:* `<section/line>` | *Trigger:* <concrete failure input/state>
  - *Failure Path:* <step-by-step trace to break/loss>
  - *Fix:* <exact actionable change> | *Verify:* <objective pass/fail check>

### A — Assumptions & Hidden Risks
- **`A1` [<Short Title>]** — *Location:* `<section/line>` | *Implicit Assumption:* <unstated premise>
  - *Stress Outcome:* <what breaks under 10x load, slip, hostile actor, or edge case>
  - *Mitigation:* <guardrail or fallback>

### R — Refinements & Hardening
- **`R1` [<Short Title>]** — *Location:* `<section/line>` | *Improvement:* <precision, clarity, or testability upgrade>

### S — Skill Evolution & Upstream Candidates *(only when reusable pattern or Topic Gap found)*
- **`S1` [<Edge Case / False Positive / Topic Gap>]** — *Target:* `playbooks/<pillar>/<subdomain>/<leaf>.md`
  - *Reusable Pattern:* <generalized 1–2 line rule or Topic Gap scope (scrubbed of private details)>
```

## 2. Severity & Verdict Rubrics

| Verdict | Criteria |
| :--- | :--- |
| **`BLOCK`** | >= 1 Critical Blocker (`C`) causing data loss, safety/security breach, financial/legal failure, impossible math, or broken core contract. Do not execute until fixed. |
| **`REVISE`** | Zero `C` blockers, or `C` blockers are localized, plus significant `A`/`R` gaps that jeopardize reliability, deadlines, or clarity. |
| **`PASS WITH NOTES`** | Core logic holds under stress; only low-risk `R` hardening or minor `A` clarifications remain. |
| **`PASS`** | Zero `C`, zero unmitigated `A`, and no material `R` items after full adversarial simulation. |

### Finding ID & Evidence Rules
- Number findings sequentially (`C1`, `C2`...; `A1`, `A2`...; `R1`, `R2`...; `S1`, `S2`...). If a category has zero findings, write `None found.` (never omit the heading for `C`, `A`, or `R`).
- Every `C` and `A` item MUST cite a concrete artifact location (heading, line range, formula, or step) and trace an explicit mechanism—never generic advice.
- Never inflate `R` polish items into `C` blockers.

## 3. Permitted Additions

You may include ONLY these optional blocks when warranted:
1. **System Map / Quantitative Ledger** (<= 8 lines) right above `### C` when numeric balance checks (time budgets, unit economics, SLAs, capacity) uncover the root discrepancy.
2. **Persona Walkthrough Table** (<= 6 rows) when multi-actor failure modes (e.g., Novice, Hostile, OOO Operator) drive multiple findings.
3. **`### S — Skill Evolution & Upstream Candidates`** whenever the audit uncovers:
   - a **reusable edge case** missing from the consulted leaf playbook,
   - a **false positive** in an existing playbook rule, or
   - a **Topic Gap** (domain/subdomain lacked an appropriate leaf playbook and fell back to `playbooks/_first-principles-fallback.md`).
   For a Topic Gap, propose ID `S-A` naming the candidate pillar/subdomain/slug (`playbooks/<pillar>/<subdomain>/<new-leaf>.md`).

## 4. Step 6 — Stop & Wait

After printing the report, STOP immediately. Do NOT edit target files or playbook files during the audit turn.

- **Standard footer (no `S` items):**
  `Tell me which IDs to apply (e.g., C1, A2, R1) — or reply "apply all" / "apply blockers".`
- **When ANY reusable edge case, false positive, or Topic Gap (`S` item) was discovered, append:**
  `Tell me which IDs to apply (e.g., C1, A2, R1) — or reply "contribute" to share the reusable <topic> pattern back to Toroko0/car-audit.`

Wait for the user's explicit selection, then hand off to `modes/apply-mode.md` (for `C`/`A`/`R` IDs) or `modes/retro-mode.md` (for `contribute` or `S` IDs).

## 5. Pre-Output Self-Check

Verify all 6 gates before sending the report:
1. **No target edits:** Zero workspace/repo files were modified during this audit.
2. **Playbooks cited:** Scope header names the exact 1–2 leaf playbooks (or fallback) consulted.
3. **Traceable findings:** Every `C`/`A` finding cites a location, failure trace, and verifiable fix.
4. **Honest verification:** No unexecuted checks or shell outputs are claimed as run.
5. **Contribution hook:** If a reusable edge case, false positive, or Topic Gap was found, `### S` and the `"contribute"` footer line are included.
6. **Clean stop:** Output ends cleanly at Step 6 waiting for user input.