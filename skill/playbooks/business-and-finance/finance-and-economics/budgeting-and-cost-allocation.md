---
id: business-and-finance/finance-and-economics/budgeting-and-cost-allocation
pillar: business-and-finance
subdomain: finance-and-economics
tags: [budgeting, cost-allocation, opex, cloud-finops, procurement]
---
# Domain Playbook: Budgeting & Cost Allocation

*Covers: Annual operating budgets, departmental spend plans, cloud FinOps allocations, and cost-reduction audits.*

## Map
1. **Department & Cost-Center Ownership**: Assign exactly one named budget owner (VP/Lead) per line item with explicit monthly variance accountability.
2. **Fixed vs. Variable Split**: Separate committed base obligations (salaries, leases, annual commits) from volume-scaling variable costs (LLM tokens, cloud compute, payment fees, ad spend).
3. **Commitments & Auto-Renewals**: Inventory multi-year vendor contracts, seat minimums, cloud reserved instances, and opt-out notice dates.
4. **Allocation Keys**: Document how shared costs (security tooling, AWS infra, office/ops) are attributed to products or departments so margins aren't distorted.

## Simulate
1. **10x Volume Variable-Cost Check**: Scale active customers/usage by `10x` in the budget sheet; verify per-unit inference, egress, observability (`Datadog`-style log volume), and support costs scale sub-linearly or linearly within gross margin floor (`>= 65%` SaaS).
2. **Zero-Based Justification Test**: Audit every non-payroll SaaS/vendor line `> $1k/mo`; if owner cannot name the active user count and metric moved in last 60 days, flag for cut/downgrade.
3. **Budget Slack vs. Contingency Check**: Verify unallocated contingency (`5-10%` of OpEx) sits in central CFO reserve rather than padded into 8 separate department slush budgets.
4. **Variance & Re-Forecast Trigger**: Test what happens when revenue tracks `15%` below Q1 plan; verify automatic freeze triggers exist on discretionary hiring, travel, and unapproved tooling.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Incremental "Last Year + 15%" | Copying prior budget without usage audit | Preserves zombie tools, unused seats, and obsolete agencies |
| Hidden Cloud/Observability Spikes | Uncapped logs, egress, or LLM token usage | Infrastructure bill doubles overnight on traffic/bot spike |
| Unowned Shared Costs | "General & Admin" absorbs product COGS | Product teams ship expensive features unaware of margin hit |
| Silent Auto-Renewals | Vendor contract auto-renews 60 days pre-term | Locked into unwanted $80k annual contract for unused tool |
| Budget-Spend-It-Or-Lose-It | Q4 spending spree on swag/software | Burns real cash in December solely to protect next year's cap |
| Unstaged Hiring Approvals | Department heads open reqs ahead of revenue | Fixed payroll locks in before Bookings justify headcount |

## Edge Cases
- **Cloud Commit Over-Reservation**: Buying 3-year AWS/GCP savings plans right before an architecture migration or volume drop strands `30-50%` wasted prepay.
- **Seat Creep in Per-Seat SaaS**: Failing to deprovision departed employees or inactive viewer licenses inflates internal SaaS spend `20-35%` annually.
- **Contractor vs. FTE Classification**: Shifting FTE budget into "consultants" masks true headcount burn while often costing `1.3-1.6x` per hour and triggering misclassification risk.
- **Marketing Commitments During Downturn**: Event sponsorships and annual agency retainers signed 9 months ahead cannot flex down when demand softens.

## Personas
- **FinOps / Cost Controller**: Audits unallocated cloud tags, log ingestion spikes, and unused reserved capacity.
- **Empire-Building Dept Lead**: Pads Q1-Q4 budget requests by 25% and rushes December spend so allocation isn't trimmed.
- **CFO During Cash Tightening**: Forces zero-based review of top 20 vendor contracts and freezes non-revenue hiring.
- **Procurement Gatekeeper**: Catches 60-day auto-renewal traps and multi-year escalator clauses before signature.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
