---
id: business-and-finance/growth-and-sales/retention-and-churn-prevention
pillar: business-and-finance
subdomain: growth-and-sales
tags: [retention, churn, nrr, cohorts, customer-success]
---
# Domain Playbook: Retention & Churn Prevention

*Covers: Cohort retention models, health scoring, cancel/pause flows, and CS renewal playbooks.*

## Map
1. **Cohort & Segment Split**: Separate logo churn vs. dollar churn (GRR/NRR), and segment SMB monthly vs. mid-market/enterprise annual cohorts.
2. **Leading Health Signals**: Identify usage drops `30-60 days` before renewal (champion departure, weekly active seats `< 40%`, zero API/integration calls, unresolved Sev-2 tickets).
3. **Involuntary vs. Voluntary Split**: Partition failed card/invoice churn from deliberate cancellations.
4. **Save & Offboarding Flow**: Trace cancel-button steps (pause option, plan downgrade, structured exit reason capture, win-back trigger).
5. **Renewal Cadence**: Map `T-90`, `T-60`, `T-30` executive value reviews ahead of auto-renew notice deadlines.

## Simulate
1. **Logo vs. NRR Math Check**: Compute `GRR = (Start_ARR - Contraction - Churn) / Start_ARR` (capped at `100%`) and `NRR = (Start_ARR + Expansion - Contraction - Churn) / Start_ARR`:
   - Flag if `NRR >= 105%` hides `30%` annual SMB logo churn (masked by 2 whale expansions — unsustainable once expansion saturates).
2. **Cohort Curve Flattening Check**: Inspect Month `1, 3, 6, 12` retention curves; if the curve slopes continuously toward `0%` without plateauing by Month 6, acquisition is pouring into a leaky bucket.
3. **Cancel-Save Economics**: Verify save discounts (`30%` off for 3 months) do not train healthy customers to click "Cancel" every quarter as a coupon hack.
4. **CS Capacity Ratio**: Check `ARR_per_CSM`; if a CSM manages `> $3M` across `150+` high-touch accounts, `T-60` proactive saves are mathematically impossible (`< 1h/account/quarter`).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Blended Average Churn | Averaging 1-yr annual and monthly plans | Masks acute Month-2 drop-off in new monthly cohorts |
| Champion Single-Thread Risk | Only 1 user logs in at `$50k` account | Champion leaves job; silent non-renewal 6 months later |
| Hostile Cancel Dark Pattern | Requiring phone call to cancel `$19/mo` | Triggers bank chargebacks, FTC/regulatory risk, brand hate |
| Lagging-Only Health Score | Alert fires only when renewal quote ignored | Customer already signed rival contract 45 days earlier |
| Involuntary Churn Neglect | No smart dunning or card-updater retries | Loses 20-35% of total churn to expired credit cards |
| Coupon-Trained Cancellations | Instant 50% off shown on every cancel click | Loyal users game cancel flow repeatedly; ARPU erodes |

## Edge Cases
- **Seasonal Usage Businesses**: Tax, school, or event businesses go silent for 4 months naturally; offer low-cost "park/archive" tier instead of losing full account and historical data.
- **Auto-Renew Notice Trap**: Sending renewal notice only 7 days before a 30-day opt-out deadline causes hostile escalations and forced refunds.
- **M&A / Restructuring Contraction**: Seat reduction due to customer layoffs requires graceful downsell path to keep logo for future rebound.
- **Support-Ticket Churn Correlation**: Accounts with `>= 3` reopened tickets in 30 days churn at `3-4x` baseline; route directly to engineering/CSM escalation, not automated NPS surveys.

## Personas
- **Ghosting Champion**: Replaced internally; new manager has zero context on why your tool was bought.
- **Coupon-Hunting Subscriber**: Clicks cancel quarterly expecting an automatic retention discount modal.
- **Seasonal Operator**: Wants data preserved cheaply during off-season rather than permanent cancellation.
- **Overloaded CSM**: Manages 180 accounts and only notices churn risks after cancellation tickets arrive.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
