---
id: business-and-finance/finance-and-economics/fundraising-decks-and-data-rooms
pillar: business-and-finance
subdomain: finance-and-economics
tags: [fundraising, pitch-deck, data-room, due-diligence, narrative]
file_types: ["*.pptx", "*.xlsx", "*deck*", "*data-room*"]
---
# Domain Playbook: Fundraising Decks & Data Rooms

*Covers: Seed/Series A/B pitch decks, investor memos, KPI appendices, and diligence data rooms.*

## Map
1. **Cross-Document Reconciliation**: Ensure ARR, customer count, burn, runway, and TAM match identically across the pitch deck, financial model, CRM export, and bank statements.
2. **Evidence-Backed Claim Ledger**: Tag every bold deck claim (`3x YoY growth`, `130% NRR`, `$10B TAM`) to its exact underlying cohort/calculation tab.
3. **Use of Funds -> Next Round Milestones**: Link raise amount directly to the `18-24 month` metrics required to clear the *next* financing bar (e.g., `$1M -> $4M ARR` with `NRR > 110%`).
4. **Data Room Hygiene**: Inventory cap table, corporate charter/bylaws, IP assignment agreements (every founder/contractor), customer contracts, historical P&L, and security/compliance artifacts.

## Simulate
1. **Diligence Contradiction Check**: Pick `3` metrics from the deck (e.g., ARR, Gross Margin, Monthly Churn) and re-derive them independently from raw billing/bank exports:
   - Flag any `> 3%` discrepancy (e.g., deck cites `$1.2M` "run-rate ARR" from one lucky month while audited trailing-12 revenue is `$580k`).
2. **Top-Down vs. Bottom-Up TAM Reality**: Check `SOM = Target_Customers * Realistic_ACV * Realistic_Capture%`; reject lazy `"1% of a $50B market = $500M"` claims without pricing/ICP segmentation.
3. **2-Minute Skim Test**: Read only slide titles + charts in 120 seconds; does the title sequence alone tell the causal story (Problem -> Why Now -> Wedge/Traction -> Economics -> Ask)?
4. **IP & Cap Table Red-Flag Scan**: Verify signed PIIA/CIIA IP assignment agreements exist for 100% of founders, employees, and offshore contractors before sharing data room.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Deck vs. Model Mismatch | Deck says `$2.1M` ARR; spreadsheet shows `$1.6M` | Kills investor trust during diligence; term sheet pulled |
| Vanity "Pipeline" as Traction | Mixing LOIs/waitlists with signed paid ARR | Experienced VCs discount entire deck credibility |
| Missing IP Assignment Docs | Early contractor never signed CIIA agreement | Delays closing 6+ weeks or forces costly remediation |
| Top-Down "1% of $100B" TAM | Macro analyst report pasted as market sizing | Signals founder hasn't segmented real ICP or ACV |
| Raising Without Next-Round Math | Raising $3M burning $220k/mo (13 mo runway) | Runs dry before hitting Series A milestones; bridge trap |
| Unscrubbed Confidential Data | Customer PII or unredacted secrets in shared deck | Violates customer NDAs; leaks competitive pricing/terms |

## Edge Cases
- **LOIs & Pilot Conversions**: Presenting non-binding pilot LOIs as contracted revenue backfires; disclose conversion rate and binding vs. non-binding split transparently.
- **Customer Concentration Risk**: If top 1-2 customers represent `> 35%` of ARR, disclose proactively with expansion/diversification plan rather than letting diligence discover it.
- **Bridge / Down-Round Narrative**: Raising an extension without honest explanation of missed milestones and concrete unit-economic fixes invites immediate pass.
- **Founder Vesting Reset Gaps**: Founders holding 100% vested stock at Series A without re-vesting clauses often triggers mandatory term-sheet condition.

## Personas
- **Associates Doing Model Checks**: Cross-checks deck charts cell-by-cell against the Excel data room and Stripe exports.
- **Skeptical Lead Partner**: Probes why the company didn't grow faster given past capital burned and checks next-round hurdle rate.
- **Diligence Legal Counsel**: Hunts missing founder IP assignments, unapproved option grants, and side-letter liabilities.
- **Pattern-Matching Seed Investor**: Rejects 15-slide buzzword decks lacking sharp wedge, buyer urgency, and bottom-up math.

## Line-Level & Implementation Checks
- **Cross-Artifact Metric Parity**: Verify `ARR`, `MRR`, `Gross Margin %`, `Net Burn`, `Runway Months`, and `Customer Count` match identically (to the same as-of date) across pitch deck slides, investor memo, and financial model tabs.
- **Claim-to-Source Footnote**: Check every quantitative slide claim (`3x YoY`, `130% NRR`, `$10B TAM`, `CAC Payback 9 mo`) cites an explicit as-of date, cohort/denominator definition, and data-room tab reference.
- **Runway vs. Next-Round Milestone Math**: Verify `Raise_Amount / Projected_Monthly_Net_Burn >= 18 months` AND projected ARR/metrics at Month 15–18 clear the next round's hurdle rate.
- **Data Room PII & Redaction Check**: Inspect shared PDFs/CSVs/decks for unredacted customer emails, SSNs/EINs, employee salaries (unless requested), or NDA-protected customer names.
- **IP Assignment & Cap Table Completeness**: Confirm every founder, employee, and contractor listed on payroll/GitHub commits has a signed PIIA/CIIA file in the data room index.

## Verification Commands
```bash
# Scan markdown memos and data-room indexes for unresolved placeholders, TODOs, or broken relative links
rg -n "TODO|TBD|FIXME|\[Insert|\?\?\?" *.md 2>/dev/null || true

# Check XLSX data-room models for formula errors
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
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Delaying Form D submission until an entire round closes misses the federal 15-day window starting from the first irrevocable investor commitment. Track the first sale date separately from final closing and trigger filing immediately.
- Uploading monolithic multi-tab financial workbooks past browser preview size ceilings forces reviewers into blank previews or truncated sheets. Split historical ledgers from executive summary tabs and include a lightweight read-only PDF index alongside source spreadsheets.
- Present transparent monthly cohort retention curves beside headline growth slides inside investor fundraising decks. Hiding softening retention invites sharper valuation discounts once data-room diligence uncovers it anyway.
- Presenting top-down revenue targets derived solely as one percent of a huge addressable market fails investor scrutiny because it hides customer-acquisition capacity, churn, and sales-cycle ramp assumptions. Build bottom-up models driven by rep quotas, historical conversion rates, and measured net revenue retention.
- Organize investor data rooms with numbered folders, consistent YYYY-MM filenames, and a single summary index sheet linking key documents. Unindexed ZIP dumps slow partner diligence and create unnecessary friction.
- Uploading raw payroll, ID scans, or customer exports from foreign subsidiaries into a domestic investor data room can violate regional data transfer laws. Redact personal identifiers or use compliant regional access gates before opening diligence.
- Accepting one extra unaccredited investor above the thirty-five purchaser statutory ceiling under a private placement offering quietly disqualifies the safe-harbor exemption for the entire round. Track accredited verification status in a gated data-room register before accepting any commitment letter.
- When a pitch deck cites gross marketplace transaction volume on the traction slide while labeling it as revenue next to margin percentages, investors question financial literacy during diligence. Label bookings, gross revenue, and net recognized revenue separately with consistent definitions across deck and data room.
