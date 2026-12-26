---
id: knowledge-and-communication/education-and-academia/grant-applications-and-fellowships
pillar: knowledge-and-communication
subdomain: education-and-academia
tags: [grants, fellowships, funding-proposals, specific-aims, research-budget]
file_types: ["*.tex", "*.xlsx"]
---
# Domain Playbook: Grant Applications and Fellowships
*Covers: NSF/NIH/ERC-style research grants, graduate/postdoc fellowships, foundation RFPs, specific aims pages, and budget justifications.*

## Map
- **Funder Fit & Program Officer Alignment**: Verify topic, career stage, eligibility, cost caps, and review criteria (e.g., Intellectual Merit + Broader Impacts, or Significance/Innovation/Approach) match the exact call.
- **Specific Aims Funnel**: Trace `Known Gap -> Critical Need -> Central Hypothesis -> 2-3 Independent Aims -> Expected Payoff`.
- **Aim Independence Test**: Confirm Aim 2 and Aim 3 do not collapse if Aim 1 fails or yields an unexpected result; include explicit Pitfalls & Alternative Strategies.
- **Preliminary Data & Feasibility Proof**: Pair every high-risk step with pilot data, power calculations, collaborator letters, or existing infrastructure proof.
- **Budget & Timeline Reconciliation**: Cross-check personnel FTEs, indirect/F&A rates, equipment caps, participant payments, and subaward quotes against the narrative timeline.

## Simulate
1. **Specific Aims 3-Minute Reviewer Skim**: Read ONLY Page 1 (Specific Aims / Executive Summary). A tired study-section reviewer decides `70%+` of enthusiasm here; verify the gap, hypothesis, aims, and impact are crystal clear without flipping pages.
2. **Aim-Failure Resilience Test**: Delete Aim 1's primary hypothesis outcome. Verify Aims 2 and 3 still produce publishable knowledge or have explicit branching paths ("If X is not observed, we will test Y...").
3. **Budget-to-FTE & Cap Math**:
   - Check `Salary * FTE * Fringe + Supplies + Travel + Indirects <= Annual_Cap` and total `<= Award_Ceiling`.
   - Verify no unallowable costs (equipment over cap, unapproved food, missing fringe or indirect base exclusions) and verify every budget line appears in the narrative workplan.
4. **Statistical Power & Sample Realism**: Check `Required_N` against historical recruitment/throughput rates (`Available_Pool * Consent_Rate * Retention_Rate >= Required_N`). Flag 95%-recruitment optimism (`use <= 50-65%`).
5. **Submission Runway Countdown**: Subtract `-14 days` internal Sponsored Programs/OSP budget freeze, `-7 days` co-I/letter lock, `-3 days` portal validation (`0-error` PDF assembly). Flag drafts finishing on sponsor deadline week.

## Line-Level & Implementation Checks
- **Budget Arithmetic & Cap Compliance**: Verify `Salary * FTE * Fringe + Supplies + Travel + Indirects` matches annual and total award caps, and excludes unallowable indirect-base items (e.g., equipment/tuition where excluded).
- **Narrative-to-Budget FTE Parity**: Confirm every named role, person-month, and equipment item in the budget justification matches the personnel and timeline described in the Research Strategy.
- **Aim Branching & Pitfall Anchors**: Check that Aims 2 and 3 include explicit "Pitfalls & Alternative Strategies" paragraphs and do not require Aim 1's primary hypothesis to succeed.
- **Formatting & Page-Limit Compliance**: Inspect compiled PDF for exact sponsor page limits, font size (`>= 11pt`), line density, and `>= 0.5in` margins to prevent automated desk rejection.
- **Compliance & Human-Subjects Triggers**: Verify IRB/IACUC/biosafety status, data-sharing plan, and inclusion/exclusion enrollment tables are present whenever human/clinical/animal data is referenced.
- **Runway & Letter Freeze Dates**: Confirm internal milestones lock OSP budget (`-14d`), collaborator letters (`-7d`), and final portal PDF validation (`-3d`).

