---
id: business-and-finance/strategy-and-product/pricing-and-packaging
pillar: business-and-finance
subdomain: strategy-and-product
tags: [pricing, packaging, monetization, discounting, willingness-to-pay]
file_types: ["*.xlsx", "*pricing*", "*packaging*"]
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

## Line-Level & Implementation Checks
- **p99 Power-User Margin Floor**: Check `Tier_Gross_Margin = (Price - (p99_Units * Unit_COGS + Support_Cost)) / Price` for every flat-rate or "unlimited" tier to ensure `p99` usage cannot drive negative margin.
- **Annual vs. Monthly Discount Arithmetic**: Verify every annual price equals `Monthly_Price * 12 * (1 - Annual_Discount%)` consistently across pricing page copy, billing config, and quote sheets.
- **Tier Fence & Cannibalization Check**: Inspect feature matrix rows to confirm Enterprise security/compliance gates (`SAML SSO`, `SCIM`, `Audit Logs`, `Custom DPA`) are not bundled into Self-Serve Pro.
- **Seat vs. Viewer Role Separation**: Verify per-seat plans define read-only/guest roles (free or low-cost) so orgs do not share credentials.
- **Discount Floor & Approval Threshold**: Check quote/discount policy specifies exact `floor_price` per tier and mandatory VP/CFO approval above `20%` off list.

