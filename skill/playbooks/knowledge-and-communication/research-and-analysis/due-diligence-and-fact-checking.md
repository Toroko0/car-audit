---
id: knowledge-and-communication/research-and-analysis/due-diligence-and-fact-checking
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: [due-diligence, fact-checking, verification, provenance, risk-audit]
file_types: ["*.xlsx"]
---
# Domain Playbook: Due Diligence and Fact-Checking
*Covers: Vendor/investment/partner due diligence briefs, investigative fact-checking, claim-verification dossiers, and reputational/operational risk checks.*

## Map
- **Material Claim Ledger**: Extract every load-bearing factual, financial, technical, legal, and credential claim into a numbered table (`Claim -> Source Provided -> Independent Verification -> Status`).
- **Primary Source Traceability**: Trace statistics, quotes, licenses, and financial metrics back to original filings, raw datasets, official registries, or live demonstrations—never stop at pitch decks or press releases.
- **Adverse / Disconfirming Search**: Actively seek negative signals (litigation, customer churn, regulatory fines, expired certs, key-person departures, negative unit trends).
- **Confidence & Provenance Grading**: Label every finding (`Verified Primary / Corroborated Secondary / Unverified Assertion / Contradicted`).
- **Gap & Blocker Escalation**: Distinguish "not yet checked (open item)" from "checked and cleared" so unverified assumptions never silently pass as verified.

## Simulate
1. **Claim-to-Primary Ratio Audit**: Count total material assertions in the dossier vs. claims backed by independent primary records (`Verified_Primary / Total_Material`). Flag diligence reports with `< 80%` primary verification on core financial, technical, or compliance claims as incomplete.
2. **Denominator & Definition Consistency Check**: Re-calculate reported ratios ("99.9% uptime", "120% NRR", "50k active users", "0 incidents") from raw inputs if available; verify whether "active" means daily logged-in vs. historical signups or "uptime" excludes scheduled maintenance.
3. **Hostile "What If They Lied or Cherry-Picked?" Probe**: Pick the 3 strongest claims in the target's materials and design a 15-minute disconfirming check (e.g., check archive snapshots, registry filings, reference back-channels outside their curated referral list, live unscripted demo).
4. **Timeline & Arithmetic Reconciliation**: Cross-check incorporation dates, executive tenure claims, customer counts, and revenue growth across decks, resumes, and public records; flag `> 10%` unexplained discrepancies.
5. **Silent-Omission Scan**: Check what standard diligence artifacts are suspiciously missing (audited financials, SOC2 bridge letter, customer cohort retention, IP assignment agreements) despite glossy surface narratives.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Circular Self-Citation | Cites vendor's own blog/deck as proof of vendor claim | Zero independent verification; echoes marketing fiction |
| Curated-Reference Echo | Calls only the 3 friendly references handed over | Misses real churn, support failures, and delivery delays |
| "Checked" Without Artifact | Report says "Security looks good" with no scope/date | Hides unverified blind spots; fails post-incident audit |
| Conflating Absence With Clearance | "No issues found" after 10-min surface Google search | Treats lack of search depth as affirmative proof of safety |
| Unreconciled Metric Definitions | Accepts "ARR" that includes one-time setup fees | Overvalues recurring health by 20-50% |
| Fabricated / Stale Citation | Links or cites secondary summary without opening source | Carries hallucinated or outdated numbers into final decision |

## Edge Cases
- **Outdated Snapshot / Expired Credential**: Compliance certificate (ISO/SOC2/license) was valid 14 months ago or covers only a narrow legacy subsidiary, not the product being bought.
- **Related-Party / Conflict-of-Interest Revenue**: Reported growth or glowing customer logos come from sister companies, investors, or bartered swaps.
- **Demo-vs-Production Gap**: Impressive live walkthrough runs on curated local mocks or manual human-in-the-loop "Wizard of Oz" ops instead of automated production code.
- **Jurisdiction / Name Collision**: Negative news or registry record belongs to a similarly named entity in another state/country; requires exact registration ID match to avoid false accusation.

