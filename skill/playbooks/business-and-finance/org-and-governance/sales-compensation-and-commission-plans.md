---
id: business-and-finance/org-and-governance/sales-compensation-and-commission-plans
pillar: business-and-finance
subdomain: org-and-governance
tags: ["sales-comp", "commission-plans", "ote-quota", "accelerators", "clawbacks"]
file_types: ["*.md", "*.txt", "*.csv", "*comp*", "*commission*", "*quota*", "*spiff*"]
---
# Domain Playbook: Sales Compensation & Commission Plans

*Covers: OTE and base/variable split design, quota-setting and territory fairness, commission accelerators and caps, new-hire ramp guarantees, multi-year/discount/margin crediting rules, split-credit disputes, clawback and early-churn holdbacks, SPIFF distortion guards, ASC 340-40/606 alignment, and plan-change governance.*

## Map
- Record role-by-role compensation structure: base-to-variable split, target OTE, annual/quarterly quota, payout curve (threshold/floor, base rate, accelerator tiers, super-accelerator, windfall cap), and pay frequency.
- Capture crediting definitions: what counts as commissionable (`ACV`, `TCV`, net-new `ARR`, gross margin), treatment of services/hardware pass-throughs, multi-year prepays, and renewal/upsell credit.
- Inventory behavioral guardrails: discount approval matrix linked to commission rate, clawback/chargeback window for early churn or non-payment, split-credit rules across AE/SE/SDR/CSM, and SPIFF budget/expiry limits.
- List governance and compliance items: signed annual plan letters, dispute resolution SLA, mid-year modification clauses, territory-reassignment rules, and accounting treatment for capitalized commission amortization.

## Simulate
1. **Unconditional Windfall / One-Deal Blowout**:
   - Trace an enterprise rep closing a single unbudgeted mega-deal at 400% of annual quota under uncapped 3× accelerators. Without a documented bluebird/windfall review or gross-margin tie-in, commission expense spikes past planned deal margin while the rep coasts for the rest of the year.
2. **Quarter-End Sandbagging & Heavy Discounting**:
   - Simulate a rep at 105% of Q2 quota delaying a ready signature into Q3 to hit a higher reset or discounting 40% to force a pull-forward before quarter-end. Without discount-adjusted payout rates and balanced quarterly/annual curves, margin collapses and forecasts whip-saw.
3. **Bad-Fit Churn Funded by Upfront Bookings Commission**:
   - Model reps selling annual contracts to unqualified buyers using aggressive promises, collecting 100% commission on booking, and watching 60% churn inside 90 days. Without cash-collection triggers or early-churn clawbacks, the company pays cash to lose customers.
4. **Mid-Year Territory or Plan Change Dispute**:
   - Trace management abruptly shifting top accounts or tightening quota mid-year with vague "subject to change" language in the comp letter. Top performers disengage, legal exposure grows on earned commissions, and attrition spikes right before peak selling season.

## Line-Level & Implementation Checks
- **Cost-of-Sales Modeling Across Payout Scenarios**: Verify the plan spreadsheet models total commission cost at 70%, 100%, 150%, and 250% quota attainment—confirming margin stays positive at every accelerator tier.
- **Explicit Crediting, Discount & Clawback Clauses**: Confirm written plan letters define exactly when commission is *earned* (booked vs. billed vs. cash collected), how discounts reduce commission rate, and exact clawback windows for refunds/non-payment.
- **Split-Credit & Ramp Policy Clarity**: Check that AE/SE/SDR/partner splits sum intentionally (without hidden triple-crediting unless budgeted) and that new-hire draws specify recoverable vs. non-recoverable terms.
- **Signed Acknowledgment & Dispute SLA**: Verify every participant signs the annual plan document before active payout begins, with a named exception committee and fixed timeline for dispute resolution.

## Verification Commands
```bash
# Scan sales comp plans for uncapped undefined windfalls, missing clawbacks, or ambiguous credit timing
rg -ni "(TBD|TODO|discretion|subject to change|gross bookings|no clawback|recoverable\?|uncapped tbd|bluebird)" *comp* *commission* *quota* *spiff* *.md *.csv 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Bookings-only pay with zero clawback** | Full payout at signature with no collection or churn tie-in | Reps sell bad-fit deals; company pays commissions on uncollected cash |
| **Flat commission ignoring discounting** | Same payout rate on list-price and 45%-discounted deals | Reps trade away gross margin freely just to clear quota hurdles |
| **Unmodeled accelerator blowouts** | High uncapped multipliers untested against mega-deal scenarios | Single deal wipes out segment margin and destroys budget forecasts |
| **Ambiguous split-credit & multi-year rules** | Paying full ACV rate on multi-year TCV or overlapping owners | Double/triple commission expense and constant internal disputes |
| **Short-term SPIFF stacking** | Launching ad-hoc contests without sunset dates or quality gates | Reps game timing, neglect renewals, and hoard deals before contests |
| **Silent mid-year quota resets** | Altering targets retroactively without signed notice or carve-outs | Legal disputes over earned wages, broken trust, and rep attrition |

## Edge Cases
- **Multi-Year Deal Ramp vs. Year-1 Cash Flow**: Paying full accelerators on years 2 and 3 of a multi-year contract upfront accelerates massive cash outflow before renewal risk or delivery costs materialize; apply stepped-down rates to out-year commitments or hold payout until annual billing milestones.
- **Non-Recoverable vs. Recoverable Ramp Draws**: Labeling a new-hire ramp guarantee simply as a "draw" creates conflict when a rep misses quota in month 4 and discovers whether the shortfall is deducted from future commissions.
- **Currency Fluctuation on Global Quotas**: Measuring commission in USD while quoting deals in EUR/GBP/JPY causes artificial quota swings driven solely by FX moves; fix plan exchange rates annually at budget FX and report FX variance separately.
- **Commission Capitalization (`ASC 340-40`) Misalignment**: Failing to track incremental contract-acquisition commissions distinctly from renewals or management overrides forces painful manual re-work during annual financial audits.

## Personas
- **CRO / VP Sales**: Wants clear, motivating line-of-sight incentives that drive profitable pipeline growth and retain top performers.
- **CFO / RevOps Leader**: Protects unit economics, cash conversion, forecast predictability, and audit-ready commission accruals across attainment extremes.
- **Sales Rep / Account Executive**: Needs unambiguous math, fair territories, transparent attainment statements, and predictable dispute timelines.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When sales compensation pays 100% of commission upon contract signature with no cash-collection trigger or early-churn clawback, reps push unqualified buyers across the finish line while the business eats unpaid invoices and refunds; tie payout eligibility to settled customer payment and enforce explicit 90-to-180-day clawback clauses for non-payment or early cancellation.
- When commission rates ignore realized price discounts or gross margin, reps grant steep concessions to accelerate signatures at the expense of company payback; link commission multipliers directly to discount tiers so deep price cuts step down variable payouts proportionally.
- When multi-year deals earn full first-year accelerator multipliers on out-year commitments upfront, a handful of long contracts spikes cash commission expense well ahead of realized margin and delivery; credit only Year-1 ACV toward quota accelerators and apply smaller, non-accelerated rates to unbilled outer years.
- When plans omit written definitions for windfall deals, territory transfers, or mid-year changes, both high-attainment blowouts and sudden quota resets trigger morale collapse and wage-claim disputes; publish signed annual plan letters covering split credits, draw recoverability, dispute SLAs, and fixed effective dates for any future adjustment.