## Verification Commands
```bash
# Audit pricing CSV/XLSX matrices for formula errors, NaNs, or TBD prices
rg -n "TBD|TODO|#REF!|#DIV/0!|#VALUE!|NaN|Unlimited" *.csv *.md 2>/dev/null || true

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
- **Legacy Pricing Grandfathering Without Sunset Clause**: When a pricing migration promises forever grandfathering without a defined sunset or usage cap, legacy plans accumulate technical debt and distort unit economics; set a fixed transition grace period with clear upgrade incentives.
- **Commercial NNN Lease CAM Uncapped Spike**: Signing a Triple Net (NNN) commercial property lease without negotiating annual caps on Common Area Maintenance (CAM) expenses leaves tenants vulnerable to massive budget spikes. Fix: Negotiate a cumulative annual cap (e.g., max 5% per year) strictly on controllable CAM expenses in lease agreements.
- **Concurrent Coupon Stacking Exploit**: Processing promotional discount codes without atomic database locks allows buyers to issue parallel API calls that stack mutually exclusive percentage-off coupons on a single cart. Fix: Wrap cart discount validation inside an isolated database transaction with a SELECT FOR UPDATE row lock.
- **Double Charge Webhook Retry**: Executing order fulfillment logic directly inside payment gateway webhook receivers without checking if the event id was already processed leads to duplicate orders on webhook retries. Fix: Record incoming webhook event IDs in an idempotent storage table and drop duplicate event deliveries immediately.
- **Grandfathered Tier Discount Collision**: Applying a flat percentage marketing discount to a legacy grandfathered tier can inadvertently reduce the price below the unit cost. Fix: Enforce a hard minimum price floor check in the billing engine before finalizing any stacked discounts.
- **Multi Currency Rounding Drift**: Converting cart item prices between currencies using standard floating-point arithmetic introduces fractional cent rounding errors that cause cart totals to mismatch line item sums. Fix: Perform all monetary calculations using arbitrary-precision decimal types (like BigDecimal) and apply banker's rounding at the item level.
- **Personal Guarantee Unlimited Exposure**: Signing a commercial lease with an un-capped personal guarantee exposes executive personal assets to full remaining lease liabilities if the business defaults. Fix: Replace unlimited personal guarantees with a rolling 'Good-Guy Clause' or negotiate a capped 12-month burn-off guarantee.
- **Indefinite Legacy Plan Grandfathering Erodes Unit Margins**: Grandfathering early subscribers onto flat-rate legacy plans indefinitely after underlying compute or licensing costs rise locks active heavy users into negative-margin cohorts. Define time-boxed legacy pricing transitions with usage caps and clear migration incentives to current tiers.
- **Pricing Tier Proliferation Paralyzing Buyer Self-Selection**: Offering five or more overlapping pricing plans with dense feature-check matrices forces prospective buyers to decode artificial limits and stalls checkout decisions. Consolidate packaging into three clear buyer-persona tiers anchored on one transparent primary value metric.
- **SaaS Leap Year Proration**: Calculating subscription proration based on strict calendar days during February in a leap year causes unexpected billing discrepancies for mid-month upgrades. Fix: Use a standardized day-count convention (e.g., 30/360) for all monthly billing proration.
- **SaaS Tiered Usage Pricing Overage Tier Rounding Gap**: When defining tiered usage-based pricing models, failing to specify fractional unit rounding rules across tier thresholds creates invoice calculation discrepancies; define explicit ceiling or floor rounding rules for usage metrics.
- **Permanent Legacy Pricing Locks Blocking NDR Growth**: Grandfathering early-adopter plans indefinitely without a sunset horizon forces teams to support fragmented billing SKUs and suppresses net dollar retention. Time-box legacy price locks to 12 or 24 months and migrate cohorts with advance notice.
- Offering flat-rate unlimited pricing on a product with linear third-party API or LLM inference costs creates unbounded negative gross margins on heavy users. Include explicit usage allowances or tiered overage billing aligned with marginal cost.
- Failing to submit qualified construction invoices before the Tenant Improvement (TI) allowance expiration deadline in a lease contract results in forfeiting landlord reimbursement funds. Fix: Track TI allowance drawdown deadlines in project management timelines and submit partial reimbursement claims progressively.
- Displaying annual-only monthly equivalents in large text while burying total upfront yearly charges in tiny footnotes erodes buyer trust and triggers unexpected billing chargebacks at checkout. Show total billed amount clearly beside the monthly effective rate and make the monthly-versus-annual toggle explicit.
- When packaging separates tiers by frustrating arbitrary limits rather than clear value metrics, small teams churn instead of upgrading; align tier boundaries with customer scale or collaboration complexity.
- Offering flat unlimited plans with zero usage, seat, or workspace scaling metric caps expansion revenue even as mature customers derive ten times more value each year. Align tier boundaries directly with a transparent value metric that grows naturally alongside customer success.
- When migrating pricing tiers, define explicit sunset horizons and migration incentives for legacy plans rather than grandfathering custom SKUs indefinitely. Permanent plan sprawl multiplies edge cases in billing logic, entitlements, and support runbooks.
- Permanently grandfathering legacy customers on unlimited usage tiers while infrastructure costs grow erodes blended gross margins over time; cap grandfathered terms to fixed renewal windows with transparent migration paths to sustainable tiers.
- Honor existing signed billing terms through their current contract cycle and communicate upcoming price updates at least 60 days ahead with clear value rationale. Sudden mid-term billing jumps trigger immediate chargebacks and public backlash.
- When legacy pricing tiers stay open indefinitely with no sunset date, billing complexity and support overhead grow with every new launch; cap grandfathering with a clear renewal window and provide an incentive-backed migration path.
- Send proactive usage threshold alerts at 75 and 95 percent of included quotas plus offer optional hard spending caps on metered plans. Surprise overage invoices spark instant churn and refund disputes.
- Keep baseline account security controls such as MFA, audit exports, and SSO reasonably accessible across standard business tiers rather than hiding basic safety solely behind top enterprise minimums. Punitive security paywalls trigger backlash and block mid-market adoption.
- Permanently grandfathering every early customer onto retired pricing tiers creates an exploding matrix of custom entitlements that slows feature launches and depresses expansion revenue. Define time-boxed legacy protection windows with clear migration incentives onto current packaging tiers.
- Approving deep last-week discounts routinely trains procurement teams to delay signatures until quarter-end and erodes baseline ACV. Cap rep discount bands and trade concessions strictly for multi-year terms.
- Billing full per-seat fees for passive read-only viewers incentivizes teams to share screenshots or single logins instead of inviting colleagues, halting internal expansion loops. Separate creator seats from free or low-cost viewer tiers so sharing drives organic adoption.
- Billing full seat rates for occasional dashboard viewers prompts teams to share screenshots or single logins instead of inviting colleagues. Offer free read-only observer seats to drive internal adoption.
- When charging full paid-seat fees to teammates who only view reports or leave comments, champions hesitate to share links internally; offer free read-only viewer seats to fuel organic workspace expansion.
- Offering human live-chat support to unlimited free-tier signups drains engineering and support capacity without matching conversion revenue; restrict free plans to community docs and self-serve onboarding while reserving live support for paid tiers.
- Moving legacy subscribers directly onto higher pricing models on short notice breaks budget expectations and drives renewal cancellations. Publish an explicit grandfather period and renewal notice timeline.
- Differentiating paid tiers only by arbitrary minor limits that buyers rarely hit keeps paying accounts anchored on the entry plan and stalls expansion revenue. Gate higher tiers on distinct organizational capabilities such as SSO, audit logs, or shared governance.
- Using steep flat tier jumps without overage warnings causes loyal customers crossing a usage line by one unit to see doubled invoices. Smooth step bands and send proactive alerts at 80 percent usage.

- Choose a value metric that scales with realized customer value (seats for collaborative tools, consumption for throughput tools), and use hybrid base-plus-usage packaging when pure usage pricing creates unpredictable revenue or customer bill shock.
