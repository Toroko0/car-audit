---
id: knowledge-and-communication/research-and-analysis/competitive-and-market-research
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: [market-research, competitive-analysis, tam-sam-som, positioning, intel]
file_types: ["*.xlsx", "*.yaml", "*.json"]
---
# Domain Playbook: Competitive and Market Research
*Covers: TAM/SAM/SOM sizing, competitor feature/pricing teardowns, win/loss analyses, buyer-landscape maps, and battlecards.*

## Map
- **Bottom-Up Market Sizing Spine**: Anchor TAM/SAM/SOM in verified buyer unit counts x realistic ACV/ARPU x reachable adoption rate, never top-down "1% of a $500B market."
- **Apples-to-Apples Competitor Grid**: Compare direct rivals, adjacent substitutes, and the "do nothing / spreadsheets" incumbent on identical pricing tiers, seats, and usage bands.
- **Evidence Provenance & Freshness**: Date every pricing page, feature check, job posting, or G2/customer quote (`<= 6 months` for fast-moving SaaS/AI markets).
- **Competitor Counter-Response Modeling**: Predict how incumbents react to entry (bundling, price matching, channel lock-in, FUD) rather than treating rivals as static targets.
- **Win/Loss & Switching Friction**: Separate stated feature gaps from real switching costs (migration pain, procurement lock-in, compliance certs, habit inertia).

## Simulate
1. **Bottom-Up Sizing Sanity Equation**:
   - Compute `SOM = Target_Reachable_Accounts * Realistic_3Yr_Win_Rate * Net_ACV`.
   - Cross-check against public filings, headcount proxies (`employees * ~$150k-$250k rev/head`), or competitor customer counts. Flag sizing claims exceeding `3x` total observable incumbent market revenue without clear net-new category expansion proof.
2. **TCO & Tier Parity Check**: Price Competitor A vs. Competitor B for the *exact same* buyer scenario (`e.g., 25 seats, SSO, API access, 500k events/mo`). Expose hidden "Contact Sales" enterprise gates, mandatory onboarding fees, and overage multipliers.
3. **"Do Nothing" Incumbent Audit**: Compare switching value (`Net_Gain - Migration_Cost - Risk_Cost`) against staying on Excel/email/existing bundle. Require `>= 3x` perceived value or urgent regulatory/cost trigger to overcome inertia.
4. **Source Credibility Weighting**: Audit ratio of primary verifiable facts (hands-on product trial, public pricing/docs, SEC filings, real win/loss interviews) vs. recycled SEO blog listicles and vendor marketing copy.
5. **12-Month Competitor Reaction Simulation**: Ask: "If we win 10% share in segment X, what can Incumbent Y ship or bundle in 90 days to neutralize our wedge?"

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Top-Down "1% of China" TAM | Quotes giant Gartner headline and takes 1% | Zero bottoms-up realism; investors/execs dismiss immediately |
| Checkmark Feature Matrix | Our product has 12 green checks, rival has 4 | Ignores depth, reliability, distribution, and what buyers actually value |
| Stale Marketing-Copy Teardown | Copies competitor homepage claims from 2022 | Misses current pricing model, bundled features, or pivot |
| Ignoring Status Quo Rival | Compares only against VC startups | Loses 60% of deals to "we'll just keep using spreadsheets" |
| Survivorship Review Mining | Cherry-picks 5 angry 1-star rival reviews | Overestimates rival weakness while ignoring high switching barriers |
| Missing Switching Tax | Assumes frictionless customer migration | Underestimates 6-month onboarding and contract lock-in cycles |

## Edge Cases
- **Bundled Ecosystem Predation**: Standalone point tool priced at `$20/seat` competes against a suite vendor (Microsoft/Google/Salesforce) bundling a "good enough" module at `$0` marginal cost.
- **Opaque Usage-Based Pricing Variance**: Rival's base tier looks 50% cheaper until real production concurrency/storage overages flip total bill 2x higher.
- **Private / Stealth Competitor Uncertainty**: Sizing relies on speculative revenue rumors from press releases rather than triangulated headcount, traffic, or customer filings.
- **Regulatory / Geographic Market Fragmentation**: EU/APAC compliance or localization rules cut reachable SAM by `60%` compared to global company counts.

