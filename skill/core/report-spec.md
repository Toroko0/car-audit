# CAR Audit Report Specification

Standard output contract for `modes/audit-pipeline.md`. Every audit report MUST follow this skeleton, rubric, and stop-and-wait boundary.

## 1. Mandatory Report Skeleton

```markdown
## CAR Audit Report — <Target Artifact>

- **Verdict:** `BLOCK` | `REVISE` | `PASS WITH NOTES` | `PASS`
- **Scope & Playbooks:** <target inventory by file/artifact type + loaded playbooks (1 primary + up to 2 cross-cutting overlays, max 3 per batch) or fallback; target version/lines>
- **Top Risk:** <1-sentence summary of highest-impact failure path>

### C — Critical Blockers
- **`C1` [<Target>]** — *Location:* `<file:line | section>` | *Trigger:* <precondition/input>
  - *Failure Path:* <step-by-step state break>
  - *Fix:* <exact delta> | *Verify:* <concrete pass criterion>

### A — Assumptions & Hidden Risks
- **`A1` [<Target>]** — *Location:* `<file:line | section>` | *Implicit Assumption:* <unstated dependency/invariant>
  - *Stress Outcome:* <what breaks under edge load/failure mode>
  - *Mitigation:* <guardrail/fallback>

### R — Refinements & Hardening
- **`R1` [<Target>]** — *Location:* `<file:line | section>` | *Improvement:* <non-blocker quality/clarity/perf gain>

### S — Skill Evolution & Upstream Candidates *(only when reusable pattern or Topic Gap found)*
- **`S1` [<Pillar/Subdomain>]** — *Target:* `playbooks/<pillar>/<subdomain>/<slug>.md`
  - *Reusable Pattern:* <why this logic belongs in upstream playbooks>
- **`S-A` [New-Leaf Proposal]** *(required whenever a file/artifact type has no matching leaf)* — *Suggested `id`:* `<pillar>/<subdomain>/<slug>` | *`file_types`:* `["*.ext", ...]`
  - *Starter Checks:* <2–4 concrete line-level checks & verification commands>
```

## 2. Severity & Verdict Rubrics

| Verdict | Criteria |
| :--- | :--- |
| **`BLOCK`** | >= 1 Critical Blocker (`C`) causing data loss, safety/security breach, financial/legal failure, impossible math, or broken core contract. Do not execute until fixed. |
| **`REVISE`** | Zero `C` blockers, plus significant `A`/`R` gaps that jeopardize reliability, deadlines, or clarity. |
| **`PASS WITH NOTES`** | Core logic holds under stress; only low-risk `R` hardening or minor `A` clarifications remain. |
| **`PASS`** | Zero `C`, zero unmitigated `A`, and no material `R` items after full dual-granularity simulation. |

### Finding ID & Evidence Rules
- Number findings sequentially (`C1`, `C2`...; `A1`, `A2`...; `R1`, `R2`...; `S1`, `S2`...; use `S-A` exclusively for New-Leaf Topic-Gap Proposals). If a category has zero findings, write `None found.` (never omit the heading for `C`, `A`, or `R`).
- **Defect vs. Preference Filter:** Exclude pure style, naming, formatting, or tooling preferences unless they violate an explicit target invariant, contract, or safety/correctness requirement.
- Cover both **macro-level** risks (architecture, UX, security, conservation math) and **micro-level** defects (`## Line-Level & Implementation Checks`). Every `C` and `A` item MUST cite a concrete artifact location (`file:line`, heading, formula, cell, or clause) and trace an explicit mechanism—never generic advice.
- Never inflate `R` polish items into `C` blockers.

### Read-Only Proof-of-Concept Verification Standard
Every finding (`C`, `A`, or `R`) should include a non-destructive, read-only validation method:
- **Active Verification Commands**: Run applicable non-mutating `## Verification Commands` from the loaded leaf playbooks (unit tests, linters, typecheckers, formula/schema validators) without editing target files.
- **Unit/Instrumented Test Stub**: Define a reproducible test case using existing mock harnesses when runtime execution is unavailable.
- **Static Trace / CLI Proof**: Specify exact input parameters, static invocation path, or non-destructive shell command (e.g., `curl -I`, `adb shell dumpsys`) to confirm defect behavior.
- **Confidence Level**: Explicitly state whether the finding is `OBSERVED` (reproduced with real command/test output), `INFERRED` (code/line path analysis), or `HYPOTHESIS` (requires runtime environment).

