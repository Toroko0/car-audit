---
id: health-and-lifestyle/personal-finance/major-purchase-and-rent-vs-buy
pillar: health-and-lifestyle
subdomain: personal-finance
tags: [rent-vs-buy, housing, major-purchase, amortization, opportunity-cost]
file_types: ["*.csv", "*.xlsx", "*rent*", "*buy*", "*tco*"]
risk_domain: financial
---
# Domain Playbook: Major Purchase & Rent vs. Buy

*Covers: Home rent-vs-buy modeling, vehicle and large-asset TCO, closing/transaction drag, maintenance reserves, liquidity post-close, and break-even horizons.*

## Map
- **Scope Boundary**: Cashflow and TCO model audit only—never acts as a licensed CPA, fiduciary financial advisor, or real-estate attorney for tax, mortgage, or title decisions.
Audit major-purchase and rent-vs-buy models structurally for total ownership cost, balance-sheet liquidity, and holding-period realism—never provide personalized real-estate or investment advice:
- **Unrecoverable Cost Comparison**: Compare unrecoverable renting costs (rent + renter's insurance) against *all* unrecoverable buying costs (mortgage interest, property tax, HOA, homeowner's insurance, maintenance, closing/selling friction, and down-payment opportunity cost).
- **Upfront & Exit Transaction Drag**: Include buyer closing costs (2–5%), immediate move-in/repair outlays, and eventual realtor/seller closing costs (6–8% on exit).
- **Post-Purchase Liquidity Floor**: Check cash remaining *after* down payment and closing costs so the buyer is not house-poor on Day 1.
- **Horizon & Mobility Coupling**: Stress-test career, family-size, or city stability against the minimum break-even holding period (commonly 5–8+ years in high-rate/high-price markets).
- **Vehicle & Big-Ticket TCO**: For cars, solar, or equipment, model depreciation, insurance delta, financing interest, and maintenance rather than just monthly payment.

## Simulate
Run quantitative total-cost-of-ownership (TCO), break-even, and shock checks:
- **True Monthly Ownership Multiplier**: Add `Mortgage_P&I + Property_Tax + Insurance + HOA + Maintenance_Reserve (1–2% home_value/yr / 12)`. Flag models comparing a $2,500 mortgage P&I directly against $2,500 rent (true carrying cost is often $3,400–$3,800/mo).
- **Down-Payment Opportunity Cost Check**: Model alternative return on `(Down_Payment + Closing_Costs)` invested in a diversified index or Treasury yield over the holding period; ignoring opportunity cost biases every spreadsheet toward buying.
- **Break-Even Horizon Stress Test**: Test sale at Year 3 and Year 5 assuming flat (0%) or -5% nominal appreciation plus 7% selling transaction costs; verify the buyer does not owe cash at closing.
- **Post-Close Cash Reserve Audit**: Verify `Liquid_Cash_After_Close >= 6 months barebones expenses + 1–2% home value repair buffer`. Flag plans draining checking to $0 to hit 20% down.
- **28/36 & Rate-Renewal Shock**: Keep total housing payment comfortably under gross/net ceilings and test ARM/refinance rate resets (+2% interest) or property-tax/HOA reassessment jumps (+20%).

