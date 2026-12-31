---
id: health-and-lifestyle/personal-finance/retirement-and-investment-allocations
pillar: health-and-lifestyle
subdomain: personal-finance
tags: ["retirement", "asset-allocation", "tax-advantaged", "rebalancing", "sequence-risk"]
file_types: ["*.md", "*.csv", "*.xlsx", "*retirement*", "*portfolio*", "*allocation*"]
---
# Domain Playbook: Retirement & Investment Allocations

*Covers: Personal retirement contribution ordering, tax-advantaged account coordination (401k/IRA/HSA/ISA), asset allocation and rebalancing drift, fee/expense-ratio drag, sequence-of-returns risk, withdrawal sequencing, and beneficiary alignment.*

## Map
- Inventory every retirement, brokerage, HSA/pension, and cash account alongside its tax bucket (pre-tax, Roth/tax-free, taxable).
- Capture employer match rules, vesting schedules, annual contribution caps, current asset weights, and fund expense ratios.
- Identify the target retirement horizon, expected non-portfolio income (pension, social insurance), and baseline annual spending need.
- Note current primary/contingent beneficiaries, rollover history, and any concentrated single-stock or employer-stock positions.

## Simulate
1. **Sequence-of-Returns Crash (First 5 Years of Drawdown)**:
   - Model a 30–40% equity drawdown starting in year one of retirement while drawing living expenses from the portfolio. If there is no 1–3 year cash/short-bond buffer or spending guardrail, selling equities at trough locks in permanent depletion.
2. **Contribution-Order / Unclaimed Match Audit**:
   - Check whether taxable brokerage investing or extra low-APR debt payoff is happening before capturing 100% of employer match or tax-advantaged annual space. Leaving match dollars uncollected is an immediate negative return.
3. **Fee & Hidden-Drag Compounding Check**:
   - Compare weighted-average expense ratios plus advisory wrap fees across 20–30 years. A 1.0% annual fee on a long-horizon portfolio consumes roughly 20–25% of ending wealth compared to a low-cost index baseline.
4. **Inflation & Concentrated-Stock Stress Test**:
   - Simulate 4–5% sustained inflation and a 60% drop in any single employer or sector holding exceeding 10% of liquid net worth. Confirm housing, healthcare, and retirement spending survive without forced liquidation.

## Line-Level & Implementation Checks
- **Explicit Contribution Waterfall**: Verify savings flow follows a documented order (employer match -> high-APR debt -> tax-advantaged caps/HSA -> taxable brokerage) with automated payroll or scheduled transfers.
- **Uninvested Cash Drag Check**: Confirm contributions inside retirement or IRA accounts are mapped to target funds automatically rather than idling in a default settlement money-market fund.
- **Rebalancing Band & Tax-Aware Placement**: Check that rebalancing uses explicit drift bands (e.g., +/- 5 pp) and routes new contributions or dividends first to avoid unnecessary taxable capital-gains sales.
- **Beneficiary & Rollover Alignment**: Verify primary and contingent beneficiary designations on every account match current family intent (since account beneficiaries override wills).

## Verification Commands
```bash
# Flag missing expense ratios, uninvested cash notes, or placeholder allocations in portfolio docs
rg -ni "(TBD|TODO|settlement fund|cash sweep|expense ratio|unvested|override|beneficiary)" *retirement* *portfolio* *allocation* *.md *.csv 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Uninvested contribution cash** | Monthly deposits land in IRA/HSA settlement fund with no auto-buy | Years of contributions miss equity compounding while appearing "funded" |
| **High-fee fund drag** | Legacy 401k/advisor plan holds 0.8–1.5% active funds with index twins | Silent fee compounding erodes a large slice of retirement balance |
| **Missed employer match** | Front-loading annual cap in Q1–Q2 without a plan true-up provision | Employee forfeits remaining-year payroll matching contributions |
| **Employer-stock over-concentration** | RSUs, ESPP, and 401k match pile into the same employer ticker | Career layoff and portfolio crash hit simultaneously during a downturn |
| **No sequence-risk buffer** | 100% equity allocation carried straight into year-one drawdown | Forced bear-market withdrawals permanently shorten portfolio runway |
| **Stale beneficiary overrides** | Ex-spouse or deceased relative remains listed on an old 401k | Assets pass to the wrong person regardless of what the written will says |

## Edge Cases
- **Front-Loading Without True-Up Clause**: Maxing out an annual 401k cap early in the year stops payroll deferrals mid-year; if the employer plan lacks a year-end true-up provision, you forfeit match dollars for every remaining pay period.
- **Target-Date Fund Overlap**: Holding a target-date fund alongside standalone S&P 500 or bond index funds silently skews risk away from the advertised glide path and complicates tax-loss harvesting across accounts.
- **Wash-Sale Trap Across Household Accounts**: Selling a fund for a tax loss in a taxable brokerage while an automatic dividend reinvestment (DRIP) or IRA buy purchases a substantially identical fund within 30 days permanently disallows the loss.
- **Contribution Excess Penalty Across Multiple Employers**: Changing jobs mid-year resets the new employer's payroll cap tracker, making it easy to exceed the combined annual elective deferral limit and trigger double-taxation penalties if uncorrected before tax day.

## Personas
- **Long-Horizon Accumulator**: Wants automated, low-fee compounding, full employer match capture, and minimal tax/behavioral friction.
- **Near-Retiree (5 Years Out)**: Needs sequence-of-returns protection, a clear withdrawal tax order, healthcare bridge planning, and inflation resilience.
- **Fiduciary / Financial Reviewer**: Audits fee drag, hidden cash balances, concentration risk, wash-sale hazards, and beneficiary mismatches.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When automatic transfers fund a tax-advantaged retirement or health savings account without selecting a target investment order, deposits sit uninvested in low-yield settlement cash for years; verify every automated deposit triggers an immediate fund purchase and confirm holdings after the first pay cycle.
- When an employee switches employers mid-year, the new payroll system tracks annual contribution limits from zero and can cause excess deferrals across combined W-2s; sum year-to-date contributions from both pay stubs and cap the new election before December payroll runs.
- When investors pair a tax-loss harvest sale in a taxable account with automatic dividend reinvestment or recurring IRA buys in a substantially identical fund within thirty days, the IRS wash-sale rule disallows the loss permanently; disable DRIP and pause overlapping household buys across the 61-day window.
- When a pre-retiree holds concentrated employer stock alongside their primary salary, a single company downturn wipes out both paycheck security and retirement net worth together; set an automated diversification schedule whenever vested employer equity exceeds ten percent of investable assets.
- When an employee front-loads annual retirement contributions in the first half of the year inside a plan lacking a year-end true-up clause, payroll deferrals stop early and forfeit remaining-year employer match dollars; pace contributions evenly across all pay periods unless the plan summary confirms a true-up provision in writing.
- When savers layer a target-date fund beside standalone equity or bond index funds, overlapping holdings silently skew overall risk away from the intended glide path and double-count asset exposure; audit total look-through allocation annually and collapse redundant funds into one clear target mix.
- When legacy retirement accounts keep outdated primary or contingent beneficiary designations after marriage, divorce, or family changes, account beneficiary forms legally override instructions written in a will; review and verify beneficiary designations on every retirement and HSA account annually and after any major life event.