## 3. Permitted Additions

You may include ONLY these optional blocks when warranted:
1. **System Map / Quantitative Ledger** (<= 8 lines) right above `### C` when numeric balance checks (time budgets, unit economics, SLAs, capacity) uncover the root discrepancy.
2. **Persona Walkthrough Table** (<= 6 rows) when multi-actor failure modes (e.g., Novice, Hostile, OOO Operator) drive multiple findings.
3. **`### S — Skill Evolution & Upstream Candidates`** whenever the audit uncovers:
   - a **reusable edge case** missing from the consulted leaf playbook,
   - a **false positive** in an existing playbook rule, or
   - a **Topic Gap** (any file/artifact type lacked a matching leaf playbook and fell back to `playbooks/_first-principles-fallback.md`).

For any Topic Gap, include a structured **`S-A` New-Leaf Proposal** specifying suggested `id` (`<pillar>/<subdomain>/<slug>`), `file_types` (glob/extension patterns), and starter line-level/verification checks.

## 4. Step 6 — Stop & Wait

After printing the report, STOP immediately. Do NOT edit target files or playbook files during the audit turn.

- **Standard footer (no `S` items):**
  `Tell me which IDs to apply (e.g., C1, A2, R1) — or reply "apply all" / "apply blockers".`
- **When ANY reusable edge case, false positive, or Topic Gap (`S` item) was discovered, append:**
  `Tell me which IDs to apply (e.g., C1, A2, R1) — or reply "apply all" / "apply blockers", or "contribute" to share the reusable pattern back to Toroko0/car-audit.`

Wait for the user's explicit selection, then hand off to `modes/apply-mode.md` (for `C`/`A`/`R` IDs) or `modes/retro-mode.md` (for `contribute` or `S` IDs).

## 5. Pre-Output Self-Check

Verify all 6 gates before sending the report:
1. **No target edits:** Zero target/workspace source files were modified during this audit.
2. **Inventory & playbooks cited:** Scope header lists the target file/artifact-type inventory and loaded playbooks (1 primary + up to 2 overlays per batch) or fallback consulted.
3. **Traceable dual-granularity findings:** Every `C`/`A` finding cites an exact location (`file:line`/section), failure trace, and verifiable fix across macro and micro levels.
4. **Honest verification:** No unexecuted checks or shell outputs are claimed as `OBSERVED`.
5. **Contribution hook:** If a reusable edge case, false positive, or Topic Gap was found, `### S` (with structured `S-A` New-Leaf Proposal if applicable) and the `"contribute"` footer line are included.
6. **Clean stop:** Output ends cleanly at Step 6 waiting for user input.

## 6. Optional Machine-Readable JSON / SARIF v2.1.0 Output

Sections 1–5 Markdown remains the default human report. When CI/CD or tooling explicitly requests JSON for `car-audit sarif` (GitHub Code Scanning SARIF v2.1.0), emit this exact schema:

```json
{
  "verdict": "BLOCK|REVISE|PASS WITH NOTES|PASS",
  "scope": "...",
  "findings": [
    {
      "id": "C1",
      "category": "C|A|R",
      "target": "...",
      "file": "...",
      "line": 1,
      "trigger": "...",
      "failure_path": "...",
      "fix": "...",
      "verify": "...",
      "confidence": "OBSERVED|INFERRED|HYPOTHESIS"
    }
  ]
}
```

- **SARIF mapping (`car-audit sarif`):** `C` -> `"error"`, `A` -> `"warning"`, `R` -> `"note"`; omit `file`/`line` for non-file targets (`line` is 1-indexed when `file` is set; for multi-line spans use the defect's primary/start line). Skill-evolution (`S1`, `S-A`) items are excluded from SARIF `findings[]` because they describe playbook changes rather than target-code defects. Pipe JSON into `car-audit sarif < report.json > car-audit.sarif` for upload to GitHub Code Scanning.
