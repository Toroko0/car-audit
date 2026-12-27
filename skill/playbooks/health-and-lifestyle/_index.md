# Health & Lifestyle Playbook Router

*Routes audits of fitness, nutrition, sleep, recovery, personal finance, major life decisions, relationships, and daily personal operating systems.*

| Subdomain | Scope & Triggers | Route |
| :--- | :--- | :--- |
| Fitness & Nutrition | Strength, hypertrophy, endurance race blocks, mobility, meal prep, macros, home/travel training | `playbooks/health-and-lifestyle/fitness-and-nutrition/_index.md` |
| Sleep & Recovery | Circadian hygiene, shift work, jet lag, burnout deloads, nervous-system regulation, digital detox, pacing | `playbooks/health-and-lifestyle/sleep-and-recovery/_index.md` |
| Personal Finance | Cashflow budgets, emergency funds, debt payoff, freelance taxes/runway, rent-vs-buy, insurance, estate binders | `playbooks/health-and-lifestyle/personal-finance/_index.md` |
| Decisions & Relationships | Career/life choices, job search & offers, relocation, chore/finance splits, boundaries, caregiving | `playbooks/health-and-lifestyle/decisions-and-relationships/_index.md` |
| Personal Ops | Daily/weekly routines, habit loops, time blocking, password/security hygiene, backups, quarterly reviews | `playbooks/health-and-lifestyle/personal-ops/_index.md` |

## Cross-Cutting Routing Notes
- Load **1 primary leaf** matching the personal domain under review, plus **1 secondary leaf** when plans span physical logistics or financial/legal boundaries (e.g., pair `relocation-and-moving-plans.md` with `playbooks/physical-world/home-and-maintenance/moving-day-and-inventory-checklists.md`, or `major-purchase-and-rent-vs-buy.md` with `personal-cashflow-and-budgets.md`).
- If the artifact is an abstract habit or life plan without concrete schedules, numbers, or safety constraints, route back to `playbooks/_first-principles-fallback.md`.