## Verification Commands
```bash
# 1. Verify budget CSV line-item totals against annual and award caps
python3 -c "import csv; rows=list(csv.DictReader(open('budget.csv'))); total=sum(float(r['direct'])+float(r['indirect']) for r in rows); print('Total:', total); assert total<=250000"

# 2. Check compiled PDF page count and embedded fonts
pdfinfo proposal.pdf | rg "Pages:" && pdffonts proposal.pdf 2>/dev/null || true

# 3. Scan narrative and justification for placeholders or unlinked figures
rg -n -i "TBD 2>/dev/null |TODO|INSERT|\[ref\]|\[letter\]|\?\?" *.tex *.md || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Dependent Aim Dominoes | Aim 2 literally cannot run unless Aim 1 succeeds | Reviewers score feasibility fatal flaw ("fishing expedition") |
| Missing Pitfalls & Alternatives | Approach reads like guaranteed perfection | Signals naivete; reviewers invent worst-case failures for you |
| Narrative-Budget Mismatch | Narrative promises 2 postdocs, budget funds 1 grad student | Administrative rejection or severe feasibility score cut |
| Buried Significance | 2 pages of dense technique before stating why it matters | Tired non-specialist panelist misses the big picture |
| Missing Broader Impacts Metrics | "We will mentor undergrads and post results online" | Scores poorly against NSF-style concrete outreach rubrics |
| Last-Minute OSP / Letter Scramble | Collaborator letters requested 48 hours before portal close | Missing institutional sign-off leads to desk rejection |

## Edge Cases
- **Resubmission Without Addressing Critique**: Resubmitted proposal repeats prior aims without an explicit point-by-point Introduction addressing every primary reviewer concern.
- **Margin / Font / Page-Limit Violation**: 10.5pt font or `0.45in` margins triggers automated desk rejection before scientific review.
- **Human Subjects / Dual-Use / Biosafety Trigger**: Proposal uses clinical data or sensitive cohorts without mentioning IRB status, data de-identification, or inclusion plans.
- **Overambitious 3-Year Scope**: Proposes 5 years of wet-lab/fieldwork inside a 2-year fellowship budget without modular phase boundaries.

## Personas
- **Exhausted Primary Reviewer (10th Grant Tonight)**: Reads Specific Aims + bold headings + figures; needs effortless clarity and zero jargon overload.
- **Secondary Methods Hawk**: Audits power calculations, controls, confounders, blinding, and alternative hypotheses.
- **Sponsored Research / Compliance Officer**: Rejects proposals for fringe rate errors, missing subaward commitments, or page-limit violations.
- **Funder Program Officer**: Evaluates portfolio fit, novelty vs. incrementalism, and credible career/impact return.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Target internal grant portal upload completion at least 48 hours before the statutory sponsor deadline to clear hidden PDF formatting, margin, or biosketch validation rejections. Final-hour traffic surges leave zero room to repair rejected attachments.
- Exporting research grants without checking sponsor font, margin, and page caps risks administrative rejection without reading scientific merit. Run a compliance format check 48 hours before portal cutoff.
- Confirm exact sponsor indirect-cost overhead caps and allowable direct-expense rules with sponsored-projects offices at least two weeks before submission. Misstated overhead percentages force last-minute budget rework before sign-off.
- Requesting institutional support and co-PI commitment letters days before portal closure risks disqualification when signers are traveling. Set internal draft deadlines two full weeks ahead of sponsor cutoff.
- Submitting modern research proposals without naming storage formats, retention duration, and public repository targets triggers compliance holds. Draft the data management plan alongside study methods upfront.
- Assuming a grant deadline reflects local time instead of the funder portal timezone risks locking out final PDF uploads and co-investigator approvals. Freeze final drafts 24 hours before the stated UTC or sponsor-local cutoff and verify receipt confirmation.
