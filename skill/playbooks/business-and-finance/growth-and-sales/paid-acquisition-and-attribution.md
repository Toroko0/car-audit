---
id: business-and-finance/growth-and-sales/paid-acquisition-and-attribution
pillar: business-and-finance
subdomain: growth-and-sales
tags: [paid-ads, attribution, cac, incrementality, roas]
file_types: ["*.xlsx", "*.json", "*attribution*", "*utm*"]
---
# Domain Playbook: Paid Acquisition & Attribution

*Covers: Paid search/social budgets, attribution models, media mix plans, and CAC payback monitoring.*

## Map
1. **Channel-to-Intent Split**: Separate high-intent demand capture (brand/non-brand search) from demand generation (paid social, display, podcasts, sponsorships).
2. **Attribution & Tracking Stack**: Trace click IDs (`gclid`, `fbclid`), server-side conversions, CRM offline conversion sync, and self-reported "How did you hear about us?" fields.
3. **Blended vs. Marginal CAC**: Map spend tiers (`$5k/mo -> $25k/mo -> $100k/mo`) and track marginal CAC per incremental dollar, not historical blended averages.
4. **Creative & Audience Lifecycle**: List ad creative refresh cadence, frequency caps, and negative-keyword/exclusion lists.

## Simulate
1. **Marginal Payback & Brand-Search Audit**: Strip branded search conversions out of paid ROAS before scaling budget:
   - Rule of thumb: Branded search often claims `4-8x` ROAS on users who already knew your name; evaluate **non-brand marginal CAC** and **MER (Marketing Efficiency Ratio = Total New ARR / Total Ad Spend)**.
   - Payback math: `Marginal_CAC_Payback = Marginal_CAC / (Monthly_ARPA * Gross_Margin%)`; flag if scaling doubles marginal payback past `18 months`.
2. **Holdout / Geo-Lift Incrementality Check**: Design a simple geo-holdout or PSA-test check to verify ad platforms are not taking 100% credit for organic renewals or existing pipeline.
3. **Click-to-Paid Lag Reconciliation**: For B2B cycles taking `45-90 days`, verify attribution window doesn't stop at `7-day click`, blinding optimization to actual closed-won revenue vs. cheap junk leads.
4. **Creative Fatigue Simulation**: Check ad frequency (`> 3.5x` in 7 days on small B2B retargeting pools) and verify 3+ fresh creative angles are queued before CPA creeps up `30%+`.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Brand-Search ROAS Illusion | Paying ad agency on total Google Ads ROAS | Budget floods branded keywords while net new pipeline stays flat |
| Optimizing on Cheap MQLs | Bidding for lowest Cost-Per-Lead on Meta/Display | Bot traffic and students fill forms; AE close rate drops to 0.5% |
| Blended CAC Masking Marginal Cliff | Scaling 5x assuming constant historical CAC | Marginal CAC triples past $30k/mo; burns cash silently |
| Platform Double-Counting | Meta + Google + LinkedIn each claim 100% credit | Sum of platform-attributed conversions exceeds actual total signups |
| Broken Offline Revenue Sync | Ad pixels optimize on signup, not paid/SQL | Algorithms hunt freebie seekers instead of paying ICP |
| Zero Tracking Sanity Test | Ad links 404 or strip UTMs via redirects | Spend runs blind for weeks with unattributed "Direct" traffic |

## Edge Cases
- **iOS ATT & Cookie Loss**: Browser-only pixels lose `25-45%` of attribution signal; without server-side conversion APIs and self-reported attribution, top-of-funnel channels get cut prematurely.
- **Retargeting Existing Customers**: Excluding active user lists carelessly wastes spend showing "50% off for new users" ads to paying customers, spiking support complaints.
- **Competitor Trademark Bidding**: Bidding on competitor names triggers mutual bidding wars, driving CPCs `3-5x` higher for both companies.
- **Agency Percentage-of-Spend Misalignment**: Paying agencies `% of media spend` incentivizes scaling low-efficiency budgets unless tied to qualified pipeline / MER targets.