## Personas
- **Hostile Investigative Auditor**: Assumes every unverified pitch claim is exaggerated or defined creatively until primary documents prove it.
- **Deal Sponsor Under Time Pressure**: Tempted to waive missing diligence items to hit a Friday closing deadline; needs explicit risk sign-off list.
- **Compliance / Legal Reviewer**: Checks defamation safety, factual precision, date scoping, and distinction between verified fact and allegation.
- **Post-Mortem Reader 1 Year Later**: Audits exactly what was verified vs. skipped before signing the deal.

## Line-Level & Implementation Checks
- **Claim-to-Primary-Source Mapping**: Every row in the Material Claim Ledger must specify a primary record (filing, registry ID, raw dataset, live demo log) and status (`Verified Primary / Corroborated Secondary / Unverified Assertion / Contradicted`)—never leave status blank or cite only a pitch deck.
- **Denominator & Definition Matching**: Check every headline metric (`99.9% uptime`, `120% NRR`, `50k MAU`, `ARR`) for an inline definition of numerator, denominator, exclusions, and measurement window.
- **Certificate & License Validity Dates**: Inspect SOC2/ISO/regulatory credential lines for exact issue date, expiration date, and covered entity/scope (catching expired certs or wrong subsidiary names).
- **Circular Citation Detection**: Flag any claim whose cited URL points back to the subject's own blog, press release, or marketing site rather than an independent third-party or registry source.
- **Open-Item vs. Cleared Distinction**: Verify unverified items are explicitly listed under `Open / Unverified Blockers` rather than omitted or phrased as `"no issues found"`.

