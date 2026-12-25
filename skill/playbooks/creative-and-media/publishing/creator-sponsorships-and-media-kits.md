---
id: creative-and-media/publishing/creator-sponsorships-and-media-kits
pillar: creative-and-media
subdomain: publishing
tags: [sponsorships, media-kit, creator-economy, contracts, monetization]
file_types: ["*media-kit*"]
---
# Domain Playbook: Creator Sponsorships and Media Kits

*Covers: Creator media kits, brand deal proposals, sponsorship rate cards, creative briefs, and contract checklists.*

## Map
- **Audience & Reach Proof**: Verified 90-day median views/opens (not all-time peaks), demographics, and past conversion wins.
- **Deliverable & Placement Spec**: Exact format (60s mid-roll, newsletter primary, 3x shorts), pinned links, and UTM tracking.
- **Pricing & Package Tiers**: Base CPM/flat rate, bundle discounts, rush fees, and paid-usage / whitelisting add-ons.
- **Usage Rights & Exclusivity Boundaries**: Duration (30/90/365 days), geography, paid ad whitelisting, and category lockouts.
- **Compliance & Revision Caps**: FTC `#ad` disclosure rules, maximum script/cut revision rounds (usually 1-2), and Net-15/30 payment terms.

## Simulate
1. **Median-vs-Average Rate Math**: Audit sponsor pricing using `90-Day Median Views` (exclude top 10% viral outliers) * target CPM (`$20-$50` niche B2B/tech; `$10-$25` broad consumer). Verify quotes don't overpromise unachievable impressions or severely underprice high-intent niches.
2. **Exclusivity & Usage Rights Price Check**: Scan draft contracts for "perpetual worldwide irrevocable usage rights" or "12-month category exclusivity" bundled at base organic rates. Enforce explicit add-on fees (`+25-50%/month` for whitelisting/paid usage; `+50-100%` for exclusivity).
3. **Audience Trust & Brand-Fit Stress Test**: Ask: "Would our top 20% loyal subscribers lose trust if we promoted this product?" Flag opaque crypto, predatory loans, or untested health claims regardless of payout size.
4. **30% Negotiation Fallback Package**: Build a pre-calculated 3-tier quote (Gold multi-touch bundle, Silver core integration, Bronze test placement) so if a sponsor cuts budget by 30%, scope shrinks proportionally instead of discounting unit rate.
5. **Approval SLA & Kill-Fee Audit**: Check campaign timeline for client review bottlenecks (`48-hour feedback window`) and explicit `25-50%` kill-fee protection if the brand cancels after production starts.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Vanity-Metric Media Kit | Quotes 2023 viral spike instead of recent 90-day median | Sponsor ROI misses expectations; zero repeat renewals |
| Perpetual Free Ad-Usage Clause | Contract grants unlimited paid-ad whitelisting at flat rate | Brand runs creator's face in paid ads for years unpaid |
| Unbounded Revision Cycles | Contract says "until client is satisfied" with no cap | Brand demands 6 full re-shoots ruining profit margin |
| Overbroad Category Exclusivity | "No software or productivity tools for 6 months" | Blocks 70% of creator's pipeline for one small deal |
| Missing FTC Disclosure Spec | Ad read blurs editorial recommendation vs. paid placement | Regulatory fines and severe audience backlash |
| Net-60/90 Without Deposit | Full work delivered with zero upfront deposit or late fee | Cashflow crunch; chasing invoices months after launch |

## Edge Cases
- **Performance / Affiliate Hybrids**: Only accept CPA/affiliate-heavy deals when historical click-to-conversion data proves upside *and* a guaranteed base production floor covers creation costs.
- **Scripted Talking Points vs. Authentic Voice**: Convert stiff brand legal copy into creator-voiced bullet points upfront during brief approval so live reads don't sound robotic and tank click-through rates.
- **Multi-Channel Packages**: Always track each channel (`YouTube`, `Newsletter`, `X/LinkedIn`) with separate UTM codes so one underperforming platform doesn't mask a high-ROI channel.