## Personas
- **Platform Ad Algorithm**: Will happily spend 100% of budget on cheapest bot-prone placements if optimized for raw clicks/leads.
- **Self-Serving Attribution Dashboard**: Double-counts multi-touch conversions so every channel looks profitable on paper.
- **CFO Auditing Blended MER**: Notices total revenue barely moved despite doubling "6x ROAS" paid spend.
- **Exhausted Niche Audience**: Sees the identical SaaS banner 14 times in 5 days and hides/blocks the advertiser.

## Line-Level & Implementation Checks
- **Platform Sum vs. Actual Conversions**: Verify `SUM(platform_reported_conversions)` is reconciled against backend `paid_signups` / `closed_won` so multi-touch double-counting does not inflate blended ROAS.
- **Brand vs. Non-Brand Split**: Check campaign naming/SQL `WHERE` clauses separate `brand` search from `non_brand` search before computing marginal CAC and payback.
- **Marginal CAC & Payback Formula**: Inspect spreadsheet/SQL formulas to confirm `CAC_payback_months = CAC / (ARPA * gross_margin)` uses gross-margin-adjusted ARPA, not gross top-line revenue.
- **UTM Parameter Completeness & Casing**: Verify all ad destination URLs in campaign sheets enforce lowercase `utm_source`, `utm_medium`, `utm_campaign`, and `utm_content` without spaces or broken `?`/`&` separators.
- **Attribution Window vs. Sales Cycle**: Check conversion API / SQL lookback windows (`>= 30-90 days` for B2B) rather than `7-day click` defaults that drop closed-won deals.
- **Active-Customer Exclusion Lists**: Confirm retargeting audience configs exclude current paying customer IDs/emails and recent converters.

## Verification Commands
```bash
# Check SQL/JSON attribution configs for hardcoded 7-day lookbacks or missing brand/non-brand filters
rg -n "7 day|7_day|INTERVAL '7|utm_|gclid|fbclid" --glob "*.{sql,json,csv}" . 2>/dev/null || true

# Validate UTM query strings and check for double '?' or uppercase characters in campaign URL CSV
python3 -c "import csv, sys; urls=[r.get('url','') for r in csv.DictReader(open(sys.argv[1]))]; bad=[u for u in urls if u.count('?')>1 or 'utm_source=' not in u or any(c.isupper() for c in u.split('?',1)[-1])]; print('Invalid UTM URLs:', len(bad), bad[:5])" <target_file>

# Reconcile total platform-attributed conversions vs actual backend conversions in attribution CSV
python3 -c "import csv, sys; rows=list(csv.DictReader(open(sys.argv[1]))); plat=sum(float(r.get('platform_conv',0)) for r in rows); actual=sum(float(r.get('actual_conv',0)) for r in rows); print(f'Platform: {plat}, Actual: {actual}, Inflation: {(plat/actual if actual else 0):.2f}x')" <target_file>
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Do not allocate paid budgets solely from last-click attribution, which assigns 100 percent credit to the final brand or retargeting touchpoint; use data-driven or incrementality holdout comparisons so discovery channels are not defunded.
- Summing conversion counts reported independently by each ad platform double-counts multi-touch buyers and overstates ROAS. Reconcile platform claims against one deduplicated source-of-truth checkout ledger.
- Joining ad spend aggregated in one account timezone against revenue timestamps stored in UTC creates artificial daily spikes and drops around midnight and daylight-saving transitions. Normalize both cost and conversion logs to UTC before computing daily payback ratios.
- Buying mobile social ad clicks pointing to unoptimized multi-megabyte hero videos drops visitors before the headline even renders, burning ad spend silently on bounced sessions. Compress hero assets aggressively, defer third-party scripts, and monitor largest contentful paint under three seconds on mobile networks.
- Monitor ad frequency alongside cost-per-acquisition weekly and rotate fresh creative variants whenever frequency climbs past target thresholds inside retargeting pools. Over-exposed audiences tune out ads and drive CPA upward silently.
- When broad-match search campaigns launch without negative keyword lists, budget drains quickly on irrelevant terms like careers, free templates, or login help; audit search-term reports daily during week one and block non-buyer intent.
