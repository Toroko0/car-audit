---
id: business-and-finance/finance-and-economics/unit-economics-and-saas-metrics
pillar: business-and-finance
subdomain: finance-and-economics
tags: [unit-economics, saas-metrics, ltv-cac, gross-margin, arr]
---
# Domain Playbook: Unit Economics & SaaS Metrics

*Covers: SaaS KPI dashboards, board metric decks, investor models, and unit-level profitability audits.*

## Map
1. **Revenue Quality Split**: Separate recurring subscription ARR from one-time setup/services, pass-through payments, and non-guaranteed usage bursts.
2. **True COGS Boundary**: Include hosting/cloud, third-party LLM/API inference, payment processing (`2.9% + $0.30`), customer support salaries, and onboarding labor inside COGS — not buried in OpEx.
3. **Fully-Loaded CAC**: Sum paid media, SDR/AE base + commission, marketing tools, agency fees, and onboarding giveaways divided by *new logos won* in the lagged acquisition window.
4. **Cohort Retention Basis**: Verify GRR, NRR, and churn are measured by cohort vintage (`M1, M6, M12`), separating monthly vs. annual billing plans.
5. **Double-Counting Audit**: Check every derived formula (`LTV`, `Magic Number`, `Burn Multiple`) for overlapping credits or mixed time units.

## Simulate
1. **Gross-Margin LTV & Payback Stress**: Compute exact adjusted unit economics:
   - `LTV = (ARPA_monthly * Gross_Margin%) / Monthly_Logo_Churn%` (never divide raw ARPA by churn).
   - `CAC_Payback_Months = Fully_Loaded_CAC / (ARPA_monthly * Gross_Margin%)`.
   - Benchmark flags: SaaS `Gross_Margin < 65%` indicates hidden services/AI inference burden; `CAC_Payback > 18 months` without multi-year prepay creates severe cash strain during growth.
2. **Burn Multiple & Magic Number Check**: `Burn_Multiple = Net_Burn / Net_New_ARR`. If `Burn_Multiple > 2.5x` post-Series A, growth is capital-inefficient; simulate cutting top-of-funnel spend by `30%` to test organic velocity.
3. **Logo Churn vs. NRR Divergence**: Test what happens to NRR if top 5 expansion accounts freeze seats for 2 quarters; if NRR drops from `115%` to `88%`, core logo retention is structurally broken.
4. **Lagged Attribution Alignment**: Shift sales & marketing spend back by `1-2 quarters` (matching sales cycle) against closed-won cohorts; verify apparent CAC doesn't jump `40%` during slowing growth.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| LTV Without Gross Margin | `ARPA / Churn` ignores 35% AI/cloud COGS | Overstates true LTV by 50%+; overspends on acquisition |
| Support Buried in OpEx | CS/support salaries excluded from COGS | Artificially inflates gross margin from 58% to 82% |
| Services Counted as ARR | Setup/custom integration fees annualized | Valuation multiple mirage; revenue cliff at Year 2 |
| Unlagged CAC Math | This month's S&M / this month's new ARR | Understates CAC during ramp, spikes wildly when slowing |
| Zero-Month Churn Extrapolation | Annualizing 1% Month-1 churn when annual plans lock | Underestimates Year-1 renewal cliff at Month 12 |
| Blended Trial-to-Paid Magic | Counting free/promo accounts in denominator | Masks true payback cost per full-price paying logo |

## Edge Cases
- **Near-Zero Observed Churn Distortion**: When early cohort monthly churn reads `0.2%`, `1 / 0.002 = 500` months (`41`-year customer lifetime) breaks LTV; cap lifetime conservatively at `36-60` months.
- **Usage-Based "ARR" Volatility**: Annualizing a single peak holiday or migration month (`December * 12`) creates fictional ARR that evaporates in Q1.
- **Channel Partner Gross vs. Net**: Booking full `$100` GMV when reseller keeps `$30` inflates top-line revenue and distorts unit margin; book net GAAP/net retained revenue.
- **Negative Churn Masking**: Heavy price hikes on existing cohort inflate NRR temporarily while triggering delayed dissatisfaction wave next renewal cycle.

## Personas
- **Growth-Stage VC Partner**: Immediately strips support/hosting into COGS and checks `CAC Payback` on non-branded channels.
- **Optimistic Founder Dashboard**: Celebrates `118% NRR` while 35% of SMB customers quietly cancel each year.
- **FP&A Controller**: Catches one-time implementation fees baked into recurring ARR schedules.
- **AI-Native Product Lead**: Sees LLM token costs double for power users, pushing tier gross margin under `45%`.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
