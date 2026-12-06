---
id: knowledge-and-communication/research-and-analysis/competitive-and-market-research
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: [market-research, competitive-analysis, tam-sam-som, positioning, intel]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