## Personas
- **Skeptical VC / Strategy VP**: Immediately checks bottom-up math (`accounts * ACV`) and asks why incumbents haven't crushed this wedge.
- **Enterprise Sales Rep (Battlecard User)**: Needs 3 honest trap-setting questions and honest places where Rival X actually wins.
- **Procurement / Finance Buyer**: Compares 3-year Total Cost of Ownership including implementation and seat-growth penalties.
- **Hands-On Product Analyst**: Creates trial accounts and inspects actual workflows/docs rather than trusting landing-page hype.

## Line-Level & Implementation Checks
- **Pricing & Feature Provenance Dates**: Every competitor pricing tier, seat limit, and feature cell in comparison tables must carry an explicit `as-of YYYY-MM` date and source URL; flag any cell older than `6 months` in fast-moving SaaS/AI categories.
- **Bottom-Up TAM/SAM/SOM Formula Audit**: Verify market-sizing tables express `SOM = accounts * win_rate * net_acv` with explicit unit definitions (per-seat vs. per-org, monthly vs. annual) and never mix `MRR` with `ARR`.
- **Scenario Parity in TCO Grids**: Confirm every competitor column is priced at the identical user/usage tier (e.g., `25 seats + SSO + 500k events/mo`) rather than comparing Vendor A's Starter tier against Vendor B's Enterprise tier.
- **Broken or Paywalled Source Links**: Check all cited competitor pricing pages, G2/Gartner links, and SEC filings for HTTP `404`, redirect-to-homepage, or login-wall dead ends.
- **"Do Nothing" & Switching-Cost Row Presence**: Confirm competitor matrices include a `Status Quo / Manual` column and explicit migration/lock-in cost rows rather than feature-checkmark-only rows.

