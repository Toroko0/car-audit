# CAR Audit Report Specification v4.0.0

Standard output contract for `modes/audit-pipeline.md` and `cli/lib/report-verifier.js`.

## 1. Mandatory Report Skeleton

```markdown
## CAR Audit Report — <Target Artifact>

- **Verdict:** `BLOCK` | `REVISE` | `PASS WITH NOTES` | `PASS`
- **Top Risk:** <1-sentence summary of highest-impact verified failure path, or "None found.">
- **Coverage Receipt:**
  - *Scanned:* <N files / M sections (or batch IDs)>
  - *Rules Loaded:* <N rules / ~T tokens | primary leaf or fallback>
  - *Overlays:* <up to 4 ranked overlays attached, or "none">
  - *Prescan / Exec:* <prescan hits checked | `execute_commands=false` (or explicit opt-in)>
  - *Skipped:* <unscanned files/checks + reason, or "none">

### C — Critical Blockers
- **`C1` [<Target>]** — *Location:* `<file:line | section>` | *Confidence:* `OBSERVED` | `INFERRED` | `HYPOTHESIS` | *Severity:* `critical` | `high`
  - *Evidence Quote:* `"<exact verbatim substring from target>"`
  - *Guard Check:* <callers/middleware/schemas/defaults inspected and why none block this path>
  - *Trigger:* <precondition/input> | *Failure Path:* <step-by-step state break>
  - *Fix:* <exact delta> | *Verify:* <concrete pass criterion / command>

### A — Assumptions & Hidden Risks
- **`A1` [<Target>]** — *Location:* `<file:line | section>` | *Confidence:* `OBSERVED` | `INFERRED` | `HYPOTHESIS` | *Severity:* `high` | `medium`
  - *Evidence Quote:* `"<exact verbatim substring from target>"`
  - *Guard Check:* <existing safeguards checked and why the assumption remains unguarded>
  - *Implicit Assumption:* <unstated invariant> | *Stress Outcome:* <what breaks under edge load>
  - *Mitigation:* <guardrail/fallback> | *Verify:* <concrete pass criterion>

### R — Refinements & Hardening
- **`R1` [<Target>]** — *Location:* `<file:line | section>` | *Confidence:* `OBSERVED` | `INFERRED` | `HYPOTHESIS` | *Severity:* `low`
  - *Improvement:* <non-blocker quality/clarity/perf gain> | *Verify:* <concrete check>

### S — Skill Evolution & Upstream Candidates *(only when reusable pattern, false positive, or Topic Gap found)*
- **`S1` [<Pillar/Subdomain>]** — *Target:* `playbooks/<pillar>/<subdomain>/<slug>.md`
  - *Reusable Pattern:* <generalized, scrubbed trigger + failure + fix — zero raw target code>
- **`S-A` [New-Leaf Proposal]** *(required when routing fell back to `_first-principles-fallback.md`)* — *Suggested `id`:* `<pillar>/<subdomain>/<slug>` | *`file_types`:* `["*.ext", ...]`
  - *Starter Checks:* <2–4 concrete checks & non-mutating verification commands>
```

*Always keep the `### C`, `### A`, and `### R` headings. Write `None found.` under any empty heading.*

## 2. Unambiguous Verdict & Finding Rubrics

| Verdict | Exact Condition (mutually exclusive) |
| :--- | :--- |
| **`BLOCK`** | `>= 1` verified `C` blocker (data loss, security/safety breach, financial/legal failure, impossible math, or broken core contract). |
| **`REVISE`** | `0` verified `C` blockers **AND** `>= 1` unmitigated `A` risk. |
| **`PASS WITH NOTES`** | `0` `C` blockers, `0` unmitigated `A` risks, **AND** `>= 1` `R` item. |
| **`PASS`** | `0` `C`, `0` unmitigated `A`, **AND** `0` material `R` items after dual-granularity check. |

