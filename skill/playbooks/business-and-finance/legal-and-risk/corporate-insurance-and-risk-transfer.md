---
id: business-and-finance/legal-and-risk/corporate-insurance-and-risk-transfer
pillar: business-and-finance
subdomain: legal-and-risk
tags: ["insurance", "risk-transfer", "cyber-insurance", "d-and-o", "indemnity"]
file_types: ["*.md", "*.pdf", "*.txt", "*insurance*", "*coi*", "*policy*", "*endorsement*"]
---
# Domain Playbook: Corporate Insurance & Risk Transfer

*Covers: Commercial insurance program audits (D&O, Tech E&O, Cyber, General Liability, Workers' Comp, Key Person), policy exclusion traps, claims-made retroactive dates and tail coverage, sublimits, additional-insured endorsements, notice-of-circumstance deadlines, and contract indemnity-vs-coverage alignment.*

## Map
- List every active policy line, carrier rating, policy period, aggregate vs. per-claim limit, retention/deductible, sublimit, and claims-made retroactive date in one master schedule.
- Map customer and lease contract requirements (minimum limits, additional-insured endorsements, waiver of subrogation, primary-and-non-contributory wording) directly against bound policy endorsements.
- Document underwriting application representations (MFA enforcement, backup immutability, EDR coverage, contractor classification) so operational changes do not inadvertently void coverage.
- Record notice-of-claim and notice-of-circumstance deadlines, broker escalation contacts, and incident-response panel vendors (forensic/legal) mandated by cyber or E&O carriers.

## Simulate
1. **Ransomware / Cyber Claim Coverage Check**:
   - Walk through an incident where attackers exfiltrate data via a third-party SaaS vendor while MFA was temporarily bypassed on one admin account. Verify whether the cyber policy covers vendor-borne breaches, social engineering, extortion, and whether non-approved forensic vendors forfeit reimbursement.
2. **Retroactive-Date Gap on Carrier Switch**:
   - Simulate switching Tech E&O or D&O carriers at renewal and getting a claim 4 months later for work delivered 18 months ago. Confirm the new policy's retroactive date reaches back to the original "prior acts" date (or tail/ERP coverage is purchased).
3. **Contract Indemnity Exceeds Policy Limit**:
   - Test a customer demand letter seeking $10M for an IP or data-breach indemnity under an enterprise MSA that carved out data claims from the liability cap, while Tech E&O/Cyber only carries a $2M sublimit.
4. **M&A / Wind-Down Tail Expiration**:
   - Assume the company is acquired or winds down operations. Confirm multi-year tail ("run-off") coverage is budgeted and bound for D&O and E&O before closing so post-close claims against former directors remain covered.

## Line-Level & Implementation Checks
- **COI vs. Endorsement Parity**: Verify that Certificates of Insurance (COIs) are backed by actual policy endorsements; a COI alone is informational and does not grant coverage or additional-insured rights.
- **Sublimit & Exclusion Audit**: Check cyber and E&O policies for restrictive sublimits on social engineering/wire fraud, ransomware, regulatory fines, war/state-sponsored exclusions, and breach-of-contract carve-outs.
- **Underwriting Warranty Drift**: Confirm security controls attested in the insurance application (e.g., phishing-resistant MFA, offline backups, patch SLAs) remain continuously enforced and logged across subsidiaries.
- **Pre-Approved Breach Panel Lock**: Verify the incident-response runbook names the carrier's pre-approved breach coach and forensics firm, because engaging unapproved external counsel first can void claim reimbursement.

## Verification Commands
```bash
# Scan insurance summaries or contracts for missing endorsements, gaps, or unmapped exclusions
rg -ni "(TBD|TODO|sublimit|retroactive|tail|run-off|prior acts|exclusion|breach coach|non-contributory|COI)" *insurance* *coi* *policy* *endorsement* *.md *.txt 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **COI treated as binding contract** | Vendor or landlord accepts a broker COI without checking endorsements | Claim denied because actual policy lacks additional-insured or waiver wording |
| **Retroactive date reset at renewal** | Finance switches carriers for lower premium and accepts "inception-only" retro date | Claims arising from prior years' work fall into an uninsured coverage gap |
| **Calling unapproved incident vendors** | Security team hires favorite forensics firm immediately during a breach | Cyber carrier denies reimbursement for violating panel-vendor consent rules |
| **Stale underwriting security claims** | Application attested "100% MFA + EDR" while a legacy VPN lacked MFA | Carrier rescinds or denies cyber claim for material misrepresentation |
| **Uncapped contract vs. sublimited policy** | Enterprise MSA sets super-cap or uncapped indemnity for privacy/IP | Single dispute exceeds policy sublimit and drains operating cash |
| **Missed notice-of-circumstance window** | Team delays notifying carrier about a threatened dispute until lawsuit arrives | Late-notice defense voids coverage on a claims-made policy |

## Edge Cases
- **Silent-Cyber & Bodily-Injury Exclusions**: Relying on General Liability for software-caused downtime or hardware injury often triggers technology/cyber exclusions; verify explicit Tech E&O and cyber coverage bridges any gap.
- **Named-Entity & Acquired-Subsidiary Omission**: New LLCs, international subsidiaries, or acquired products formed mid-policy year are frequently excluded automatically unless reported and endorsed within 30–90 days.
- **Defense-Inside-Limits Erosion**: A "$2M aggregate" policy with defense costs inside the limits shrinks rapidly once outside counsel bills start, leaving far less than $2M available to settle or satisfy a judgment.
- **Insured-vs-Insured Exclusions**: Broad insured-vs-insured language in D&O policies can bar coverage if a departing co-founder, shareholder, or minority director sues the board, unless explicit carve-backs are negotiated.

## Personas
- **General Counsel / Risk Officer**: Aligns customer contract liability caps, indemnities, and statutory obligations with actual policy wording and endorsements.
- **CFO / Insurance Broker**: Optimizes total cost of risk across retentions, limits, panel quality, and renewal continuity without sacrificing prior-acts protection.
- **Security / Incident Commander**: Preserves insurability by maintaining attested security controls and notifying the carrier's breach coach on hour one of an incident.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When a company switches claims-made Tech E&O or D&O carriers to cut renewal premiums and accepts a reset retroactive date, all prior-years' client work silently loses coverage; confirm continuity of the original retroactive date or bind tail coverage before cancelling the expiring policy.
- When an incident response team retains its own outside counsel or forensics firm before notifying the cyber carrier, the insurer can deny reimbursement for violating pre-approved panel consent clauses; embed the carrier hotline and breach-coach contact directly at the top of the incident runbook.
- When a startup forms a foreign subsidiary or closes an acquisition mid-policy year without notifying its broker within the automatic-coverage window, claims arising from the new entity are excluded; add an insurance endorsement step to every entity-formation and M&A closing checklist.
- When sales signs enterprise MSAs with elevated privacy or IP indemnity caps while cyber/E&O policies enforce lower sublimits and defense-inside-limits erosion, one dispute wipes out operating cash; maintain a deal-desk matrix mapping maximum contract exposure directly to verified policy sublimits.
- When organizations rely on standard General Liability or broad cyber policies without verifying software/service exclusions, silent-cyber carve-outs and ransomware sublimits leave major outage or breach costs uninsured; request written broker gap-analysis endorsements matching actual tech delivery and incident scenarios before binding.