## Personas
- **Brand Marketing Manager**: Needs clear 90-day median data, audience job titles/geo, and tracked conversion proof.
- **Legal / Procurement Reviewer**: Demands W-9/tax forms, clear indemnification, FTC compliance, and usage dates.
- **Loyal Audience Member**: Instantly spots fake enthusiasm or shady sponsors; rewards transparent fit.
- **Creator Business Manager**: Guards exclusivity windows, revision caps, kill fees, and Net-30 cashflow.

## Line-Level & Implementation Checks
- **90-Day Median vs. Peak Metric Audit**: Verify media kit impression/view figures cite `90-day median` (not all-time viral peak or mean) with explicit measurement date and platform source.
- **Deliverable & Placement Specificity**: Check every proposal/SOW line item specifies exact format (`60s mid-roll`, `newsletter primary`), placement window, pinned comment/link, and unique UTM tracking URL.
- **Pricing & Add-On Line-Item Separation**: Confirm `Organic Integration Fee`, `Paid-Social Whitelisting/Usage Rights`, and `Category Exclusivity` are priced as separate line items with explicit durations (`30/90/365 days`), never `"perpetual worldwide"`.
- **Revision Cap & Approval SLA**: Verify contract/brief specifies max `1-2` revision rounds, a `48-hour` brand feedback SLA, and a `25-50%` kill-fee clause if canceled post-production-start.
- **FTC Disclosure & Payment Terms**: Confirm mandatory `#ad` / `Paid Partnership` disclosure language is present and payment terms specify deposit + `Net-15/30` (with late-fee terms) rather than unbounded `Net-60/90`.
- **Package Tier & Rate Math**: Verify 3-tier rate card (`Gold`, `Silver`, `Bronze`) CPM math (`Rate / (Median_Views / 1000)`) is consistent and bundle discounts don't undercut unit floor.

