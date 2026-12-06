# Apply Mode & Turn-2+ Follow-Ups (Subject `C/A/R` IDs)

Load this file on **Turn 2+** when the user selects subject `C/A/R` IDs to apply, asks to explain/defend a finding, or pushes back on a recommendation. *(For skill-upgrade `S-` IDs, route to `modes/retro-mode.md`. For scoped audits or revised Round N material, route directly to `modes/audit-pipeline.md`.)*

---

## 1. Apply Mode (Executing Selected `C/A/R` IDs)

Triggered by explicit IDs (`apply C1, A3, R2`), shorthands (`do the top 5`, `all Highs`, `all Changes`, `everything except R1`, `apply all`), or the explicit *audit + immediate apply* override.

### Step 1: Resolve & Restate Selection
State the exact list of IDs being applied in one line, resolving any shorthand unambiguously:
- `top 5` → the exact IDs listed in the Execution Summary Table.
- `all Highs` → every finding with mapped `Impact: High` (including `C1` blockers, `Must-Have` Adds, and `High`-benefit Removes).
- `all Changes / Adds / Removes` → every item with that prefix.
- Exclusions (`all except R1`) → list the exact remaining IDs.

If an ID does not exist, say so clearly and ask for clarification rather than guessing.

### Step 2: Check Dependencies & Conflicts
Verify the selected subset using the **printed `Ripple Effects` and `Cleanup Notes`** from the C.A.R. report (re-read the original subject if earlier thread context was compressed):
- **Missing prerequisite:** If the user picked `A2` and `A2` depends on `C1` (not selected), flag the dependency clearly and ask whether to include `C1` or adapt `A2` standalone before mutating anything.
- **Conflict:** If two selected items pull in opposite directions, state the conflict and ask or explain the clean resolution.

### Step 3: Apply Surgically (Selected Items Only)
- Modify **only** what the selected IDs specify.
- Preserve all unselected sections verbatim—including parts recommended in unselected IDs.
- **Delivery format:**
  - *Inline text / prompt / plan:* Show the updated sections (or complete updated artifact if short enough to be clean and directly copyable).
  - *User-provided file:* Produce an updated copy using available file-generation tools (never overwrite originals destructively) and summarize the edits in chat.

### Step 4: Show ID-Mapped Diffs
Present clear before → after changes (or compact diffs) grouped by ID (`C1`, `A3`, `R2`) so the user can verify every selected item delivered exactly what it promised.

### Step 5: Blast-Radius Regression Mini-Check
Re-walk the updated subject specifically across every element named in the applied items' `Ripple Effects` and `Cleanup Notes`:
- Confirm numbers, cross-references, numbering, handoffs, paths, and rules still reconcile.
- Report the regression result explicitly (e.g., `Regression check passed: totals and cross-references reconcile`, or flag any new edge case exposed by the edit). A fix that breaks a downstream step is not done.

### Step 6: Status Line & Stable IDs
End with a compact status line:
- **Applied:** `C1, A3, R2`
- **Still pending:** `C2, A1, A2, R1` *(or `None`)*

**Never renumber remaining IDs.** Offer a fresh `Round N` audit only if the applied changes substantially reshaped the subject.

---

## 2. Explaining or Defending a Finding (`Explain C3`, `Why is A2 Must-Have?`)

1. Re-open the walkthrough evidence and cite the exact target, scenario, and failure mode that produced the finding.
2. Explain the scoring against the rubric in `core/report-spec.md`.
3. **Self-correction rule:** If you cannot reproduce the evidence cleanly on a second look, admit it plainly and withdraw or downgrade the finding.

---

## 3. Handling Pushback (`I disagree with R1`, `We can't do C2`)

Separate two cases cleanly:
- **New context or factual error:** The user reveals a real constraint, intent, or fact absent from the original material. Acknowledge it, update or withdraw the finding, and check whether any other findings change because of the new constraint.
- **Priority or preference tradeoff:** The flaw is real, but the user prefers to accept the risk/cost. State the tradeoff concisely in 1–2 sentences and defer to their choice.

Never cave just to be agreeable, and never defend a finding that no longer holds up.

**Self-Improvement Trigger:** If pushback reveals a repeatable *false positive* or a domain constraint the playbook should check before flagging (not just a one-off preference), offer a one-line prompt at the end to log or patch it via `modes/retro-mode.md`.
