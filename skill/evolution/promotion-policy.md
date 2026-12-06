# Evolution & Promotion Policy (Single Source of Truth)

Governs how `car-audit` improves across real audits without accumulating bloat, contradictions, or project-specific overfitting. Referenced by `modes/retro-mode.md`.

---

## 1. Generalization Standard (Mandatory)

Every rule staged or promoted must pass all three checks:
1. **Zero project trivia:** No repo names, specific variable/file names, personal names, or one-off domain incidents.
2. **Actionable trigger:** States *what to inspect* and *what breaks* in ≤2 lines.
3. **Clear home:** Maps unambiguously to one target file (`playbooks/<domain>.md`, `catalogs/*.md`, `modes/*.md`, or `core/report-spec.md`).

---

## 2. Two-Tier Graduation Rules

| Tier | Trigger | Destination | Action |
|---|---|---|---|
| **One-off (Dismiss)** | Unique to one project; cannot generalize | None | Dismiss without logging; if it genuinely recurs in a later audit, it will enter `candidate-rules.md` then. |
| **Tier 1 — Stage** | First sighting (`Hits: 1`) of a normal-severity miss, false positive, or useful check | `evolution/candidate-rules.md` | Assign next `CR-XX` ID and record a generic `Source Context` fingerprint. Leave active playbooks untouched until recurring. |
| **Tier 2 — Promote (Pattern)** | Second sighting (`Hits >= 2`) from a **different `Source Context`** | Target playbook (`## Learned Edge Cases`), `catalogs/*.md`, `modes/*.md`, or `core/report-spec.md` | Move rule out of `candidate-rules.md`, add to target file, append to `evolution/changelog.md`, and increment compaction counter. |
| **Tier 2 — Promote (Fast-Track)** | First sighting (`Hits: 1`) that caused a **Foundational Blocker** miss, a **Silent Failure** miss, or a **critical False Positive** | Target playbook, `catalogs/*.md`, `modes/*.md`, or `core/report-spec.md` | Promote immediately without staging; log in `evolution/changelog.md` and increment compaction counter. |

---

## 3. Hard Line Budgets (Anti-Bloat Guardrails)

| File / Folder | Hard Cap | Action When Cap Is Reached |
|---|---|---|
| `SKILL.md` | ≤ 95 lines | Push details down into `modes/` or `core/`. |
| `modes/audit-pipeline.md` | ≤ 170 lines | Tighten wording or push optional detail into `catalogs/`. |
| `core/report-spec.md` | ≤ 160 lines | Tighten field examples without dropping rubric precision. |
| `modes/apply-mode.md` | ≤ 90 lines | Keep strictly Turn-2+ subject execution and pushback. |
| `modes/retro-mode.md` | ≤ 90 lines | Keep policy/caps strictly in this file; never duplicate. |
| Each `playbooks/*.md` | ≤ 110 lines (`## Learned Edge Cases` ≤ 12 bullets) | Merge overlapping bullets or generalize two narrow checks into one sharper rule. |
| `catalogs/stress-scenarios.md` | ≤ 160 lines | Fold narrow scenarios into existing 11 dimensions before adding new bullets. |
| `evolution/candidate-rules.md` | ≤ 30 entries | Prune oldest `Hits: 1` entries that have not recurred. |

---

## 4. Compaction & Hygiene Cadence

- Track promotions via `**Promotions since last compaction:** N / 5` at the top of `evolution/changelog.md`.
- Whenever the counter reaches **5 / 5**—or any file breaches its line cap—include a **C.A.R. Hygiene Pass** (`S-C` merge overlapping heuristics, `S-R` prune redundant/stale rules) and reset the counter to `0 / 5` once committed.
- **Proposal-first always:** Present all skill changes with `S-C`, `S-A`, `S-R` IDs and wait for explicit user approval before persisting.
