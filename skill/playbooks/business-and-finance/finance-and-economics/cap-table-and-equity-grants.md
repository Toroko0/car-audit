---
id: business-and-finance/finance-and-economics/cap-table-and-equity-grants
pillar: business-and-finance
subdomain: finance-and-economics
tags: [cap-table, equity, dilution, safe, option-pool]
file_types: ["*.xlsx", "*cap-table*", "*captable*", "*equity*", "*safe*"]
---
# Domain Playbook: Cap Table & Equity Grants

*Covers: Cap table spreadsheets, SAFE/convertible note modeling, option pool sizing, and employee equity offer calculators.*

## Map
1. **Fully-Diluted Share Ledger**: Account for common shares, preferred shares, issued options, *unallocated* option pool, warrants, and all SAFEs/convertible notes.
2. **Conversion Mechanics**: Classify every SAFE/note (pre-money vs. post-money cap, discount rate, MFN, interest) and liquidation preference (`1x` non-participating vs. participating).
3. **Option Pool & Refresh Math**: Track current unallocated pool % and whether the incoming priced round requires an *investor-friendly pre-money pool shuffle* (`10-15%` post-close).
4. **Vesting & Tax Windows**: Verify standard `4-year / 1-year cliff`, acceleration triggers, post-termination exercise window (`90 days` vs. extended), and `409A` / `83(b)` deadlines.

## Simulate
1. **Post-Money SAFE Stacking Waterfall**: Model raising `$1.5M` on a `$10M` post-money SAFE, then `$2.5M` on a `$15M` post-money SAFE, plus a `10%` Series A pre-money option pool top-up on a `$30M` pre-money priced round (`$8M` raise):
   - Sum exact dilution: `15%` (SAFE 1) + `16.67%` (SAFE 2) + `21.05%` (Series A) + `~10%` (pool top-up) -> verify founders retain expected control and haven't diluted below `45-50%` pre-Series B unknowingly!
2. **Exit Waterfall Sensitivity**: Simulate `$25M`, `$100M`, and `$500M` acquisition exits; verify preference stack (`1x` vs. `2x` participating, cumulative dividends) does not leave common/employee options underwater at `$25M-$40M`.
3. **Employee Grant Transparency Audit**: Verify candidate equity communications show **% ownership on fully-diluted basis** AND current strike/409A vs. preferred price — never bare share counts without total shares denominator.
4. **83(b) & Board Consent Timing**: Check whether restricted stock grants or early exercises include explicit `30-day` IRS `83(b)` filing window warnings and formal board approval dates before strike price jumps.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Pre- vs. Post-Money SAFE Confusion | Treating post-money SAFEs as pre-money | SAFE holders don't dilute each other; founders eat 100% dilution |
| "Pre-Money" Option Pool Trap | Agreeing to 15% unallocated pool pre-money | Pool expansion comes 100% out of existing common/founders |
| Bare Share Count Offers | "You get 50,000 options" without total shares | Erodes candidate trust; looks deceptive or ignorant |
| Unapproved Verbal Equity Promises | Manager promises "0.5%" before board/409A | 409A jumps 4x before grant; employee gets punitive strike |
| Dirty Dead-Equity Co-Founder | Departed early founder owns 30% fully vested | Makes company uninvestable without painful buyback |
| Over-Stacked Liquidation Prefs | Adding 2x participating preferred in bridge | Common stock worth $0 even on a respectable $50M exit |

## Edge Cases
- **90-Day Exercise Golden Handcuffs**: Tenured employees leaving after 4 years cannot afford `$80k` cash exercise + AMT tax within 90 days, forfeiting earned equity unless extended exercise or ISO/NSO conversion options are planned.
- **Phantom / International Contractor Equity**: Granting US ISOs to non-US contractors or employees triggers immediate tax withholding/compliance defects; requires localized NSO/RSU/EMI/phantom review by counsel.
- **Unissued Advisor Paper**: Promising advisor equity (`0.25-1.0%`) without `2-year` monthly vesting and termination-for-inactivity leaves dead weight on cap table after 2 phone calls.
- **Missing Pro-Rata Cap Modeling**: Granting uncapped super-pro-rata rights to small early checks crowds out Series A/B lead allocation targets.

