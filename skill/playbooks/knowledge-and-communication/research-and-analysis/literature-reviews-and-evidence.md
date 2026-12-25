---
id: knowledge-and-communication/research-and-analysis/literature-reviews-and-evidence
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: [literature-review, evidence-synthesis, systematic-review, bias, meta-analysis]
file_types: ["*.tex", "*.bib"]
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

## Line-Level & Implementation Checks
- **PRISMA Funnel Arithmetic**: Verify `Identified - Duplicates - Excluded_TitleAbstract - Excluded_FullText == Included_Studies` across the text, flow diagram, and extraction CSV; zero silent mismatches allowed.
- **Boolean Query & Date-Bound Reproducibility**: Check that every database search string records exact platform syntax, field tags, date range (`YYYY-MM-DD`), and raw hit count.
- **BibTeX / Citation Key Integrity**: Verify every inline citation (`[@key]` or `\cite{key}`) resolves to a complete entry in `*.bib` with DOI/URL, year, and peer-reviewed vs. preprint status tagged.
- **Sample Size & Effect Direction Precision**: Confirm synthesis tables report `n`, study design (`RCT / Cohort / Cross-sectional`), effect size + CI, and funding source rather than bare `"positive/negative"` vote counts.
- **Duplicate Cohort Deduplication**: Check included study IDs and trial registry numbers (`NCT...`) to ensure multiple follow-up papers from the same cohort are grouped, not double-counted.

## Verification Commands
- `python3 -c "import csv; r=list(csv.DictReader(open('extraction.csv'))); print('Rows:', len(r), 'Missing DOI:', sum(1 for x in r if not x.get('doi')))"` — checks extraction table completeness and missing DOIs.
- `rg -n "preprint|arXiv|medRxiv|bioRxiv" *.md *.bib 2>/dev/null || true` — ensures non-peer-reviewed preprints are explicitly tagged in synthesis tables.
- `lychee --no-progress *.md` — verifies all DOI and reference URLs resolve cleanly.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Literature Review Omitting Null and Contradictory Studies**: When a literature review cites only supportive papers without documenting search terms and null results, confirmation bias invalidates the synthesis; log inclusion criteria and explicitly report disconfirming evidence.
- **Literature Search Query Controlled Vocabulary Omission Bias**: Restricting literature search strings to titles and abstracts without controlled thesaurus terms or synonym expansions omits high-relevance studies using alternate terminology. Combine controlled mesh terms with title and abstract boolean queries.
- **Literature Reviews Skewed by Publication Bias**: Synthesizing only peer-reviewed positive findings while omitting pre-registered null results and preprints exaggerates true effect sizes. Query trial registries and grey literature to assess publication bias before concluding efficacy.
- **Systematic Literature Review Confirmation Bias**: Executing literature review searches using biased query terms excludes contradictory published evidence. Use Boolean search strings combining synonyms across multiple independent research databases.
- Document explicit search queries, inclusion criteria, and contradicting null studies inside every structured literature review. Selecting only confirmatory citations introduces publication bias that exaggerates intervention effectiveness.
- Inspect sample size, control group design, and exclusion criteria inside a study's methods section before citing headline abstract findings. Abstracts frequently overstate tentative correlations that methodology limits undercut.
- Compiling research summaries without documenting database queries, cutoff dates, and inclusion or exclusion rules prevents readers from judging completeness or detecting selection bias. Record search terms, date bounds, and screened paper counts inside a methods appendix.
- Mark unreviewed preprints distinctly from peer-reviewed journal publications inside evidence tables and briefs. Treating preliminary preprints as settled consensus risks building recommendations on later-revised claims.
- Synthesizing only dramatic positive headline papers omits failed replications and unpublished null studies, inflating perceived effect sizes across policy and product decisions. Search pre-registered trials, replication reports, and gray literature, and grade study quality explicitly in evidence tables.
- Citing study conclusions strictly from headline abstracts overlooks small convenience samples, funding ties, and null subgroup findings in the body text. Inspect methods and limitations before relying on key claims.
- Collecting sources ad hoc without pre-stated search terms, date bounds, and exclusion rules introduces selection bias toward favored hypotheses. Log screening criteria before synthesizing conclusions.
- Summarizing collected studies without saving exact database queries and date filters prevents updating the review cleanly later. Record search strings and inclusion counts in a concise appendix.
- Presenting unreviewed preprint findings with identical confidence as peer-reviewed meta-analyses overstates evidence reliability for high-stakes decisions. Label preprint status explicitly beside every citation.
- Searching only one indexing database or recent-year window omits seminal cross-disciplinary findings and null results; query at least two complementary indexes and chase both backward and forward citations on anchor papers.
- Reviewing only published winning case studies ignores the larger pool of silent failed attempts using identical tactics; include null results and postmortem failure analyses to avoid overstating tactic reliability.
- Pulling adoption percentages or pricing benchmarks from search snippets without opening the publication header mixes five-year-old reports with current market baselines. Record exact publication year and sample window beside every cited quantitative benchmark inside synthesis tables.
- Under tight deadline pressure, reviewers often extract findings solely from paper abstracts while skipping limitations sections, inflating confidence in weak or underpowered studies. Require full-text extraction of sample size, funding disclosures, and primary outcome caveats before citing a claim.
- Omitting an explicit language-scope decision defaults searches to English-indexed journals, silently excluding relevant regional studies and null results. State language inclusion criteria upfront and note potential geographic bias when translation is unavailable.
- Citing studies collected months earlier without re-verifying retraction notices or errata before final publication leaves invalidated findings embedded in the synthesis. Schedule a final bibliographic status check against primary indexing records right before freezing the review.
- Setting a literature review search end date equal to the manuscript draft date silently misses studies still queued in database indexing pipelines, creating an invisible 3-to-6-month evidence gap. Re-run the exact saved search strings shortly before final submission and explicitly log the database update cutoff date.
- Combining studies that report unstandardized raw scores with studies reporting adjusted relative ratios inside one summary table produces misleading magnitude comparisons. Stratify evidence synthesis by outcome metric type and note conversion assumptions explicitly.
- Synthesizing intervention studies drawn strictly from one regulatory region or demographic group yields invalid effect-size expectations elsewhere; record study jurisdiction and population baseline characteristics and downgrade transferability when generalizing across regions.
- When a review pools outcomes measured at weeks alongside trials followed for years, short-term spikes mask late attrition or delayed harms; stratify evidence synthesis by follow-up duration windows and report missing long-term data explicitly.
- When a multi-month evidence review freezes its citation list early and never re-verifies retraction notices before publication, later-retracted trials continue anchoring key recommendations. Re-run retraction and erratum checks across the full bibliography immediately prior to finalizing the synthesis.
- Leaving literature database filters on the default English-only setting silently excludes regional null results and primary field studies published in other languages. Explicitly document language criteria, search regional registries, and note potential language bias in limitations.
- Including both an interim report and a final follow-up paper from the same underlying cohort inflates effective sample size and falsely narrows pooled variance. Deduplicate included records by registry identifier, study site, and recruitment window before pooling results.
