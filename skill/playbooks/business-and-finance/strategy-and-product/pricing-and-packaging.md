---
id: business-and-finance/strategy-and-product/pricing-and-packaging
pillar: business-and-finance
subdomain: strategy-and-product
tags: [pricing, packaging, monetization, discounting, willingness-to-pay]
---
# Domain Playbook: Pricing & Packaging

*Covers: Pricing pages, tier matrices, usage-based meters, discount policies, and packaging migrations.*

## Map
1. **Value Metric**: Identify the primary billing unit (seat, active user, API call, workspace, % GMV) and check whether buyer value scales monotonically with it.
2. **Tier Fencing**: Map feature, usage, security, and support gates separating Free, Pro, Team, and Enterprise tiers.
3. **Cost-to-Serve Floor**: List variable COGS per tier (LLM tokens, storage, bandwidth, human support, payment fees) so no usage pattern creates negative margin.
4. **Discount & Contract Rules**: Record list price vs. floor price, approval thresholds, multi-year terms, and annual-vs-monthly split (`15-20%` typical annual discount).
5. **Migration & Grandfathering Plan**: Trace how existing cohorts are handled on price increases (notice window, legacy cap, opt-in upgrade path).

## Simulate
1. **Margin Floor Under Heavy-Tail Usage**: Test the `p99` power user against fixed-price tiers:
   - Formula: `Tier Gross Margin = (Price - (p99_Units * Unit_COGS + Support_Cost)) / Price`.
   - Flag if `p99` user margin drops below `0%` (unbounded LLM/compute on flat `$20/mo` plan) or blended tier margin falls under `70%` for SaaS.
2. **Cannibalization Check**: Simulate a mid-market team (`15` users) choosing between Self-Serve Pro and Enterprise; if Pro covers `95%` of needs including SSO/audit logs, Enterprise ASP collapses.
3. **Seat-Tax Resistance Test**: If pricing per seat, simulate a `50`-person org where only `5` power users collaborate with `45` viewers; verify read-only/guest roles exist so teams do not share logins.
4. **Discount Leakage Audit**: Verify `Realized ACV / List ACV >= 0.75`; check that end-of-quarter discounts do not anchor permanent low renewals.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Unbounded Flat-Rate AI/Compute | "Unlimited" tier on fixed monthly fee | Top 2% power users consume >100% of subscription revenue |
| Misaligned Value Metric | Per-seat pricing on automation that cuts seats | Successful customers shrink spend as product delivers value |
| SSO/Security in Cheap Tier | SAML, RBAC, audit logs priced at `$15/mo` | Enterprise buyers self-serve cheap tier; zero expansion path |
| Too Many Micro-Add-Ons | 8 separate line items for basic workflow | Quote delays, sticker shock, sales friction on small deals |
| Unpredictable Usage Spikes | Pure metered billing with no caps or alerts | Customers fear runaway bills and throttle adoption early |
| Uncapped Legacy Grandfathering | "Locked forever" at beta pricing | Support and infra costs outgrow ARPU; permanent margin drag |
| Ad-Hoc Sales Discounting | Reps give 40-60% off without VP sign-off | Destroys price integrity; anchors low NRR across renewals |

## Edge Cases
- **Multi-Product Bundling Trap**: Bundling a high-COGS partner add-on into a discounted tier causes partner rev-share minimums to exceed net collected price.
- **Currency & Purchasing Power Mismatch**: Hardcoded USD pricing without localized bands or tax/VAT clarity breaks self-serve conversion in EMEA/LATAM/APAC.
- **Annual Prepay vs. Churn Masking**: Heavy upfront discounts for 1-year prepay hide poor product adoption until Month 11 non-renewal wave.
- **Usage Metric Gaming**: Charging per "active project" or "saved report" pushes users to archive/delete items, degrading retention and data lock-in.

## Personas
- **Power-User Cost Outlier**: Automates scripts against an "unlimited" endpoint, triggering `100x` median COGS.
- **Shared-Login Frugal Admin**: Shares one Pro credential across 12 teammates when viewer seats cost full price.
- **Enterprise Security Buyer**: Expects SSO, SCIM, and DPA to justify 3-5x Enterprise uplift over Pro.
- **Quarter-End Sales Rep**: Slashes price by 45% on Dec 30 to hit quota, poisoning Year-2 expansion.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
