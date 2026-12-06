---
id: knowledge-and-communication/research-and-analysis/literature-reviews-and-evidence
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: [literature-review, evidence-synthesis, systematic-review, bias, meta-analysis]
---
# Domain Playbook: Literature Reviews and Evidence
*Covers: Systematic/scoping reviews, evidence hierarchies, search strings, and methodological quality appraisals.*

## Map
- **PICO / Scoping Question & Inclusion Rules**: Define explicit Population, Intervention/Exposure, Comparator, Outcome, date bounds, and exclusion criteria upfront.
- **Reproducible Search Strategy**: Document exact databases, Boolean queries, gray-literature/preprint handling, and snowballing rules so another analyst can replicate counts.
- **Evidence Hierarchy & Risk-of-Bias Grading**: Separate randomized/experimental studies, longitudinal cohorts, cross-sectional surveys, case reports, and opinion essays; score study quality explicitly.
- **Synthesis Over Summary**: Organize findings by theme, mechanism, effect direction, and heterogeneity rather than writing "Author A found X; Author B found Y" book reports.
- **Publication & Null-Result Bias Check**: Account for file-drawer bias, industry sponsorship, small-study effects, and contradictory evidence.

## Simulate
1. **Screening Throughput & Time Math**:
   - Estimate screening time (`~30-45 sec/abstract`, `~15-25 min/full-text` extraction). For `1,200` initial hits with `15%` full-text pass (`180` papers), compute `15h` abstract + `60h` full-text extraction = `75h`. Flag single-week timelines claiming systematic coverage of `2,000+` papers.
2. **PRISMA / Funnel Flow Reconciliation**: Verify `Identified - Duplicates - Excluded_TitleAbstract - Excluded_FullText == Included_Studies`. Any arithmetic mismatch invalidates the review's completeness claim.
3. **Hostile "Cherry-Picking" Test**: Search for well-known contradictory findings or null trials in the domain; check whether the inclusion/date rule unfairly excluded disconfirming evidence without justification.
4. **Effect Size vs. Vote-Counting Audit**: Flag syntheses that simply count "7 studies positive, 3 negative" without weighting sample sizes (`n=18` vs `n=14,000`), effect magnitudes, or confidence intervals.
5. **Citation-Chain Verification**: Spot-check 5 load-bearing claims back to primary empirical papers to catch "citation telephone" (where Paper C cites Paper B claiming a result Paper A never actually measured).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Chronological Book Report | 20 paragraphs of "Smith (2021) did X..." | Zero synthesis; reader cannot see consensus or gaps |
| Vote-Counting Fallacy | Treats three `n=15` pilots equal to one `n=5,000` RCT | Overstates weak noisy signals as established fact |
| Citation Telephone | Cites secondary review without checking primary source | Perpetuates misquoted numbers or reversed findings |
| Single-Database Blindness | Searches only Google Scholar top 20 results | Systematic coverage bias; misses negative/niche studies |
| Unweighted Sponsorship Bias | Treats vendor-funded whitepapers as neutral trials | Distorts risk-benefit conclusion |
| Missing Heterogeneity Analysis | Averages incompatible populations or outcome scales | Masks subgroups where effect reverses or vanishes |

## Edge Cases
- **Duplicate Cohort Double-Counting**: Two papers publish different follow-up analyses on the exact same trial/dataset and get counted as independent replications.
- **Fast-Moving Preprint Domain**: Preprints (`medRxiv`, `arXiv`) dominate recent 12 months; review fails to tag peer-reviewed vs. non-peer-reviewed status separately.
- **Language / Geographic Bias**: English-only filter silently drops major empirical evidence in region-specific policy or clinical domains.
- **Shifting Definitions Across Decades**: Study from 2005 and study from 2024 measure the same label ("burnout", "precision") using incompatible instruments.

## Personas
- **Methodological Method-Hawk**: Audits Boolean queries, PRISMA arithmetic, dual-screening agreement, and risk-of-bias scoring.
- **Contrarian Practitioner**: Looks immediately for excluded negative studies and real-world boundary conditions.
- **Policy / Clinical Decision-Maker**: Needs a 1-page GRADE-style Evidence Summary Table (`Certainty: High/Mod/Low/Very Low`) before acting.
- **Primary-Source Fact-Checker**: Traces bold headline statistics straight back to the original Methods table.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