## Verification Commands
- `lychee --no-progress *.md` — verifies competitor pricing, docs, and filing URLs resolve without `404` or dead redirects.
- `python3 -c "import csv, glob; [print(f, list(csv.DictReader(open(f)))) for f in glob.glob('*.csv')]"` — inspects market-sizing and competitor CSV exports for missing values or unit mismatches.
- `rg -n "202[0-3]|TBD|TODO|Contact Sales" *.md *.csv 2>/dev/null || true` — flags stale pricing dates, unresolved placeholders, and hidden enterprise pricing gates.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Competitive Analysis Focusing Only on Direct Incumbents**: Benchmarking strictly against named direct software rivals overlooks the non-consumption status quo such as spreadsheets, manual emails, and internal scripts that actually win most deals. Include workaround substitutes and do-nothing cost estimates in every competitive teardown.
- **Competitive Analysis Relying on Undated Pricing Snapshots**: When competitive matrices cite vendor pricing or feature tiers without capture dates and plan URLs, stale data misleads positioning decisions; timestamp every competitor data point and re-verify before strategic reviews.
- **Competitive Feature Checklists Driving Product Bloat**: Treating a competitor feature-comparison matrix as a build backlog without validating customer demand bloats the product with unused capabilities. Weight competitive gaps by verified buyer urgency and win-loss interview evidence.
- **Competitive Analysis Market Leader Feature Copying Bias**: Copying feature matrices directly from market leaders without analyzing discontinued features introduces legacy bloat. Audit user engagement data for competitor features before adopting them into roadmap plans.
- **Survey Analysis Ignoring Non-Response Selection Bias**: Extrapolating product roadmap priorities from voluntary email survey replies without weighting against the full customer base over-represents vocal enthusiasts and disgruntled outliers. Report response rates alongside demographic comparisons against the target population before drawing general conclusions.
- Sizing product demand directly from hypothetical interview answers asking whether users would buy leads to severe overestimates of willingness to pay. Validate demand through behavioral commitments such as deposits, waitlists with card holds, or paid pilot letters of intent.
- When competitive comparison tables mismatch plan tiers, sophisticated buyers spot the imbalance immediately and distrust every claim; compare equivalent price bands and mark paid add-ons transparently.
- Building comparison battlecards where your product receives every green checkmark while rivals receive none signals obvious marketing spin and fails skeptical buyer reviews. Acknowledge where competitors genuinely excel alongside your specific segment advantages and migration tradeoffs.
- Stamp every competitive feature matrix and pricing row with the exact capture date and source link, scheduling quarterly refreshes. Undated comparison tables mislead sales teams into quoting obsolete competitor tiers during live buyer calls.
- Benchmarking exclusively against named direct software rivals misses the largest incumbent competitor: spreadsheets, manual email, or doing nothing; include status-quo workarounds inside every buyer comparison matrix.
- Comparing rival products solely on feature checklists misses aggressive pricing-model disruptions such as usage-based or open-core tiers that capture budget faster; record unit pricing structures alongside capability comparisons.
- Segment competitor pricing comparisons by specific target geography, currency, and billing tier rather than relying on blended headline averages. Regional discounts and localized bundles shift actual market positioning sharply.
- Run a hands-on trial completing one core end-to-end user task inside competitor products rather than relying solely on marketing feature checklists. Two vendors checking the same checkbox often differ dramatically in usability and setup effort.
- Studying only surviving market leaders without interviewing churned customers or failed entrants creates survivorship bias that copies incidental traits rather than decisive differentiators. Include lost-deal interviews and discontinued products inside every competitive scan.
- Starting trendline graphs immediately after a temporary slump inflates apparent recovery slope and misleads planning. Show consistent multi-year windows or mark cyclical baselines explicitly.
- Summing addressable counts across overlapping vertical and role categories inflates total target accounts substantially. Deduplicate mutually exclusive segments before sizing revenue opportunity.
- When stakeholder summaries highlight only supportive user quotes, teams double down on fragile hypotheses; reserve one dedicated slide for the strongest counter-evidence and unresolved buyer doubts.
- Extracting strategy rules exclusively from current winners ignores defunct firms that tried the same playbook and failed. Include churned or exited competitors in historical cohort comparisons.
- When customer research interviews only active paying users, findings miss why prospects churned or chose rivals; deliberately reserve a quota of interviews for lost deals and recent cancellations.
- When strategic bets rest on fewer than a handful of conversations inside one friendly network, confirmation bias dominates findings; widen sampling across distinct segments before declaring market demand validated.
- Estimating addressable revenue by multiplying a huge global category by an arbitrary small fraction bypasses real unit economics and buyer counts. Build bottom-up estimates from reachable accounts times realistic price.
- Claiming a startup only needs one percent of a giant global industry total ignores real buyer eligibility, pricing ceilings, and channel reach. Build bottom-up market sizing from verified target-account counts multiplied by realistic annual contract values and achievable conversion rates.
- Gathering market demand estimates exclusively from social media followers or online tech forums over-represents early adopters while missing mainstream buyers with opposite price and usability priorities. Stratify outreach across representative target channels.
- When interview prompts suggest the desired answer, polite participants confirm features they will never actually buy; ask neutral past-behavior questions grounded in what users already did recently.
- Comparing only public list prices masks default annual discounts, bundled credits, and negotiated enterprise tiers. Normalize competitor pricing across identical billing terms, seat counts, and add-on requirements.
- Scaling a general consumer panel to a narrow enterprise buyer persona silently hits a quota cliff where bots and non-buyers fill remaining responses. Enforce role-verification screening questions, cap completion rates, and cross-check findings with direct customer interviews.
- When win/loss analyses rely strictly on CRM dropdown loss reasons entered by sales reps, "price" masks real product gaps, missing integrations, or poor onboarding; supplement CRM tags with recorded buyer interviews or verbatim call snippets coded independently.