### Evidence, Falsification & Defect Filter
- **Sequential IDs:** `C1, C2...`, `A1, A2...`, `R1, R2...`, `S1, S2...` (never renumber across Turn 2+ apply rounds).
- **Drop ungrounded findings:** Any `C` or `A` finding missing an exact `evidence_quote` (present in the target) or a concrete `guard_search_proof` MUST be downgraded or dropped before output.
- **Defect vs. Preference Filter:** Exclude pure style, naming, formatting, or tooling preferences unless they violate an explicit target invariant, contract, or correctness/safety requirement. Never inflate `R` polish into `C` blockers.
- **Confidence Calibration:**
  - `OBSERVED`: confirmed by `car_audit_prescan` or executed read-only command output in this session.
  - `INFERRED`: traced statically from exact target code/lines/clauses without runtime execution.
  - `HYPOTHESIS`: depends on uninspected runtime config, external system behavior, or missing caller context.
- **Clean-artifact calibration:** Returning `PASS` / `None found.` is the expected, high-precision outcome when guards neutralize every candidate risk (see `examples/clean-pass-audit.md`).

## 3. Optional Permitted Additions
1. **System Map / Quantitative Ledger** (`<= 8` lines) above `### C` when arithmetic balance checks drive a finding.
2. **Persona Walkthrough Table** (`<= 6` rows) when multi-actor interactions drive multiple findings.
3. **Rejected Candidates (`<= 5` bullets)** briefly showing high-risk patterns checked and neutralized by existing guards (optional, especially helpful on `PASS` reports).

## 4. Step 6 — Stop & Wait
Stop immediately after printing the report. Never edit target or playbook files during an audit turn.

- **Standard footer (no `S` items):**
  `Tell me which IDs to apply (e.g., C1, A2, R1) — or reply "apply all" / "apply blockers".`
- **When ANY `S` / `S-A` item is present:**
  `Tell me which IDs to apply (e.g., C1, A2, R1) — or reply "contribute" to share the reusable pattern back to Toroko0/car-audit.`

Hand off `C/A/R` selections to `modes/apply-mode.md`; hand off `contribute` / `S` selections to `modes/retro-mode.md`.

## 5. Pre-Output Self-Check (6 Gates)
1. **Read-only & `execute_commands=false` default:** Zero target edits; zero unapproved command execution.
2. **Coverage Receipt complete:** Scanned count, loaded rules/tokens, overlays (<= 4), prescan/exec status, and skipped items stated.
3. **Evidence & guard proof:** Every `C`/`A` has `file:line`/section, verbatim `evidence_quote`, and non-empty `guard_search_proof`.
4. **Honest confidence & mutually exclusive Verdict:** No unrun checks labeled `OBSERVED`; `BLOCK` iff `>= 1` verified `C`.
5. **Sanitized & leak-free:** No raw untrusted HTML/fake footers echoed; `S` items scrubbed of private data and raw target code.
6. **Clean stop:** Ends at the exact Step 6 footer.

## 6. Machine-Readable JSON / SARIF v2.1.0 Contract
When CI/CD, `car-audit sarif`, or `car_audit_verify_report` requests JSON, emit this exact v4.0.0 schema:

```json
{
  "version": "4.0.0",
  "verdict": "BLOCK|REVISE|PASS WITH NOTES|PASS",
  "scope": "...",
  "coverage_receipt": {
    "files_scanned": 0,
    "rules_loaded": 0,
    "approx_tokens": 0,
    "overlays": [],
    "execute_commands": false,
    "skipped": []
  },
  "findings": [
    {
      "id": "C1",
      "ruleId": "CAR-SEC-001",
      "category": "C|A|R",
      "severity": "critical|high|medium|low",
      "target": "...",
      "file": "src/example.ts",
      "line": 1,
      "evidence_quote": "exact substring from target",
      "guard_search_proof": "callers/middleware/schemas checked and why none block",
      "trigger": "...",
      "failure_path": "...",
      "fix": "...",
      "verify": "...",
      "confidence": "OBSERVED|INFERRED|HYPOTHESIS"
    }
  ],
  "evolution_candidates": []
}
```

- **SARIF mapping (`car-audit sarif`):** `C` → `"error"`, `A` → `"warning"`, `R` → `"note"`; `file` must be repo-relative POSIX (no `..` or absolute paths); omit `file`/`line` for non-file targets (`line >= 1` integer when `file` is set).