## Verification Commands
```bash
# Flag high-risk contract clauses (perpetual rights, unlimited revisions) and placeholders
rg -in "(perpetual 2>/dev/null |irrevocable|unlimited revisions|Net-60|Net-90|TBD|TODO)" *.md || true
# Verify sponsor tracking links include UTM parameters
rg -n "https?://" *.md 2>/dev/null | rg -v "utm_" || true
# Check CSV rate cards for missing fields or inconsistent CPM math
python3 -c "
import csv, glob
for f in glob.glob('*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() or 'TBD' in c.upper() for c in r):
                print(f, i, r)
"
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always separate *organic integration fee* from *paid-social whitelisting rights* and *category exclusivity* as distinct line items on every quote—brands frequently cut whitelisting instead of haggling down your base rate.
- **Creator Media Kit Showing Raw Followers Without Conversion Data**: When a sponsorship media kit lists only vanity follower counts without geographic breakdown, click-through benchmarks, and past sponsor outcomes, brand buyers discount pricing; include verified audience demographics and average link CTR.
- **Creator Media Kit Reporting Vanity Followers Without Engagement**: Pitching sponsors solely with cumulative follower counts hides declining reach, audience geography mismatches, and weak click-through rates that erode renewal trust. Include recent median views, audience location splits, and verified conversion benchmarks tied to past campaign formats.
- **Creator Media Kits Relying on Vanity Subscriber Counts**: Pitching creator sponsorships using only raw follower counts without verified click-through rates or audience demographics results in non-renewing test buys. Include audited CTR benchmarks and reader job-role breakdowns in media kits.
- **Creator Sponsored Content Hidden Disclosure Non-Compliance**: Placing creator sponsorship disclosures below video descriptions or after social media fold lines violates FTC endorsement guidelines. Place clear unambiguous sponsorship disclosures at the beginning of sponsored content.
- Booking paid creator integrations without specifying revision round caps and approval deadlines lets last-minute brand rewrites push publication past contracted windows. Lock a written brief with one factual-review round and a clear forty-eight-hour approval cutoff before filming starts.
- Signing broad category-exclusivity clauses without defined duration or narrow product scope blocks creators from accepting unrelated software or hardware sponsors for months. Specify exact competitor definitions, bounded blackout dates, and additional fee premiums for exclusivity.
- Pitching sponsors using only raw subscriber counts hides audience geography, engagement depth, and past click performance that buyers need to price placements; include recent median views, demographics, and one sample campaign outcome.
- Pitching sponsors with static media kit PDFs displaying old reach or average open rates creates credibility friction during brand checks. Stamp a clear last-updated date and refresh figures quarterly.
- Reading stiff brand-authored talking points verbatim triggers immediate skip spikes and erodes audience trust. Request key factual bullet points and rewrite sponsor reads in natural host voice.
- Signing branded content sponsorships with open-ended approval clauses lets advertisers request unlimited script edits and re-shoots that stall publishing calendars. Specify a maximum number of included revision rounds and clear turnaround windows in the media kit terms.
- Reading plain sponsor domains without unique UTM links or promo codes leaves both sides blind to campaign ROI at renewal time. Generate distinct tracking links for every issue or video slot.
- Signing flat sponsorship agreements without capping paid whitelisting or perpetual ad-usage rights lets brands repurpose creator likeness indefinitely without extra fees; separate organic post rates from time-bounded paid usage add-ons.
- Accepting vague exclusivity terms without an explicit start date, end date, and narrow product category prevents booking unrelated future sponsors. Time-box exclusivity tightly to the campaign window.
- Include one or two live anonymized examples of past sponsor integrations and audience click results inside media kits. Abstract ad-slot descriptions make brands hesitate to commit first-time budgets.
- Pitching brand sponsors purely with raw subscriber counts leaves buyers unable to verify whether viewers match their target region, job role, or buying intent. Include verified demographic breakdowns, average view duration, past sponsor renewal rates, and concrete deliverable options in the media kit.
- When media kits headline a single outlier viral video instead of median recent performance, sponsors expect unreachable numbers and decline renewals; report rolling 90-day median views alongside audience demographics.
- Pitching sponsors exclusively with cumulative follower totals omits active open rates, average view duration, and link click-through benchmarks that buyers rely on to estimate ROI. Include recent median performance metrics and audience demographics transparently.
- Include verified audience geography, role breakdown, average link click-through rates, and repeat-sponsor renewals inside media kits rather than raw total view counts alone. Brands discount unsegmented vanity metrics during rate negotiations.
- Price paid-ad whitelisting, perpetual repurposing, and exclusivity windows separately inside creator sponsorship agreements rather than bundling them free into organic read fees. Open-ended usage rights lock out competing sponsors for years.
- Placing sponsorship labels in tiny footer text or below the fold obscures paid relationships and risks regulatory penalties. Position plain-language disclosures visibly at the top of sponsored posts and videos.
- When agreements require sponsor approval without a clear turnaround deadline, slow email feedback derails publishing schedules; specify a 48-business-hour review window with deemed approval or shifted go-live dates.
- When paid partnerships hide disclosure labels below fold or inside vague hashtags, viewers feel misled and regulators may flag violations; place a plain-language paid sponsorship notice right at the start.
- Sending sponsored video viewers to a generic brand homepage makes it impossible to distinguish creator-driven conversions from organic search traffic, stalling future renewals. Assign unique vanity URLs, UTM parameters, and promo codes per episode to attribute lift cleanly.
- When sponsorship agreements omit an end date on paid ad whitelisting or likeness rights, brands run sponsored clips indefinitely for a one-time fee; cap usage windows at 30 to 90 days with explicit renewal rates.
- When accepting vague category-exclusivity language in a one-off sponsorship, creators accidentally lock out adjacent non-competing sponsors; list exact named direct competitors and cap the window to the campaign period.

- Disclose paid, gifted, or affiliated material connections using plain terms (`#Ad`, `Sponsored`, `Paid Partnership`) placed visibly before any "more" truncation and both spoken and overlaid in video; burying vague tags like `#sp` or `#collab` fails clear-and-conspicuous compliance.
- When a sponsorship agreement omits a staged cancellation fee or deliverable rollback schedule, a brand pausing the campaign after scripting leaves the creator unpaid for completed work. Tie payment milestones to script approval, rough cut, and publish date with a non-refundable deposit covering pre-production.
- When evergreen video descriptions point to temporary campaign tracking links that expire after thirty days, long-tail viewers hit broken error pages and lose trust. Confirm whether sponsor URLs redirect permanently to a live destination before locking final video copy.
- Quoting flat global sponsorship rates per thousand views without separating regional audience purchasing power triggers unexpected renewal cancellations at budget boundaries. Publish segmented audience geography tiers and lock billing currency in every media kit quote.