## Verification Commands
- `lychee --no-progress *.md` — validates every registry, filing, and external evidence URL in the diligence dossier.
- `rg -n "Unverified|TBD|Pending|pitch deck|press release" *.md *.csv 2>/dev/null || true` — surfaces unverified assertions and weak secondary citations before sign-off.
- `python3 -c "import csv; r=list(csv.DictReader(open('claims.csv'))); print('Unverified:', sum(1 for x in r if x.get('status')!='Verified Primary'), '/', len(r))"` — quantifies primary-source verification coverage across the claim ledger.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Due Diligence Summaries Omitting Unresolved Open Risks**: Presenting diligence memos that smooth over unverified vendor claims or missing documentation creates false certainty during high-stakes approvals. Explicitly separate verified facts, inferred assumptions, and open unresolved questions with named owners and deadlines.
- **Due Diligence Secondary Source Citation Loop Error**: When conducting research due diligence, relying on secondary news reporting without tracing claims to primary court filings or SEC disclosures risks propagating unverified circular reporting errors; mandate primary source verification for key diligence facts.
- **Fact-Checking Chains Relying on Circular Secondary Citations**: Treating multiple blog posts or summaries that repeat the same figure as independent confirmation propagates fabricated or outdated statistics through circular citation chains. Trace every quantitative claim back to its primary dataset, filing, or original peer-reviewed publication before citing it.
- **Fact-Checking Quantitative Ratios Without Denominator Check**: Quoting alarming percentage-increase headlines without verifying the underlying baseline denominator exaggerates tiny absolute shifts into misleading trends. Always inspect both numerator and denominator counts alongside the time window before citing percentage changes.
- **Fact-Checking Accepting Circular Secondary Citations**: When due diligence treats multiple blog posts quoting the same unverified statistic as independent corroboration, circular citogenesis embeds false claims; trace every quantitative claim back to its primary dataset or filing.
- **Secondary-Source Citation Without Primary Verification**: Citing statistics from secondary summaries or press releases without tracing the primary filing, dataset, or specification propagates misquoted or outdated figures. Verify every load-bearing claim against its primary source.
- **Fact-Checking Unverified Secondary Source Citation Loop**: Citing secondary blog posts without verifying original primary source data perpetuates misinformation. Trace all cited claims to primary peer-reviewed papers or official government statistics.
- Quoting benchmark reports funded directly by a product vendor without noting the sponsorship obscures commercial bias during evaluations. Tag vendor-sponsored sources explicitly and seek independent corroboration.
- Calling only vendor-supplied glowing customer references hides implementation friction and support slowdowns experienced by typical buyers; speak with at least one unscripted peer user sourced independently before signing.
- Copying competitor price tiers from third-party comparison posts risks building strategy around outdated retired plans. Verify live official pricing pages with retrieval dates inside diligence memos.
- Accepting vendor-supplied metrics, uptime summaries, or customer logos at face value without primary-source verification lets selective cherry-picking obscure systemic risks. Cross-check key factual claims against independent filings, third-party benchmarks, or backchannel customer references.
- Counting multiple news articles citing the same secondary report as independent proof launders unverified estimates into accepted facts. Trace every headline claim back to its primary dataset or original study.
- Treating multiple blog posts repeating the same statistic as independent corroboration falls for circular citation loops; trace every quantitative claim back to its primary study, filing, or original dataset before citing it.
- Treating multiple blog posts or slide decks repeating the same statistic as independent corroboration creates false confidence when all trace back to one unverified press release. Trace key quantitative claims back to the originating primary dataset, methodology, or peer-reviewed paper before citing them.
- Relying on cropped social-media screenshots of articles or charts as verification accepts out-of-context quotes and altered axes at face value. Locate the original primary link, full document date, and surrounding paragraph before treating any excerpt as verified evidence.
- Record original publication and last-updated dates for every technical benchmark, pricing tier, or regulatory claim cited inside briefings. Fast-moving software docs and laws change frequently, turning undated citations misleading.
- Verify raw chart units, percentage-point versus relative percent phrasing, and population denominators before echoing headline statistics inside reports. Confusing absolute points with relative percentages inflates claims dramatically.
- Trace every material statistic back to its primary dataset, official filing, or original study rather than citing secondary blogs that reference each other. Circular summaries preserve stale or misquoted numbers across entire research reports.
- When review trackers treat empty status cells as acceptable by default, skipped background or claim checks silently pass through to final executive briefs. Require explicit tri-state values such as verified, flagged, or unverified so missing evidence blocks sign-off.
- Accepting a parent company's regional audit report as proof of compliance for a separate operating jurisdiction misses gaps in local data handling and statutory licensing. Verify the exact legal entity name, geographic scope, and expiry date on every primary certificate before clearing a vendor.
- Relying on compliance or financial verification checks captured weeks before final contract execution misses interim liens, revoked certifications, or material filings posted during the closing gap. Schedule a lightweight delta refresh within 72 hours of final signature.
- Aggregating pre-rounded line items from summary tables at scale boundaries introduces material total discrepancies during valuation checks. Pull unrounded base figures from primary ledgers before computing ratios or subtotals, and reconcile rounded display totals explicitly.
- When a verification brief compares one source reported on a calendar year against another using a shifted fiscal year or trailing twelve-month window, seasonal peaks create false growth or decline claims; align every metric to identical start and end dates before drawing conclusions.
- Citing live policy pages without recording access dates lets later edits invalidate signed-off due-diligence conclusions. Save a dated archival copy and note the exact revision date for every critical external claim.
- Pulling only the headline summary from an annual report silently misses subsequent amended filings or restated prior-period figures. Always verify amendment dates, read footnote disclosures for revisions, and record the exact filing timestamp checked.
- Citing a headline point estimate without reporting its confidence interval conceals effects that cross the zero-difference boundary and remain statistically inconclusive. Always report interval bounds alongside point estimates and verify whether the null value lies inside the interval.
- When diligence checks verify only a vendor's flagship product certifications without confirming whether the specific sub-processor or acquired subsidiary handling your data is inside scope, compliance gaps slip through unnoticed; map every data flow hop to its own named entity and active certificate boundary.
