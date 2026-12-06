---
id: knowledge-and-communication/education-and-academia/academic-papers-and-rebuttals
pillar: knowledge-and-communication
subdomain: education-and-academia
tags: [academic-papers, peer-review, rebuttals, methodology, statistics]
---
# Domain Playbook: Academic Papers and Rebuttals
*Covers: Journal/conference manuscripts (IMRaD), empirical/ML/social-science papers, preprints, and peer-review rebuttal letters.*

## Map
- **Contributions-to-Evidence Ledger**: List the paper's exact 2-4 claimed contributions in the Introduction and map each directly to a Table, Figure, Theorem, or Statistical Test.
- **Methodological Reproducibility**: Verify dataset split/filtering, hyperparameters, exclusion criteria, baseline tuning parity, and random-seed/uncertainty reporting.
- **Threats to Validity & Limitations**: Check explicit separation of internal validity, external generalization, confounders, and failure cases.
- **Figures & Tables Self-Containment**: Ensure captions state sample size (`n`), error-bar definition (SD vs. SE vs. 95% CI), metric units, and arrow/direction ("higher is better").
- **Rebuttal Architecture**: Map every reviewer point (`R1.1..Rn.k`) to Disposition (`Agreed & Revised / Clarified / Respectfully Disagree with Data`), exact quote of paper diff, and page/line anchor.

## Simulate
1. **Hostile Reviewer Skim (Figures + Abstract + Intro)**: Read ONLY Title, Abstract, Intro contribution bullets, and Figures/Tables + captions. Verify all core claims are supported visibly without hunting buried appendix footnotes.
2. **Baseline Fairness & Leakage Audit**: Verify proposed method and baselines received equal compute/tuning budgets, zero train/test/validation leakage, and appropriate statistical tests (effect size + CI, not bare `p < 0.05` alone).
3. **Consistency Cross-Check**: Reconcile `N` across Abstract, Methods flow diagram, Tables 1-3, and Discussion (`Total_Recruited - Excluded == Analyzed`). Flag unexplained sample-size discrepancies.
4. **Rebuttal Tone & Word-Budget Simulation**: Under strict rebuttal limits (e.g., `500-1,000` words or `1 page`), ensure top-priority methodological/blocker objections occupy the first 50% of space, zero defensive/snarky phrasing appears, and every agreed edit is quoted verbatim.
5. **Citation & Claim Precision Audit**: Flag overclaiming ("proves", "solves", "state-of-the-art across all domains") where data only supports "outperforms X on benchmark Y under setting Z."

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Overclaimed Contribution | Intro claims "general solution"; experiments test 1 toy dataset | Reviewers reject for mismatch between claims and scope |
| Mystery Error Bars | Plot shows bars without stating SD, SE, or 95% CI (`n=?`) | Statistical rigor rejected; impossible to judge variance |
| Weak / Untuned Baselines | Authors tune own model 50x, run baseline defaults | Reviewers flag unfair comparison and demand reruns |
| Defensive Rebuttal | "Reviewer 2 misunderstood our clear explanation in Sec 3" | Alienates reviewer; practically guarantees rejection |
| Missing Negative/Failure Cases | Qualitative examples show 100% cherry-picked wins | Raises suspicion of cherry-picking or overfitting |
| Orphaned Appendix Proofs/Data | Crucial exclusion rule or ablation hidden without signpost | Reviewers mark methods incomplete |

## Edge Cases
- **Conflicting Reviewer Demands**: Reviewer 1 asks to cut Section 4; Reviewer 2 asks to expand Section 4—rebuttal must synthesize a balanced edit rather than ignoring one.
- **Multiple-Comparisons / p-Hacking Risk**: Testing 20 subgroups at `alpha = 0.05` without Bonferroni/FDR correction or pre-registration flag.
- **Dual-Submission / Anonymization Leak**: Double-blind submission accidentally includes author GitHub URL, institutional IRB name, or acknowledgments.
- **Artifact / Code Promise Gap**: Paper promises "code will be released upon acceptance" without cleaning dependencies or data-licensing constraints.

## Personas
- **Overworked Area Chair / Editor**: Reads reviews + rebuttal summary in 5 minutes; decides accept/reject on clarity of resolved blockers.
- **Hostile Reviewer #2**: Actively looks for missing baselines, leaky splits, overstated claims, and unaddressed limitations.
- **Reproducibility Auditor**: Tries to re-run the pipeline or recalculate Table 2 numbers purely from Methods + Appendix text.
- **Adjacent-Field Reader**: Needs clear notation definitions and motivation before diving into formal equations.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