## Personas
- **SAFE-Stacking Seed Founder**: Raised 4 rolling SAFEs at different caps without running a combined conversion waterfall.
- **Skeptical Senior Engineer Candidate**: Immediately asks "What is the fully diluted share count, last 409A, and preference stack?"
- **Series A Lead Term Sheet**: Demands 12% *unallocated* post-close option pool carved out entirely pre-money.
- **Departing 4-Year Employee**: Discovers a 90-day post-termination exercise cliff with $100k tax bill.

## Line-Level & Implementation Checks
- **Fully-Diluted Share Sum Reconciliation**: Verify `Common + Preferred + Issued_Options + Unallocated_Pool + Warrants + Converted_SAFEs == Total_Fully_Diluted_Shares` and total ownership percentages sum to `100.000%` (within rounding tolerance `< 0.01%`).
- **Pre- vs. Post-Money SAFE Cap Formula**: Inspect every SAFE row to confirm post-money SAFEs dilute existing holders (including the option pool) while pre-money SAFEs use the pre-money share denominator; never mix formulas in the same column.
- **Option Pool Top-Up Placement**: Check whether the Series A/B `10–15%` unallocated option pool is calculated *pre-money* (diluting founders/existing only) or *post-money* and verify the term sheet wording matches the Excel formula.
- **Strike Price vs. 409A & Grant Date**: Confirm every option grant row has `board_approval_date >= 409A_valuation_date` (and within 12 months / before material financing) and `strike_price >= 409A_FMV`.
- **Vesting & Cliff Arithmetic**: Verify `vesting_months` (typically `48`), `cliff_months` (`12`), and `monthly_shares * 48 == total_granted_shares` (with fractional remainder rule documented).
- **83(b) & Exercise Window Flags**: Check restricted stock / early-exercise rows flag the `30-day` IRS `83(b)` deadline and every option row specifies `post_termination_exercise_days`.