## Line-Level & Implementation Checks
- **Unrecoverable Cost Line Completeness**: Verify the buy-side column includes mortgage interest, reassessed property tax (not seller's capped rate), insurance, HOA, `1–2%/yr` maintenance, `2–5%` buy closing, `6–8%` sell friction, and down-payment opportunity cost.
- **Post-Close Liquidity Balance**: Check `Starting_Liquid_Cash - Down_Payment - Closing_Costs - Year1_MoveIn_Capex >= 6 * Barebones_Monthly_Spend`; flag models leaving `<3 months` cash.
- **Amortization & Depreciation Formula Check**: Verify principal vs. interest split per year uses standard amortization math (not straight-line principal) and auto/asset TCO includes Year-1–5 depreciation.
- **Holding-Period Sensitivity**: Confirm break-even year is tested at `0%` and `+3%` appreciation; flag `<5 year` horizons that rely on `>5%/yr` appreciation to break even.

## Verification Commands
```bash
# Check rent-vs-buy / TCO spreadsheets for formula errors or missing assumption cells
rg -n "(#REF!|#VALUE!|#DIV/0!|NaN|TBD)" *rent* *buy* *tco* 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*rent*.csv')+glob.glob('*tco*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Mortgage-Equal-to-Rent Fallacy | Comparing $2,400 P&I to $2,400 rent | Ignores taxes, insurance, HOA, and 1.5%/yr roof/HVAC repairs |
| Zero-Buffer Down Payment | Emptying every dollar into down payment + closing | First $9,000 furnace or sewer line failure triggers 25% APR debt |
| Short-Stay Buying | Buying with a 2–3 year job/school horizon | 8–10% round-trip closing fees wipe out any equity built |
| Monthly-Payment Car Trap | Extending auto loan to 84 months to fit monthly budget | Deep negative equity + high interest + out-of-warranty repair double hit |
| Zero Opportunity-Cost Math | Assuming down payment sits at 0% return if renting | Distorts rent-vs-buy break-even by tens of thousands of dollars |
| Unverified HOA / Tax Reset | Using seller's old capped property tax bill in model | Post-sale tax reassessment + special HOA assessment spike monthly cost |

## Edge Cases
- **Condo / Townhouse Special Assessments**: Deferred building maintenance (roofs, balconies, insurance master-policy spikes) can trigger $10k–$50k one-time HOA assessments; review reserve studies before buying.
- **Buy-and-Rent-Out Exit Assumption**: Assuming "I'll just rent it out if I move in 2 years" fails when market rent falls $800/month short of PITI + management + vacancy reserves.
- **Promotional / Dealer Financing Add-Ons**: Low-APR auto promos paired with inflated mandatory service contracts or dealer markups often cost more than cash/credit-union financing.
- **Older Home Systems Cliff**: Roofs, HVAC, electrical panels, and foundations near end-of-life shift maintenance from 1%/yr average to an immediate $20k Year-1 capex shock.

## Personas
- **2-Year Rotational Fellow/Engineer**: Plans to buy a condo "instead of throwing away rent" despite likely relocation in 24 months.
- **Cash-Zero First-Time Buyer**: Puts 100% of savings into down payment with $400 left for closing day repairs.
- **84-Month Auto Buyer**: Focuses strictly on "$499/month" while ignoring $14,000 interest and Year-5 depreciation.
- **Seller-Tax-Anchored Modeler**: Copies current owner's 15-year-old assessed tax bill into a purchase budget.
- **Aspirational "Accidental Landlord"**: Assumes negative-cashflow primary home easily converts into a profitable rental.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **The 5% Unrecoverable Cost Heuristic**: Quickly cross-check annual unrecoverable ownership costs (~1% property tax + ~1% maintenance + ~3% cost of capital/mortgage rate drag on value) against annual rent before trusting complex spreadsheets.
- **Immediate Post-Close Capex Reserve**: Treat Year-1 inspection items, locks, blinds, appliances, and moving fees (~2–3% of purchase price) as mandatory upfront cash alongside closing costs.
- **Home Purchase Post-Sale Property Tax Reassessment Deficit**: Budgeting home purchase monthly mortgage payments using seller historical property tax amounts leads to severe escrow deficits upon purchase price reassessment. Estimate property taxes based on actual purchase price assessment.
- **Major Purchase Evaluated Only on Monthly Payment**: When buyers evaluate vehicle or equipment financing solely by whether the monthly payment fits the budget, 84-month loan terms hide total interest and rapid negative equity; compare total cost of ownership, APR, and depreciation horizon.
- **Rent-vs-Buy Comparison Omitting Maintenance and Closing Costs**: When a home-purchase model compares monthly mortgage principal-and-interest directly against rent without taxes, insurance, 1 percent annual maintenance, and closing friction, ownership looks artificially cheaper; include all unrecoverable ownership costs.
- **Rent vs Buy Ignoring Closing and Maintenance Costs**: Comparing a monthly mortgage payment directly against rent while omitting closing costs, property taxes, insurance, and 1 percent annual maintenance understates true ownership costs. Evaluate total unrecoverable costs over the planned holding horizon.
