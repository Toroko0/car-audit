---
id: knowledge-and-communication/research-and-analysis/policy-analysis-and-whitepapers
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: [policy-analysis, whitepapers, governance, cost-benefit, regulation]
file_types: ["*.mdx"]
---
# Domain Playbook: Policy Analysis and Whitepapers
*Covers: Public/corporate policy briefs, regulatory impact analyses, governance frameworks, and authoritative technical/industry whitepapers.*

## Map
- **Problem Scope & Root Mechanism**: Define the policy failure, distributional scope, and causal mechanism before proposing rules or mandates.
- **Options & Baseline Counterfactual**: Compare proposed interventions against the baseline (`no change`) and `>= 1` lower-burden alternative (disclosure, incentives, standards, enforcement).
- **Distributional & Equity Matrix**: Map costs, benefits, compliance burdens, and unintended spillovers across every affected stakeholder group (large incumbents vs. SMBs, vulnerable users, enforcers).
- **Enforcement & Implementation Reality**: Trace who enforces the rule, inspection/audit cost, administrative capacity, and measurable compliance triggers.
- **Evidence vs. Advocacy Separation**: Distinguish empirical findings from normative value judgments and commercial vendor interests (critical for whitepapers).

## Simulate
1. **Compliance & Enforcement Cost Math**:
   - Estimate `Total_Compliance_Cost = Affected_Entities * (Setup_Cost + Annual_Audit_Cost)` + `Agency_Admin_Budget`.
   - Flag policies whose enforcement requires `10x` existing inspector/reviewer headcount or imposes `$50k` fixed compliance tax that crushes small entrants while large incumbents absorb it easily.
2. **Goodhart & Workaround Gaming Simulation**: Walk through the policy as a rational self-interested actor trying to satisfy the letter of the rule while violating its spirit (splitting entities below threshold, gaming proxy KPIs, shifting harm to unregulated channels).
3. **2-Minute Policymaker Skim**: Read only Executive Summary, headings, and Recommendations table. Verify scope, fiscal/operational cost, target outcomes, and sunset/review trigger are clear in `<= 120s`.
4. **Whitepaper "Hidden Sales Pitch" Audit**: For industry whitepapers, check whether every argument conveniently points exclusively to the sponsor's proprietary product; require neutral methodology disclosure and fair treatment of alternatives to preserve credibility.
5. **Unintended Consequence Stress Test**: Trace second-order effects (e.g., strict liability cap increases defensive refusals; mandatory disclosure walls bury real signal under 40 pages of legalese).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Unfunded Enforcement Mandate | Requires audits/approvals with zero staffing or budget | Policy exists purely on paper; selective or zero enforcement |
| Regressive Fixed-Cost Burden | Identical heavy compliance rules for startups and giants | Entrenches monopolies and kills competition |
| Metric Gaming Blindness | Ties funding/penalties to single narrow proxy metric | Actors optimize metric while real-world outcome worsens |
| Stealth Marketing Whitepaper | Claims neutral research, reads like product brochure | Credible analysts and regulators discard it immediately |
| Missing Sunset / Review Clause | Permanent mandate built on fast-changing 2-year tech | Locks in obsolete technical standards within 24 months |
| Binary Compliance Cliff | Sharp penalty at `>= 50` employees or `$1M` revenue | Artificial bunching and stalled growth right below threshold |

## Edge Cases
- **Cross-Jurisdiction Conflict**: Proposed internal or public policy directly contradicts existing GDPR, HIPAA, antitrust, or labor statutes in one operating region.
- **Shadow Market / Displacement Effect**: Banning or over-restricting a high-demand activity pushes users into unregulated, higher-risk informal channels.
- **Vague Definitions ("Reasonable", "High-Risk")**: Undefined statutory/policy terms create litigation uncertainty or arbitrary enforcement.
- **Transition / Grandfathering Gap**: Immediate effective date with zero phase-in window breaks legacy systems and triggers emergency exemptions.

## Personas
- **Adversarial Compliance Lawyer**: Hunts for undefined terms, threshold loopholes, and conflicting statutory obligations.
- **Small-Operator / SMB Representative**: Tests whether fixed compliance overhead is survivable without a dedicated legal team.
- **Skeptical Fiscal Analyst**: Demands quantified cost-benefit ranges, counterfactual baselines, and administrative budget reality.
- **Cynical Regulator / Journalist**: Instantly spots sponsored whitepaper bias, selective citations, and cherry-picked denominators.

## Line-Level & Implementation Checks
- **Counterfactual Baseline Presence**: Check that the Options/Recommendations table includes a quantified `Status Quo / No Change` row alongside `>= 1` lower-burden alternative (disclosure, incentive, or phased standard).
- **Compliance Cost & Staffing Arithmetic**: Verify `Total_Compliance_Cost = Affected_Entities * (Setup + Annual_Audit)` and agency enforcement FTE estimates are internally consistent across prose and tables.
- **Undefined Threshold & Term Scan**: Flag vague legal/policy qualifiers (`"reasonable"`, `"high-risk"`, `"timely"`) or sharp binary cliffs (`>= 50 employees`) that lack explicit definitions or phase-in rules.
- **Sunset / Review Trigger Presence**: Confirm every proposed mandate or governance rule specifies an explicit review horizon (`e.g., 24 months`) and measurable success/sunset KPIs.
- **Sponsor Bias & Evidence Attribution**: In whitepapers, verify empirical statistics cite primary external sources rather than sponsor-commissioned surveys without methodology disclosure.

## Verification Commands
- `lychee --no-progress *.md *.mdx` — checks statutory, regulatory, and empirical reference links for broken URLs.
- `markdownlint *.md *.mdx` — verifies heading hierarchy, list formatting, and table structure.
- `rg -n "\b(reasonable|appropriate|high-risk|TBD|TODO)\b" *.md *.mdx 2>/dev/null || true` — flags undefined policy qualifiers and unresolved placeholders.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Reporting dramatic relative percentage increases without stating the underlying baseline event frequency exaggerates practical effect sizes and misleads policy makers. Always present absolute base rates alongside relative ratios in executive summaries and charts.
- Proposing regulatory or organizational policies without estimating enforcement staffing and transition compliance costs causes feasible-sounding ideas to stall on rollout; pair every recommendation with low, mid, and high cost bands.
- Emergency or pilot policies drafted without an explicit expiration date default to permanent enforcement even after the triggering condition ends. Embed a mandatory 12-month sunset review date and named owner in every policy template.
- Projecting policy enforcement costs linearly from a small pilot ignores queue congestion and reviewer scarcity at full population scale. Model step-function staffing thresholds and verify sensitivity at two times expected volume.
- Estimate administrative enforcement overhead, edge-case loopholes, and compliance burden alongside headline policy benefits. Idealized proposals stall immediately when real-world monitoring costs exceed available staffing.
- Enacting new compliance mandates without a transition window strands in-flight projects halfway between old and new standards. Specify a dated grandfathering period alongside measurable rollback criteria if operational disruption exceeds set thresholds.
- When policy briefs transplant one jurisdiction's statutory definitions or compliance thresholds directly into another region, enforcement assumptions fail silently under differing legal scopes. Map every core term, threshold, and exemption separately per target jurisdiction before recommending harmonization.
