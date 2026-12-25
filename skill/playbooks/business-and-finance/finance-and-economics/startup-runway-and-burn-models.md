---
id: business-and-finance/finance-and-economics/startup-runway-and-burn-models
pillar: business-and-finance
subdomain: finance-and-economics
tags: [runway, burn-rate, cashflow, scenario-planning, hiring-plan]
file_types: ["*.xlsx", "*runway*", "*burn*", "*cashflow*", "*financial*"]
---
# Domain Playbook: Startup Runway & Burn Models

*Covers: 18-36 month cash models, hiring-plan burn projections, scenario sheets, and cash-trough stress tests.*

## Map
1. **Cash-on-Hand & Restricted Cash**: Verify starting cash excludes restricted security deposits, escrow funds, or undrawn credit lines with covenants.
2. **Gross vs. Net Burn**: List all fixed payroll/benefits/rent/SaaS baseline costs separately from variable COGS and projected collections.
3. **Working-Capital Timing**: Map when cash *actually hits the bank* (Net-30/60/90 enterprise invoices, Stripe payouts, annual prepay) vs. GAAP accrual revenue.
4. **Payroll Fully-Loaded Multiplier**: Verify base salaries include employer taxes, healthcare, `401k`/pension, and recruiting fees (`1.18x-1.28x` US base).
5. **Trigger & Hiring Gates**: Pair planned headcount additions with achieved revenue/pipeline milestones, not calendar dates alone.

## Simulate
1. **Zero-Revenue / Downside Trough Stress**: Run three scenarios side-by-side (`Base`, `50% New Bookings Miss`, `Flat Revenue for 12 Mo`):
   - Formula: `Zero_Cash_Date` under `50%` bookings miss MUST retain `>= 6 months` fundraising buffer before hitting `$0` (since Seed/Series A rounds take `4-6 months` to close).
   - Flag if `Base` model shows `14 months` runway while `Flat Revenue` drops runway to `7 months` — means the company is already inside the fundraising danger zone today.
2. **Hiring-Ramp Lag Simulation**: Hire `5` engineers + `3` AEs in Month 2; payroll hits `100%` immediately in Month 2 while AE quota productivity lags `4-6 months` (`ramp + sales cycle + Net-45 collection`). Check exact monthly cash trough!
3. **Severance & Wind-Down Buffer**: Verify model reserves `1.5-2.5 months` of payroll as minimum cash floor ("red-line balance") for orderly shutdown/WARN obligations — never plan down to `$0.00`.
4. **Annual Renewal & Tax Lumpiness**: Check annual cloud commits, insurance renewals, annual corporate tax/franchise fees, and Q1 bonus payouts so lumpy `$50k-$250k` cash outflows don't surprise the low-cash month.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Accrual Revenue = Cash | Enterprise bookings counted as immediate cash | Runs out of bank cash while P&L looks profitable |
| Unloaded Base Salary Math | Payroll = `salary / 12` ignoring taxes/benefits | Understates monthly burn by 18-28% across every hire |
| Calendar-Locked Hiring Plan | Hiring 10 reps on Month 4 regardless of PMF | Fixed burn doubles while bookings miss by 60%; fatal crunch |
| Ignoring Fundraising Lead Time | Starting fundraise with 4 months cash left | Forced into predatory bridge terms or fire-sale shutdown |
| Zero Red-Line Cash Floor | Planning runway down to `$0` bank balance | Misses final payroll/severance liability; director liability |
| Hidden Annual Lump Sums | Annual AWS/SOC2/insurance bills missed in monthly | Sudden $120k cash dip breaches bank minimum covenant |

## Edge Cases
- **Credit Facility / Venture Debt Covenants**: Debt lines often trigger default or cash sweep if cash falls below `3-6 months` of burn, slashing usable runway unexpectedly.
- **Enterprise Net-90 Concentration**: A single `$400k` contract slipping payment from March 28 to April 15 causes a mid-month payroll bounce if buffer is thin.
- **R&D Tax Credit Timing**: Counting pending government tax credits/grants as guaranteed Q2 cash frequently fails when audits delay payout by 6-9 months.
- **FX Mismatch**: Revenue collected in EUR/GBP while payroll runs in USD exposes runway to `8-15%` currency swings without hedging.

