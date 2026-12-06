---
id: business-and-finance/strategy-and-product/pivots-and-sunsetting
pillar: business-and-finance
subdomain: strategy-and-product
tags: [pivot, sunsetting, deprecation, migration, sunk-cost]
---
# Domain Playbook: Pivots & Sunsetting

*Covers: Product pivots, feature/API deprecations, tier retirements, and business-line shutdown plans.*

## Map
1. **Trigger & Evidence Ledger**: Document objective metrics proving why the current path fails (retention flattening at `< 15%`, negative unit margin, LTV/CAC `< 1.5x` after `N` iterations) vs. impatience before PMF signal.
2. **Customer & Contract Inventory**: List every active tenant, remaining contract term, SLA commitments, custom integrations, and data export obligations.
3. **Asset Preservation vs. Sunk Cost**: Separate reusable assets (team, domain insight, auth/billing core, customer trust) from legacy code/inventory that must be written off.
4. **Timeline & Comms Sequence**: Map announcement date, new-signup freeze, migration tooling release, read-only window, final shutdown, and data deletion/archive date.

## Simulate
1. **Runway Post-Pivot Check**: Compute remaining cash *after* severance, contract refunds, migration engineering, and `6-9` months of zero new-product revenue; verify `>= 12 months` post-pivot runway exists.
2. **Contractual Liability Audit**: Sum pro-rata refunds or termination penalties across annual prepaid customers if sunset occurs before term end; confirm cash reserve covers 100% of worst-case claims.
3. **Migration Effort Test**: Walk through a non-technical customer's data export and alternative workflow setup; verify export produces usable open formats (CSV/JSON/Markdown), not broken internal IDs.
4. **Dual-Maintenance Trap Check**: Ensure sunset date is hard-enforced; keeping legacy v1 alive for "just 3 VIP accounts" permanently drains `30-50%` of pivot engineering capacity.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Zombie Half-Pivot | Keeping legacy product alive while building new | Team splits focus; both products starve and lose |
| Surprise Shutdown Notice | `< 30 days` warning for production/API users | Reputation destruction, chargebacks, legal disputes |
| Sunk-Cost Escalation | "We spent 18 months on this, give it 2 more Qs" | Burns remaining runway on known dead end; no cash left to pivot |
| Unusable Data Exports | Export lacks attachments, timestamps, or schema | Customers trapped; high support load and public backlash |
| Pivot Without Customer Signal | Changing direction every 6 weeks on 5 opinions | Constant thrash; never reaches minimum sample size to learn |
| Unbudgeted Refund Cliff | Ignoring prepaid annual contracts in cash model | Unexpected refund liabilities cut pivot runway in half |

## Edge Cases
- **Silent VIP Holdouts**: One large customer paying `20%` of legacy ARR threatens churn unless legacy stays open; calculate true opportunity cost of delaying the pivot by 6 months.
- **Compliance Retention Conflict**: Shutting down service vs. statutory audit/tax retention laws (`5-7 years`) requires cold-storage archive plan for billing/audit records even after tenant deletion.
- **API Key & Webhook Blast Radius**: Retiring endpoints without `HTTP 410/Deprecation` headers and proactive owner email alerts breaks downstream customer pipelines silently.
- **Team Morale & Equity Reset**: Pivoting without resetting company narrative, milestones, and expectations triggers key-engineer attrition mid-transition.

## Personas
- **Long-Tail Annual Customer**: Paid 12 months upfront last month and needs either clean migration or pro-rata refund.
- **Sunk-Cost Founder**: Resistant to killing an original product module despite 18 months of flat retention.
- **Integrations Engineer**: Runs automated nightly jobs against your API and misses blog-only deprecation posts.
- **Lead Investor**: Audits post-pivot cash burn, remaining runway months, and falsifiable validation milestones.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