## Verification Commands
```bash
# Audit cap table XLSX for formula errors (#REF!, #DIV/0!, #VALUE!) and ownership % sum != 100%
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

# Check CSV cap table / equity exports for TBD, negative share counts, or missing 409A/grant dates
rg -n "TBD|TODO|#REF!|#DIV/0!|NaN" *.csv 2>/dev/null || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Cap Table Stacking Multiple Post-Money SAFEs Blindly**: When a startup raises multiple tranches on post-money SAFEs without modeling cumulative dilution at the Series A priced-round conversion, founders unexpectedly lose majority control; model every SAFE cap and option-pool top-up together before signing.
- **Cap Table Models Ignoring Liquidation Preference Stacking**: Estimating exit payouts using only basic ownership percentages ignores non-participating versus participating liquidation preferences and seniority tiers, overstating common-share proceeds in modest exits. Model full waterfall scenarios including preference stacking and conversion thresholds before granting or valuing equity.
- **Cap Table Option Pool Refresh Dilution Applied After Term Sheet**: Overlooking whether an investor-requested option pool expansion is modeled pre-money or post-money shifts the entire dilution impact onto existing founders and employees rather than sharing it proportionally with new investors. Always model the fully diluted post-closing cap table before signing a term sheet.
- **Stacked Post-Money SAFE Dilution Surprise**: Raising multiple post-money SAFEs at different valuation caps without modeling their additive ownership percentages causes unexpected founder dilution at the priced round. Model cumulative post-money SAFE ownership plus option pool expansion before issuing new SAFEs.
- Issuing employee stock options using an expired prior-year valuation after closing a priced equity round exposes grantees to severe tax penalties for underpriced grants. Obtain an updated independent valuation immediately following every material financing event before approving new grants.
- Issuing upfront equity grants to early advisors without standard two-year vesting schedules and termination clauses leaves dead equity on the cap table if engagement fades after a few calls; attach milestone-based vesting agreements to every grant.
- Estimating financing dilution purely from investor check size omits pre-money option pool expansions that come out of existing shareholder equity. Model full convertible notes plus pool top-ups together.
- Treating a required option-pool expansion as post-money dilution rather than pre-money understates effective founder ownership in priced term sheets; model both pre-money and post-money option-pool scenarios before signing.
- Estimating founder dilution from individual post-money SAFE caps separately without stacking all outstanding SAFEs together understates cumulative ownership loss at the priced equity round. Build a combined conversion waterfall including every unpriced instrument before issuing new grants.
- Updating local cap table spreadsheets manually without reconciling signed SAFEs and board consents creates share-count discrepancies right before financing close. Reconcile ownership ledgers against executed PDFs every quarter.
- Always model equity round term sheets on a fully diluted basis showing whether option pool expansion occurs pre-money or post-money. Placing the entire post-round hiring pool inside the pre-money valuation shifts effective dilution exclusively onto existing shareholders rather than sharing it proportionally.
- Modeling founder and investor ownership solely from issued shares while excluding reserved unallocated option pools understates true post-money dilution during priced financing rounds. Always build financing pro-formas on a fully diluted share count including both granted and reserved option pool shares.
- When term sheets require a new option pool on a pre-money basis, founders absorb the entire dilution rather than sharing it proportionally; model the pro-forma cap table across both pre-money and post-money variants before signing.
- Flag statutory tax-election deadlines such as 30-day 83(b) filing windows immediately inside founder and early-employee grant onboarding packets. Missing a fixed filing deadline by even one day locks recipients out of favorable tax treatment permanently.
- Communicating option grant pricing in offer letters before board written consent finalizes the grant risks using an invalid exercise price. State that all equity grants remain subject to formal board approval.
- Letting former employees track short post-departure option exercise clocks unaided causes permanent forfeiture and goodwill damage. Trigger automated offboarding reminders clearly stating exact expiration dates.
- Approving option grants using an outdated fair market value after a priced funding round triggers tax penalties for recipients. Refresh the independent valuation before issuing new option batches.
- Pair raw share counts in candidate equity offers with percentage ownership of fully diluted shares, latest preferred share price, and vesting acceleration terms. Bare share numbers are meaningless without denominator context.
- When offer summaries highlight share counts without explaining vesting cliffs and post-termination exercise deadlines, departing employees lose vested equity unexpectedly; summarize key grant dates plainly inside onboarding docs.

- Modeling employee option exercise costs using strike price alone ignores the alternative minimum tax spread on incentive stock options. Warn holders before large exercises so they estimate potential tax liability in advance.
- Failing to file a Section 83b election within 30 calendar days of an unvested stock grant locks recipients into taxing future appreciation as ordinary income on each vesting date. Trigger automated filing reminders immediately on grant execution.
- Issuing standard domestic stock option grants to employees in foreign jurisdictions can trigger immediate ordinary-income tax on grant or vesting. Require jurisdiction-specific equity sub-plans and tax counsel review before signing offer letters.
- Allowing extended unpaid leaves to run without pausing equity vesting schedules causes cap table software to overstate vested shares at termination. Trigger a cap table vesting hold on HR leave-status changes and reconcile vested counts before issuing separation documents.
- Issuing offer letters promising a fixed strike price months before formal board ratification exposes employees to higher updated valuations and tax penalties. Batch option approvals on a monthly board consent calendar and quote share percentages only until signed.
- When founders model a follow-on priced round using only the new investor share count, an unmodeled pre-closing option pool top-up silently dilutes common holders more than expected. Explicitly model pool expansion targets as part of every term sheet scenario before signing.
- Rounding individual stockholder grants independently to whole shares during splits or conversions creates share-count drift against the authorized pool total. Track exact rational shares internally and apply a single documented rounding reconciliation rule at issuance.
