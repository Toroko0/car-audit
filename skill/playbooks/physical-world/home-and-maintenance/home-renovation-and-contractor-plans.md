---
id: physical-world/home-and-maintenance/home-renovation-and-contractor-plans
pillar: physical-world
subdomain: home-and-maintenance
tags: [renovation, contractors, permits, critical-path, budgeting]
---

# Domain Playbook: Home Renovation & Contractor Plans

*Covers: Permitting and inspection gates, trade dependency sequencing (demo -> structural -> MEP rough-in -> drywall -> finishes), long-lead procurement, contingency budgets, lien waivers, and site containment.*

## Map
- **Scope, Specs & Allowances**: Room-by-room finish schedule, fixture model numbers, realistic allowance budgets (vs builder-grade placeholders), and explicit exclusion list.
- **Permits & Inspection Hold-Points**: Zoning/HOA approval, building/electrical/plumbing permits, and mandatory city inspections (footing, framing, rough MEP, insulation, final).
- **Trade Dependency Chain**: Demolition -> structural framing -> HVAC/plumbing/electrical rough-in -> rough inspections -> insulation -> drywall -> tile/cabinets -> trim MEP -> punch list.
- **Contract & Payment Controls**: Milestone-based payment schedule tied to inspected completion (never front-loaded >10–15% deposit), conditional/unconditional lien waivers, and written change-order rules.
- **Habitability & Containment Zone**: Negative-air HEPA zip-walls (lead/asbestos screening pre-1978!), temporary kitchen/bath plan, utility shutoff notice, and dumpster/material staging.

## Simulate
1. **Trade Dependency & Inspection Gate Walkthrough**:
   - Walk the Gantt chart backwards from move-in: if cabinets (`8–12 wk` lead time) are ordered after framing instead of at permit sign-off, or if drywall is hung BEFORE electrical/plumbing rough-in sign-off, the city inspector forces drywall tear-out at owner's expense.
   - Verify stone countertops (`template ONLY after base cabinets are bolted & level`, then `+10–14 days` fabrication) before scheduling plumber sink hookup.
2. **Budget Contingency & Allowance Stress Test**:
   - Check open-wall risk: opening plaster/subfloors in homes >30 years old uncovers knob-and-tube wiring, galvanized pipe rot, or sistering joists in `>60%` of projects. Verify `15–20%` unallocated cash contingency (`25%` for pre-1950 homes) OUTSIDE the base contract bid.
   - Audit "allowances" (e.g., `$1,500` appliance allowance or `$3/sq ft` tile): if real selections cost `$6,000` and `$12/sq ft`, the budget is artificially deflated before Day 1.
3. **Payment vs Earned-Value Curve Check**:
   - Sum cumulative payments before rough inspection: if deposit + demo + framing = `70%` of contract price while `60%` of expensive labor/finishes remain, the owner has zero leverage if the contractor walks or stalls. Cap pre-rough payments at `<= 35–40%` and hold `10%` retainage until final inspection + punch list + unconditional lien waivers.
4. **Live-In Dust, Lead & Utility Outage Simulation**:
   - Simulate living on site during kitchen/bath demo: trace water shutoff duration, temporary fridge/microwave circuit load, bathroom availability, and whether HVAC return vents inside the demo zone will suck silica/lead dust throughout bedrooms (`must seal returns + zip-door negative fan`).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Front-loaded payment schedule (>40% upfront)** | Contractor asks 50% deposit + 30% on demo | Contractor vanishes or stalls on other jobs; owner lacks funds to hire replacement finisher |
| **Ordering long-lead items after demolition** | Cabinets, windows, or custom tile ordered late | Gutted kitchen sits idle 10 weeks waiting on backordered boxes while temporary life drags |
| **Zero written change-order pricing protocol** | Verbal "sure, we can move that wall" | Unpriced scope creep explodes final invoice by 40% with surprise labor markups at closeout |
| **Skipping rough-in permits/inspections** | "Permits just slow things down" | Unpermitted wiring/plumbing voids insurance, fails buyer inspection at resale, and triggers open-wall fines |
| **No subcontractor lien waivers collected** | Paying GC without sub/supplier receipts | GC stiffs lumberyard/plumber; unpaid subs place mechanic's lien on homeowner's title |
| **Demo without pre-1978 lead/asbestos check** | Dry-sanding old trim or scraping popcorn ceiling | Toxic dust contaminates HVAC ducts, carpets, and family blood-lead levels |
| **Unsealed HVAC return in active work zone** | Running central AC/heat during drywall sanding | Fine gypsum dust coats blower wheel, evaporator coil, and every room in the house |

## Edge Cases
- **Asbestos / Lead-Safe RRP Protocol (Pre-1978 Homes)**: Disturbing `>0.6 m²` (`6 sq ft`) interior painted surfaces requires containment plastic, HEPA vacuums, and zero dry sweeping.
- **Hidden Load-Bearing Wall / Undersized Electrical Panel**: Removing a mid-span partition requires engineered LVL beam + point-load footing; adding induction + EV + heat pump requires `200A` service load calculation before rough-in.
- **Subcontractor Walkout / Material Substitution**: Contract must require equivalent-or-better written approval for any out-of-stock substitution (e.g., PEX-A vs CPVC, solid plywood vs particleboard boxes).
- **HOA / Historic District Exterior Moratoriums**: Exterior staging, dumpster street permits, and work-hour curfews (`08:00–17:00 M–F`) can cut weekly crew hours by 25%.

## Personas
- **First-Time Homeowner Renovator**: Needs plain-language milestone gates, verified GC license/GL/workers-comp insurance certificates (`naming owner as additional insured`), and realistic allowance checks.
- **Live-In Family With Kids/Pets**: Needs strict zip-wall containment, daily nail/magnet sweep of driveway/yard, locked tool storage at 17:00, and working toilet/fridge guarantees.
- **Investor / House Flipper on Carrying-Cost Clock**: Needs critical-path procurement locked 4 weeks pre-demo, dual-shift trade overlap check, and zero idle gaps between inspection and next trade.
- **Remote / Out-of-Town Owner**: Needs weekly timestamped photo/video walkthroughs prior to every milestone draw and independent third-party inspector sign-off before releasing checks.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Never release final milestone payment or retainage without signed final building inspection sign-off AND unconditional lien waivers from the GC plus every major sub/supply house.
