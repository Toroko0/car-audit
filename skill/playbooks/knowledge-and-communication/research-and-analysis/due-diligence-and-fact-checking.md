---
id: knowledge-and-communication/research-and-analysis/due-diligence-and-fact-checking
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: [due-diligence, fact-checking, verification, provenance, risk-audit]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
