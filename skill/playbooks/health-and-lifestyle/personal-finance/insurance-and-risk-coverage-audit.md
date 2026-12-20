---
id: health-and-lifestyle/personal-finance/insurance-and-risk-coverage-audit
pillar: health-and-lifestyle
subdomain: personal-finance
tags: [insurance, risk, disability, liability, deductibles]
file_types: ["*.csv", "*.xlsx", "*.pdf", "*insurance*", "*policy*"]
risk_domain: financial
---
# Domain Playbook: Insurance & Risk Coverage Audit

*Covers: Catastrophic risk prioritization, health/auto/home/renters/umbrella limits, term life and disability coverage, policy exclusions, and licensed broker escalation.*

## Map
Audit personal insurance portfolios structurally for catastrophic downside protection and deductible alignment—never act as a licensed insurance producer or legal advisor:
- **Catastrophic-First Hierarchy**: Prioritize low-probability, life-ruining losses (major medical, third-party liability/umbrella, own-occupation disability, income-dependent term life, dwelling replacement) over trivial gadget/extended warranties.
- **Dependent & Income Coupling**: Map who relies on the household's paycheck (partner, children, aging parents) and what happens if an earner dies or becomes unable to work for 2+ years.
- **Coverage Limits vs. Net Worth & Income**: Check liability limits against assets and future wage-garnishment exposure; check dwelling limits against *rebuild* cost (not market price).
- **Deductible vs. Emergency Fund Parity**: Match policy deductibles and annual out-of-pocket maximums directly to actual liquid cash reserves.
- **Exclusions & Licensed Broker Gate**: Audit common gap perils (flood, earthquake, sewer backup, business use of personal car, short-term rental exclusions) and escalate complex policy wording to a licensed independent broker.

## Simulate
Run quantitative deductible, replacement, and catastrophe-gap checks:
- **Deductible-to-Cash Solvency Check**: Verify `Emergency_Fund >= Max_Health_OOP + Auto_Deductible + Home_Deductible` (or at least the single largest likely deductible stack). Raising deductibles to save $200/yr fails if $0 cash exists to pay a $2,500 claim.
- **Liability & Umbrella Coverage Audit**: Check auto bodily injury/property damage limits (`100/300/100` or `250/500/100` minimums required under umbrella policies) and verify net worth + 5 years of earnings are shielded by umbrella coverage where appropriate.
- **Disability Income Gap Check**: Compare employer group STD/LTD (often capped at 60% of *base* salary, taxable if employer-paid, and switching to "any occupation" after 24 months) against fixed household burn.
- **Term Life Need Sizing**: For households with dependents, test `10–12x annual income + mortgage/childcare/education obligations - existing liquid assets` over the years until dependents become self-supporting.
- **Worst-Case Peril Walkthrough**: Simulate a house fire, a multi-car at-fault accident, a 6-month illness unable to work, and a neighborhood basement flood—verify which policy responds and what out-of-pocket gap remains.

## Line-Level & Implementation Checks
- **Policy Row Completeness**: Every policy line item must list carrier, policy number, coverage limit, deductible/OOP max, renewal date, and named insureds; flag missing underlying liability limits.
- **Umbrella Underlying-Limit Match**: Compare auto (`BI/PD`) and homeowners liability limits against the umbrella policy's required floor (commonly `250/500/100` auto, `300k` home); flag any uncovered gap between ceilings.
- **Deductible-to-Liquid-Cash Check**: Verify `Sum(Likely_Concurrent_Deductibles) <= Liquid_Emergency_Fund` so a single event never exceeds available cash.
- **Exclusion & Valuation Check**: Verify dwelling/contents rows specify `Replacement Cost` (not `ACV`) and explicitly mark `Flood`, `Earthquake`, `Sewer Backup`, and `Own-Occupation Disability` status.