## Personas
- **Fractional CFO**: Separates cash collections from bookings and enforces the 6-month fundraise-start line.
- **Optimistic CEO**: Assumes every planned enterprise deal closes on time and pays upfront Day 1.
- **Board Audit Chair**: Demands `50%-miss` downside case and asks what costs get cut within 30 days if missed.
- **Accounts Payable Lead**: Flags annual SaaS commits, state taxes, and accrued PTO liabilities missing from the spreadsheet.

## Line-Level & Implementation Checks
- **Ending Cash Continuity Formula**: Verify every month `t` computes `Ending_Cash[t] = Beginning_Cash[t] + Cash_Collections[t] - Cash_Outflows[t]` and `Beginning_Cash[t] == Ending_Cash[t-1]` with zero hardcoded jumps or broken link references.
- **Starting Cash Excludes Restricted Funds**: Check Cell `Beginning_Cash[0]` reconciles to unrestricted bank balance minus security deposits, escrow, and debt-covenant minimum cash floor.
- **Cash Collection Lag vs. Accrual Bookings**: Verify enterprise/Net-30/60/90 revenue rows shift cash inflow by `+1` to `+3` months relative to booking date rather than assuming `Cash_In[t] == GAAP_Revenue[t]`.
- **Fully-Loaded Payroll & Ramp Timing**: Check every hire row applies `1.18x–1.28x` employer tax/benefits load in `Start_Month` while AE quota attainment lags by `Ramp_Months + Sales_Cycle_Months`.
- **Annual Lump-Sum & Tax Outflows**: Confirm annual cloud commits, D&O/cyber insurance, Delaware franchise/corporate taxes, and annual bonuses appear in their exact cash-outflow month, not smoothed `1/12` if paid upfront.
- **Red-Line Floor & Scenario Parity**: Verify `Base`, `50%-Miss`, and `Flat-Revenue` tabs share identical formula structure (differing only in driver inputs) and flag the first month where `Ending_Cash < Red_Line_Reserve`.

