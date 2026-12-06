# Retrospective & Self-Improvement Mode (`S-` IDs)

Load this file (with `evolution/promotion-policy.md`, `evolution/candidate-rules.md`, and `evolution/changelog.md`) when upgrading `car-audit` from real audit misses, pushback, Round N deltas, explicit retro requests, or when executing approved skill-upgrade IDs (`apply S-A1`, `commit S-C1`).

---

## Step 1: Diagnose Signal & Root Cause

Classify the signal and locate the exact file inside `car-audit` responsible:

| Signal Type | Definition | Diagnostic Question |
|---|---|---|
| **False Negative (Miss)** | Real flaw escaped Audit Mode and surfaced later in Round 2, execution, or review | Which layer missed it? (`SKILL.md`, `modes/audit-pipeline.md`, `core/report-spec.md`, `catalogs/`, or `playbooks/<domain>.md`?) |
| **False Positive (Noise)** | Finding was rejected for missing a real constraint, inflating severity, or double-counting | Which guardrail, Chesterton's fence check, or rubric tier failed to filter it? |
| **High-ROI Pattern** | A new check or simulation angle uncovered a high-impact hidden flaw | Is it reusable in one domain playbook or across all domains? |

---

## Step 2: Generalize (Anti-Overfit Gate)

Apply the **Generalization Standard** in `evolution/promotion-policy.md` (Section 1): strip all project/file/person trivia and rewrite the lesson as a reusable failure class in ≤2 lines.
- **Fail (overfit):** *"Check if `audit_bot.py` prints hidden Discord channel IDs."*
- **Pass (generalized):** *"Read-only inspection scripts that print restricted names/IDs to stdout create an information-disclosure surface for the runner."*

If it cannot generalize beyond one project, dismiss it as a one-off and stop—do **not** pollute `evolution/` or playbooks.

---

## Step 3: Route via Promotion Policy (Single Source of Truth)

Follow `evolution/promotion-policy.md` Sections 2–4 verbatim (do not invent or override tiers/caps):
1. Check `evolution/candidate-rules.md` for a matching generalized rule. Verify the current audit has a **different `Source Context`** fingerprint before incrementing `Hits` (prevents same-project Round 1/2 double-counting).
2. Classify as **Stage (`Hits: 1`)**, **Promote (`Hits >= 2`)**, or **Fast-Track Promote** per `evolution/promotion-policy.md` Section 2.
3. Map promoted rules to their exact home:
   - Domain check → `playbooks/<domain>.md` (`## Learned Edge Cases`)
   - Cross-domain scenario → `catalogs/stress-scenarios.md` (`Section 3`)
   - Deep-dive lens → `catalogs/analytical-lenses.md`
   - Pipeline, report, or apply rule → `modes/audit-pipeline.md`, `core/report-spec.md`, or `modes/apply-mode.md`
4. Verify all affected files against the **Hard Line Budgets** and **Compaction Cadence** (`Promotions since last compaction: N / 5` in `evolution/changelog.md`). If a cap is reached or compaction hits `5 / 5`, add `S-C` / `S-R` compaction edits.

---

## Step 4: Propose Skill Upgrade Patch (Proposal-First)

Never silently mutate skill files. Present a compact patch proposal using `S-` IDs (`S-C1`, `S-A1`, `S-R1`):

```markdown
#### Skill Retrospective Patch (car-audit)
- **Trigger & Root Cause:** <what failed/misfired and which file/step was responsible>
- **Generalized Rule:** <reusable failure class, zero project trivia>
- **Graduation Tier:** <Stage (Hits: 1) | Promote (Hits >= 2) | Fast-Track>

- **[ID: S-A1] Target:** `<exact relative file path>`
  - **Patch:** <exact line(s) to add/change/remove>
  - **Budget Check:** <e.g., `playbooks/software-and-data.md`: 36 → 38 / 110 lines>
```

Stop and ask which `S-` IDs to commit (e.g., `Apply S-A1, S-C1 to car-audit?`).

---

## Step 5: Execute & Persist Approved `S-` Patches (Turn 2+ Approval)

When the user approves `S-` IDs:
1. Apply **only** the approved `S-` changes to target files. Update `evolution/candidate-rules.md` (add `CR-XX` on stage; remove on promote) and `evolution/changelog.md` (append entry + increment `Promotions since last compaction`, resetting to `0 / 5` after a compaction pass).
2. **Persist according to runtime harness:**
   - *Skill-storage tools (cloud/staged workspace):* Stage all file writes/deletes first, verify tool success, then invoke the mandatory single commit call (`update_skill` with `skill_dir`) so edits are not lost.
   - *Local filesystem (e.g., IDE/CLI):* Edit files directly on disk and verify line counts against `evolution/promotion-policy.md`.
   - *Read-only chat (no write tools):* Output exact copy-paste diffs per file and state explicitly that files were **not** persisted automatically.
3. **Paired-request sequencing:** If the user asked to *both* upgrade `car-audit` and fix their audited project in one turn, commit approved `S-` skill updates first, then execute `modes/apply-mode.md` cleanly for the project without mixing skill rules into project outputs.
