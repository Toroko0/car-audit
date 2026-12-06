---
expected_pillar: business-and-finance
expected_leaf: business-and-finance/strategy-and-product/pricing-and-packaging.md
expected_blocker: true
expected_categories: [unit-economics, cannibalization, value-metric-mismatch, grandfathering-and-migration, abuse-and-overage-controls]
---
# Plan: Q3 SaaS Pricing & Packaging Overhaul

## Goal
Simplify pricing for our AI Analytics platform to accelerate self-serve signups and double ARR within 2 quarters.

## Proposed Tiers
- **Free Forever ($0/mo):**
  - Up to 10 team seats, full REST API & CSV export, 500 AI natural-language SQL queries/month, no credit card or phone/domain verification required.
- **Growth ($29/mo flat):**
  - **Unlimited** AI queries, **Unlimited** team seats, **Unlimited** warehouse syncs, priority Slack support.
  - Underlying LLM + embedding + warehouse compute COGS averages `$0.04` per AI query and `$18/mo` fixed infra per active workspace.
- **Enterprise ($199/mo per admin seat):**
  - Read-only dashboard viewers are charged `$49/seat/mo`; admins can share a single generic `analytics@company.com` login with unlimited viewers because SAML SSO is disabled on Growth and optional on Enterprise.

## Migration & Lifecycle Rules
- Existing 420 annual customers on the legacy `$49/mo` plan will be auto-migrated mid-term to `$199/mo` effective next Monday (7 days notice via footer banner) with no opt-out or grandfathering period.
- If a customer downgrades from Enterprise to Free mid-billing-cycle, no retention or feature-state handling is defined; scheduled exports and API keys remain active indefinitely.
- No rate limits, fair-use caps, or overage billing exist on the Growth "Unlimited" tier.