## Verification Commands
```bash
# Audit runway/burn XLSX models for Excel formula errors (#REF!, #DIV/0!, #VALUE!, #NAME?)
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

# Scan CSV cashflow exports for formula errors, NaNs, or TBD placeholders
rg -n "TBD|TODO|#REF!|#DIV/0!|#VALUE!|NaN" *.csv 2>/dev/null || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Cash Runway Model Ignoring Receivable Collection Lag**: When a runway forecast books signed annual contracts as immediate cash instead of modeling net-60 invoice collection lag, payroll shortfalls hit despite strong bookings; model cash-basis collections separately from GAAP revenue.
- **Runway Models Ignoring Downside Churn Scenarios**: Projecting startup cash runway assuming uninterrupted top-line growth while ignoring customer churn overstates available months to zero cash. Model net burn under both zero-new-sales and elevated-churn downside cases.
- Treating lump-sum annual subscription collections as sustainable monthly surplus masks recurring operational burn during flat acquisition months. Track recognized monthly revenue separately from cash collections.
- Estimating hiring cash burn strictly from base annual salaries omits employer payroll taxes, health benefits, equipment, and recruiting fees that typically add twenty to thirty percent per head. Apply a fully loaded headcount multiplier across every hiring row inside runway projections.
- Projecting new-hire expenses strictly from base annual salary omits payroll taxes, benefits, hardware, and agency fees that pull cash down faster than modeled. Apply a fully loaded multiplier to every planned seat.
- Build known annual cloud, SaaS, and lease renewal step-ups directly into twelve-month cash burn projections rather than copying last month's invoice flatly. Unmodeled renewal jumps create sudden mid-year budget shortfalls.
- Dividing bank balance by net burn that assumes annual contracts pay upfront masks receivable delays and overstates actual cash runway. Model runway strictly on collected cash flows with explicit accounts receivable lag assumptions.
- Forecasting personnel burn from base salaries alone without an employer burden multiplier for payroll taxes, healthcare, and statutory contributions understates true monthly cash outflow significantly. Apply a jurisdiction-specific fully loaded cost multiplier to every hiring row.
- Calculate hiring burn rates using fully loaded compensation including employer payroll taxes, benefits, equipment, and recruiting fees rather than raw base salaries. Omitting employer-side burdens routinely overstates remaining cash runway by two to three months for growing teams.
- When board cash models assume steady accelerating sales with no downside tab, missed quarters force abrupt reactive cuts; maintain a conservative flat-revenue case alongside a clear spending-review trigger date.
- Presenting startup runway solely under flat-to-growing net burn obscures worst-case cash life if bookings stall. Report both gross burn and conservative net burn scenarios side by side.
- When runway spreadsheets model new hires at base salary only, actual monthly burn exceeds forecasts by 15 to 30 percent; apply a fully loaded multiplier covering payroll taxes, benefits, and onboarding hardware.
- Pair base-case startup runway projections with a conservative downside scenario modeling slower bookings and elevated churn simultaneously. Planning hiring solely on optimistic curves eliminates adjustment time when growth cools.
- Presenting only base and upside cash projections hides how modest churn spikes or delayed collections pull the zero-cash date forward sharply. Include a stressed downside scenario combining flat sales with elevated churn and slower receivables inside every quarterly review.
- Modeling future burn using only base salaries without adding payroll taxes, benefits, recruiting fees, and equipment overstates remaining runway by months; apply a fully loaded employee multiplier when forecasting headcount plans.
- Waiting until cash drops under three months of remaining runway to open fundraising conversations forces steep down-rounds under time pressure; start financing processes with at least nine months of runway buffered.
- Parking entire venture raises inside one operating checking account concentrates uninsured counterparty risk and sacrifices low-risk treasury yield that extends runway. Separate operating cash from laddered treasury reserves.

- Amortizing corporate income taxes evenly across monthly burn masks lump-sum quarterly installment outflows that can breach minimum cash covenants. Schedule tax payments explicitly on statutory due dates inside the cash forecast.
- Projecting startup runway using base salaries alone understates cash burn by employer payroll tax and benefit burdens. Apply a fully loaded multiplier covering mandatory employer contributions to every planned hire.
- Treating delayed vendor payments as burn savings rewards teams for postponing renewals and maintenance bills past month-end to make runway charts look longer. Track burn on an accrual basis alongside cash-in-bank so deferred payables remain visible in every runway review.
- Applying domestic at-will layoff assumptions to international subsidiaries severely underestimates cash burn during a restructuring because many jurisdictions mandate notice periods and statutory severance payouts. Model headcount-reduction contingencies separately by country using local labor notice rules before finalizing a downside runway plan.
- Triggering monthly cash runway snapshots during an active cross-border treasury sweep records funds as neither spent nor cleared and overstates available liquidity. Lock runway reconciliation to settled bank ledger dates and exclude in-transit FX transfers until settlement confirms.
- Combining revenue collected in one currency with fixed engineering payroll in another exposes monthly cash burn to unhedged exchange-rate swings. Stress-test runway models with a 15 percent adverse FX shift and keep operating reserves in the primary payroll currency.
- When a runway model amortizes annual software or insurance renewals evenly across twelve months instead of plotting actual cash-out dates, a single renewal cluster can push the bank balance below minimum reserves. Model renewals on exact billing dates and tag which contracts can be rolled back to monthly terms.
- When runway spreadsheets divide annual insurance and software contracts evenly by twelve months, founders overlook sudden multi-month cash dips on renewal dates. Plot lump-sum annual obligations in the exact cash-outflow month alongside recurring payroll expenses.
- Forecasting foreign-currency payroll and vendor commitments at one frozen exchange rate hides burn acceleration when exchange rates swing beyond 10 percent. Stress-test cash runway with adverse currency bands and hold a matching local reserve buffer.
