---
id: business-and-finance/finance-and-economics/unit-economics-and-saas-metrics
pillar: business-and-finance
subdomain: finance-and-economics
tags: [unit-economics, saas-metrics, ltv-cac, gross-margin, arr]
file_types: ["*.xlsx", "*kpi*", "*metrics*", "*unit-economics*"]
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

## Line-Level & Implementation Checks
- **LTV Gross-Margin & Time-Unit Parity**: Inspect the LTV formula cell to verify `LTV = (ARPA_monthly * Gross_Margin%) / Monthly_Logo_Churn%` (both numerator and denominator in *monthly* units, or both *annual*), and capped at `36–60` months if observed churn `< 1%/mo`.
- **CAC Payback Numerator & Denominator**: Check `CAC_Payback = Fully_Loaded_CAC / (ARPA_monthly * Gross_Margin%)` uses gross-margin-adjusted ARPA (not raw ARPA) and lags S&M spend by the average sales cycle.
- **COGS Line-Item Completeness**: Verify hosting/cloud, LLM/API inference, payment processing (`2.9% + $0.30`), and customer support/onboarding labor are all summed inside `COGS` before computing `Gross Margin %`.
- **ARR Exclusion of One-Time Fees**: Check ARR roll-forward (`Beginning_ARR + New_ARR + Expansion_ARR - Contraction_ARR - Churned_ARR == Ending_ARR`) excludes setup, implementation, and hardware pass-through fees.
- **GRR <= 100% and GRR <= NRR Invariant**: Verify `GRR` is strictly `<= 100%` (never includes expansion) and `GRR <= NRR` for every cohort and period.

## Verification Commands
```bash
# Audit SaaS KPI / unit-economics XLSX workbooks for formula errors (#REF!, #DIV/0!, #VALUE!)
python3 -c "
import glob, openpyxl
for p in glob.glob('*.xlsx'):
    wb = openpyxl.load_workbook(p, data_only=True)
    for s in wb.sheetnames:
        ws = wb[s]
        for r in range(1, ws.max_row+1):
            for c in range(1, ws.max_column+1):
                v = ws.cell(r, c).value
                if isinstance(v, str) and v.startswith('#'):
                    print(f'ERROR {p}!{s} R{r}C{c}: {v}')
"

# Scan CSV/MD metric tables for TBD values, NaNs, or broken roll-forward indicators
rg -n "TBD|TODO|#REF!|#DIV/0!|NaN" *.csv *.md 2>/dev/null || true
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Liquidity Duration Mismatch Lockup**: Investing short-term operational cash needed for near-term payroll into illiquid 5-year lockup funds causes severe operational insolvency during revenue dips. Fix: Match investment duration strictly to liability timelines, holding 6 months of operational expenses in liquid cash equivalents.
- **Single Asset Concentration Risk**: Allocating more than 25% of portfolio capital to a single asset or correlated industry sector exposes the portfolio to catastrophic drawdown risk. Fix: Enforce hard position sizing limits (e.g., max 5% per asset) and rebalance quarterly to maintain asset class diversification.
- Report gross logo retention and segment-level churn alongside blended net dollar retention in board and finance reviews. A handful of expanding enterprise whales can push blended NDR above 100 percent while small-business cohorts leak steadily.
- Computing customer lifetime value from top-line revenue instead of gross margin overstates payback capacity for compute-heavy or support-intensive plans; multiply revenue by gross margin percentage before dividing by churn rate.
- **VaR Fat Tail Gaussian Underestimation**: Modeling Value at Risk (VaR) assuming a normal Gaussian distribution underestimates maximum potential losses by ignoring fat-tailed extreme market events. Fix: Use Monte Carlo simulations with Student-t or extreme value distributions (EVT) to calculate VaR under black swan scenarios.
- **Churn Cohort Masking**: Reporting top-line global churn rate during a period of hyper-growth mathematically dilutes and hides severe retention failures in older, mature user cohorts. Fix: Analyze and report churn using triangular cohort analysis (retention by sign-up month over time) to expose aging decay.