## Verification Commands
```bash
# Check insurance schedule CSVs for missing limits, deductibles, or unresolved placeholders
rg -n "(#REF!|#VALUE!|#DIV/0!|TBD|TODO)" *insurance* *policy* 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*insurance*.csv')+glob.glob('*policy*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| State-Minimum Auto Liability | Carrying 25/50/10 limits to save $30/month | One serious multi-car crash exceeds limits by $300k+; wages garnished |
| Over-Insuring Small Losses | Buying $15/mo phone warranties while skipping disability | Protects $900 phone while leaving $2M lifetime earning power naked |
| Employer-Only Life Trap | Relying solely on 1x–2x salary group life policy | Leaving job during serious illness strips coverage when uninsurable |
| Actual-Cash-Value (ACV) Shock | Home/renters policy pays depreciated value on belongings | A 10-year-old sofa/roof payout covers only 25% of replacement cost |
| Flood / Earthquake Blind Spot | Standard homeowners policy assumed to cover water rising | Ground-water flood or quake damage receives $0 payout |
| Uncoupled Business / Rideshare Use | Driving Uber/deliveries or client gear on personal auto | Insurer denies claim entirely due to undisclosed commercial exclusion |

## Edge Cases
- **High-Deductible Health Plan (HDHP) Trap**: Selecting an HDHP for lower premiums without funding an HSA or emergency cash causes people to delay urgent care or go into medical debt.
- **Inflation Under-Insurance on Dwellings**: Construction material/labor surges leave 5-year-old homeowners dwelling limits 25–40% below actual rebuild cost unless extended replacement cost endorsements exist.
- **Whole/Universal Life Mismatch**: Mixing high-fee cash-value life insurance when pure term coverage + low-cost investing is needed drains cashflow and leads to lapsed policies.
- **College Student / Roommate Property**: Dorm/off-campus gear or roommate exclusions can void parental policy coverage unless specifically scheduled or covered by an individual renters policy.

## Personas
- **Bare-Minimum Driver**: Saves $25/month with state-minimum liability while commuting on busy highways.
- **Single-Earner Parent with Group-Only Life**: Has 1x salary coverage tied to employer and zero private term policy.
- **Uninsured Renter**: Skips a $15/month renters policy assuming the landlord's insurance covers their laptop, furniture, and liability.
- **High-Earning Freelancer Without Disability**: Protects laptop and camera gear but has $0 long-term disability coverage.
- **Suburban Homeowner in Unmapped Flood Zone**: Assumes homeowners policy covers heavy-rain basement backup and overland flooding.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Umbrella Underlying-Limit Gap**: Buying a $1M umbrella policy without raising underlying auto/home liability to the umbrella's required minimums (commonly 250/500/100) leaves a self-insured gap between policy ceilings.
- **High-Impact Claim Discipline**: Using auto/home insurance for minor $900 claims near the deductible often triggers 3–5 years of surcharge increases exceeding the payout; reserve claims for major losses and raise deductibles if liquid cash allows.
- **Disability Insurance Any-Occupation Coverage Gap**: Purchasing disability insurance policies with any-occupation coverage definitions denies benefits if insured can perform any low-wage job. Specify own-occupation disability coverage to protect specialized career earnings.
- **Health Insurance Out of Network Lab Facility Fee Surprise**: When scheduling medical procedures with in-network primary physicians, failing to confirm that off-site pathology labs or facility rooms are also in-network leads to surprise balance billing; verify all secondary facility provider networks in advance.
- **Insurance Audit Relying on Minimum Auto Liability Caps**: When personal risk coverage carries only state-minimum auto or renters liability limits without an umbrella policy, a single major claim exposes personal savings and future wages; align liability limits with net worth.
- **Insurance Policy Renewals Ignoring Deductible vs Asset Value**: Auto-renewing home, auto, or liability policies for years without updating coverage limits for inflation, renovations, or net-worth growth leaves catastrophic underinsurance gaps on major claims. Audit replacement-cost limits, deductibles, and umbrella thresholds annually alongside competing quotes.
- **Unscheduled High-Value Gear Hit by Policy Sublimits**: Assuming standard renters or homeowners policies cover expensive camera gear, instruments, or jewelry at full replacement value overlooks low category sublimits. Schedule high-value items individually on a personal articles floater.
- Assuming standard homeowners or renters insurance covers every natural disaster overlooks explicit exclusions for rising floodwater, sewer backups, and seismic events. Read the declarations exclusions page carefully and purchase separate riders where geographic risk warrants protection.

