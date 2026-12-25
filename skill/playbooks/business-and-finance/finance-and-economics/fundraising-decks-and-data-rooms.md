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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Assembling Investor Data Rooms After Term Sheet**: Waiting until after a term sheet is signed to gather cap tables, IP assignments, and material contracts delays legal closing and invites valuation re-trading. Assemble a complete, indexed due-diligence data room before starting investor pitches.
- **Fundraising Data Room Mixing Draft Forecasts With Audited Actuals**: Uploading unlabelled working spreadsheets alongside finalized financial statements in an investor data room triggers confusion and credibility loss when revenue or burn figures fail to reconcile across tabs. Separate actuals from projections clearly, lock formula references, and include a versioned index with reconciliation notes.
- Presenting top-down revenue targets derived solely as one percent of a huge addressable market fails investor scrutiny because it hides customer-acquisition capacity, churn, and sales-cycle ramp assumptions. Build bottom-up models driven by rep quotas, historical conversion rates, and measured net revenue retention.
- Highlighting ever-rising cumulative signup charts obscures plateauing monthly growth and damages credibility with experienced investors. Always pair cumulative curves with monthly active or net-new cohort charts.
- Defining ARR differently between pitch deck slides and underlying financial models triggers immediate red flags during investor diligence. Include a single KPI glossary reconciling every deck chart to raw ledger tabs.
- Uploading outdated spreadsheet snapshots alongside current pitch deck charts inside an investor diligence room creates metric contradictions that erode founder credibility mid-term-sheet. Maintain a single versioned master model with locked changelog dates across all shared artifacts.
- Uploading raw customer export spreadsheets or signed contracts containing personal contact data into investor data rooms exposes sensitive PII during diligence reviews; scrub identifiers and gate sensitive folders behind staged NDAs.
- When older draft models stay inside shared investor data rooms after revisions, diligence reviewers spot mismatched numbers and question reporting rigor; archive superseded files into an internal folder outside investor access.
- Cross-check headline metrics in pitch decks directly against historical bank statements, billing exports, and financial model tabs before granting investor data-room access. Unexplained variances between deck slides and accounting ledgers immediately trigger trust discounts during diligence.
- Organize investor data rooms with numbered folders, consistent YYYY-MM filenames, and a single summary index sheet linking key documents. Unindexed ZIP dumps slow partner diligence and create unnecessary friction.
- Uploading mixed draft financials, unsigned agreements, and stale cohort exports into unsorted folders slows investor diligence and raises execution red flags. Maintain a clean numbered folder index with locked PDF exports, dated filenames, and a single summary sheet of key metrics.
- Present transparent monthly cohort retention curves beside headline growth slides inside investor fundraising decks. Hiding softening retention invites sharper valuation discounts once data-room diligence uncovers it anyway.
- Presenting ambitious five-year revenue projections without linking growth to hiring, conversion, and churn assumptions undermines credibility in partner meetings. Include a clean driver tab tying every target to unit inputs.

- Delaying Form D submission until an entire round closes misses the federal 15-day window starting from the first irrevocable investor commitment. Track the first sale date separately from final closing and trigger filing immediately.
- Publishing fundraising terms or deck links publicly breaks private offering exemptions that prohibit general solicitation. Restrict data room access to authenticated prospective investors and track every distribution channel.
- When new employee option grants are approved by the board before updating the shared diligence cap table, investors price dilution on stale share counts and trigger last-minute term sheet revisions. Reconcile the cap table against board minutes immediately after every equity grant event.
- Uploading raw payroll, ID scans, or customer exports from foreign subsidiaries into a domestic investor data room can violate regional data transfer laws. Redact personal identifiers or use compliant regional access gates before opening diligence.
- When fundraising data rooms rely on default folder sharing permissions, prospective reviewers can download and forward confidential documents outside the NDA boundary. Configure view-only access with watermarking, disabled bulk downloads, and time-boxed expiry by default before inviting investors.
- Uploading unredacted customer exports or contracts containing European resident personal data into an external investor data room creates an unauthorized cross-border disclosure. Anonymize or aggregate individual identifiers and verify data transfer safeguards before granting diligence access.
- Pairing a confidential diligence folder with a default shareable link that permits unrestricted forwarding defeats NDA traceability when prospective investors circulate materials outside the approved roster. Require individual email-gated view permissions with download controls and periodic access audits prior to sharing financial files.
- Relying on passive folder expiry dates alone lets declined investors retain downloaded copies of sensitive financial models and customer exports. Disable bulk downloads in early diligence tiers, enable recipient watermarking, and revoke access immediately upon pass.
- Sending unwatermarked pitch decks and open data room links during a fundraise encourages uncontrolled forwarding to competitors and wastes diligence bandwidth on unqualified inquiries. Issue named read-only viewer links with download restrictions, watermarking, and automatic expiry dates.
- Accepting one extra unaccredited investor above the thirty-five purchaser statutory ceiling under a private placement offering quietly disqualifies the safe-harbor exemption for the entire round. Track accredited verification status in a gated data-room register before accepting any commitment letter.
- Updating financial cohort tables inside a live data room without logging a revision note makes metrics clash with PDF decks already circulated to partners, stalling diligence trust. Date-stamp every folder update and send a short changelog with changed rows.
- When a pitch deck cites gross marketplace transaction volume on the traction slide while labeling it as revenue next to margin percentages, investors question financial literacy during diligence. Label bookings, gross revenue, and net recognized revenue separately with consistent definitions across deck and data room.
- Uploading monolithic multi-tab financial workbooks past browser preview size ceilings forces reviewers into blank previews or truncated sheets. Split historical ledgers from executive summary tabs and include a lightweight read-only PDF index alongside source spreadsheets.
