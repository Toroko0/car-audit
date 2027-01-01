---
id: business-and-finance/legal-and-risk/ma-due-diligence-and-exit-readiness
pillar: business-and-finance
subdomain: legal-and-risk
tags: ["mergers-acquisitions", "due-diligence", "change-of-control", "escrow", "exit-readiness"]
file_types: ["*.md", "*.docx", "*.xlsx", "*diligence*", "*loi*", "*merger*", "*acquisition*"]
---
# Domain Playbook: M&A Due Diligence & Exit Readiness

*Covers: Sell-side/buy-side M&A readiness, LOI binding vs. non-binding traps, change-of-control contract consents, earn-out definitions, working-capital pegs, indemnification escrows, and post-close integration risks (not formal legal advice; engage M&A counsel and tax advisors).*

## Map
- Inventory material customer, vendor, lease, and debt contracts with explicit flags for change-of-control (`CoC`), assignment consent, exclusivity, and most-favored-nation (`MFN`) clauses.
- Map corporate cleanliness: charter amendments, cap table tie-out, executed IP assignments back to Commit #1, tax filings across all nexus jurisdictions, and pending/threatened claims.
- Catalog deal-structure economics: purchase price, cash vs. stock mix, net working capital (`NWC`) peg, earn-out metrics/controls, rollover equity, and escrow/holdback percentages.
- Document key-person retention agreements, non-solicits, data-room access tiers, and Day-1 post-close operational dependencies.

## Simulate
1. **Change-of-Control Consent Walk-Away**:
   - Simulate a top-3 enterprise customer representing 30% of ARR exercising a termination-on-change-of-control clause unless granted a 20% discount during deal signing. Without early consent mapping, closing stalls or valuation drops.
2. **Manipulated Earn-Out Accounting Dispute**:
   - Model an earn-out tied to "EBITDA" or "product revenue" after the buyer allocates shared corporate overhead, sunsets sales commissions, or bundles the product inside a discounted suite. Ambiguous definitions turn promised upside into zero payout.
3. **Working-Capital Peg Surprise at Close**:
   - Trace deferred revenue, annual prepays, and accrued bonuses in the closing balance sheet against the negotiated NWC target. Misclassifying SaaS deferred revenue or timing customer collections shifts hundreds of thousands off the purchase price.
4. **Data-Room Leak to Direct Competitor**:
   - Simulate a strategic buyer who is also a competitor pulling granular customer names, churn cohorts, and unit pricing during diligence before walking away. Without staged "clean-team" redaction, core trade secrets leave the building.

## Line-Level & Implementation Checks
- **Binding vs. Non-Binding LOI Split**: Verify the Letter of Intent clearly separates non-binding valuation terms from binding clauses (exclusivity/no-shop duration, confidentiality, break fees, governing law, and cost allocation).
- **Earn-Out Measurement & Protective Covenants**: Confirm any earn-out specifies GAAP/accounting basis, buyer-overhead exclusions, dedicated sales/funding floors, and explicit dispute-arbitration mechanics.
- **Indemnification Cap, Basket & Survival**: Check general indemnity caps, deductible vs. tipping baskets, fundamental-rep carve-outs (IP, taxes, title), and escrow release schedules match market risk transfer.
- **IP & Open-Source Chain Verification**: Audit that every founder, employee, and pre-incorporation contractor signed present-tense IP assignments (`hereby assigns`) and that copyleft/OSS obligations are disclosed before signing reps and warranties.

## Verification Commands
```bash
# Scan deal docs, LOIs, or diligence checklists for unflagged CoC clauses, ambiguous earn-outs, or TBD caps
rg -ni "(TBD|TODO|change of control|earn.?out|most favored|exclusiv|no.?shop|escrow|working capital peg|uncapped)" *diligence* *loi* *merger* *acquisition* *.md 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Unflagged Change-of-Control Traps** | Top contracts prohibit assignment without prior consent | Closing delayed or buyers demand heavy price chips |
| **Vague Earn-Out Formulas** | Payout tied to buyer-controlled "net profit" or "synergies" | Post-close overhead allocations wipe out seller payout |
| **Raw Competitor Data-Room Access** | Unredacted customer lists shared before signed definitive | Failed buyer walks away armed with pricing & pipeline intel |
| **Unreconciled Cap Table / Option Gaps** | Informal advisor promises or missing 409A/board consents | Re-pricing escrow or litigation halts closing wire |
| **Silent Working-Capital Peg Drift** | Ignoring deferred revenue or seasonality in NWC target | Unexpected dollar-for-dollar closing price reduction |
| **Missing Tax & Nexus Clean-Up** | Multi-state sales tax or payroll filings skipped pre-deal | Large special tax escrow holds back proceeds for years |

## Edge Cases
- **Founder Vesting Reset Under Buyer Rollover**: Acquirers often require existing vested founders to re-vest a portion of closing proceeds ("holdback/reverse vesting"); if "Good Reason" or change-of-control acceleration isn't explicitly drafted, post-close role changes forfeit earned equity.
- **Stranded SaaS / Cloud Contracts on Carve-Outs**: In an asset purchase or division carve-out, enterprise cloud commits and shared identity providers tied to the parent entity cannot transfer cleanly without transitional services agreements (`TSA`) and migration timelines.
- **Expired Exclusivity Drift During Diligence**: Buyers sometimes slow-roll confirmatory diligence past the LOI exclusivity window while retaining no-shop leverage informally; enforce hard milestone dates and explicit exclusivity sunset triggers.
- **Representations & Warranties Insurance (RWI) Exclusions**: Even with RWI purchased, known diligence findings (e.g., missing contractor IP, unfiled sales tax, open privacy complaints) are explicitly excluded and fall back onto seller escrow.

## Personas
- **Founder / Sell-Side Executive**: Protects headline valuation, limits post-close escrow/indemnity exposure, and keeps earn-outs achievable.
- **Buy-Side Corp Dev / Diligence Lead**: Hunts for hidden liabilities, customer concentration, IP gaps, and realistic NWC/integration costs.
- **M&A Counsel / Tax Advisor**: Validates reps & warranties, CoC consents, tax structuring (asset vs. stock), and regulatory filing clocks.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When top customer or key supplier contracts contain change-of-control or anti-assignment clauses discovered only weeks before closing, counterparties gain hold-up leverage and delay or re-price the transaction; audit and classify every material contract for assignment consent rules before entering exclusivity.
- When an earn-out depends on post-close EBITDA, margin, or bundled revenue without explicit accounting covenants and buyer-overhead exclusions, routine corporate re-allocations erase the seller's contingent payout; anchor earn-outs to verifiable standalone revenue or fixed-formula metrics with dispute arbitration rules.
- When unredacted customer rosters, churn cohorts, and unit pricing are uploaded to a shared data room accessible to a strategic competitor before definitive agreements sign, a broken deal leaks core commercial secrets; stage sensitive files behind clean-team NDAs and anonymize customer names until late-stage confirmatory diligence.
- When closing net-working-capital pegs omit seasonal fluctuations or SaaS deferred-revenue conventions, routine balance-sheet movements trigger unexpected dollar-for-dollar purchase-price reductions at closing; define exact included and excluded accounts with an illustrative sample closing calculation attached to the purchase agreement.
- When sellers buy Representations & Warranties Insurance (RWI) assuming it eliminates indemnity risk while overlooking exclusions for known diligence findings, unresolved contractor IP gaps or open tax/privacy notices fall straight back onto seller escrow; close or escrow-ringfence known exceptions before policy binding rather than relying on RWI coverage.
