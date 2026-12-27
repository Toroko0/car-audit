---
id: business-and-finance/org-and-governance/performance-reviews-and-leveling
pillar: business-and-finance
subdomain: org-and-governance
tags: [performance-reviews, leveling, calibration, promotions, compensation]
file_types: ["*.xlsx", "*leveling*", "*rubric*", "*calibration*", "*promo*", "*pip*"]
---
# Domain Playbook: Performance Reviews & Leveling

*Covers: Career ladders, leveling rubrics, review cycles, calibration processes, promotion packets, and PIP frameworks.*

## Map
1. **Leveling Axes & Scope**: Define observable scope progression across levels (`L3` task execution -> `L4` feature ownership -> `L5` ambiguous multi-team system -> `L6` org-wide strategy), avoiding vague tenure criteria.
2. **Review Cycle & Inputs**: Map self-review, peer 360 (`3-5` calibrated peers), manager evaluation, objective artifacts (PRs, postmortems, revenue/delivery logs), and calibration committee.
3. **Promotion Gate Clarity**: Distinguish "performing at next level consistently" vs. "rewarding hard work on low-impact tasks."
4. **Underperformance & PIP Fairness**: Verify documented expectations, `30-60 day` concrete milestone support, and HR/legal review before formal termination steps.

## Simulate
1. **Calibration Cross-Manager Parity Test**: Compare two `L5` promo packets from a strict manager vs. a lenient manager:
   - Do both packets show comparable scope, ambiguity handled, and measurable impact, or does lenient manager inflate ratings (`80%` "Exceeds") stealing comp budget from stricter teams?
2. **Recency & Visibility Bias Check**: Trace whether an employee's quiet critical infrastructure win in Month 2 is eclipsed by a loud product launch in Month 11; verify artifact logs cover the full `6-12` month window.
3. **Glue-Work & Non-Promotable Load Audit**: Check if senior-capable staff are trapped doing unrewarded onboarding/triage/doc maintenance ("glue work") that blocks them from qualifying for promotion-level projects.
4. **Title Inflation vs. Market Comp Stress**: Simulate promoting someone to "VP" or "Principal" on startup equity while actual scope matches Senior IC; when hiring externally later, market candidates clash with inflated internal titles.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Tenure-Based Auto-Promos | "2 years as Senior -> Staff" without scope shift | Bloats senior bands; dilutes technical/leadership bar |
| Uncalibrated Manager Inflation | Lenient team gets 2x raises/promos vs. strict team | Top performers on strict teams quit in frustration |
| Surprise Negative Review | Manager praises all year, drops "Needs Improvement" | Destroys trust; legal/HR risk; shocked employee exits |
| Heroics Rewarded Over Prevention | Fixing self-inflicted outages rated higher than reliability | Incentivizes firefighting chaos instead of boring stability |
| Vague Subjectivity in PIPs | "Improve executive presence and proactivity" | Unmeasurable goals feel retaliatory; fails HR fairness checks |
| Promotion Only via Management | Only path above Senior IC is becoming People Manager | Turns great engineers/designers into miserable managers |

## Edge Cases
- **Startup Early-Stage Over-Leveling**: Calling Employee #3 "CTO" or "VP Engineering" breaks org hierarchy when the company reaches 60 people and needs experienced leadership.
- **Stack-Ranking Forced Curves**: Forcing `10%` bottom ratings inside a tight `8`-person high-performing team manufactures toxic politics and sabotages collaboration.
- **Leave / Parental Protection Bias**: Evaluating employees on raw annual count without prorating approved medical/parental leave penalizes protected groups unfairly.
- **Comp Compression with New Hires**: Market salary jumps leave loyal `3`-year employees paid `15%` below new hires at the identical level, triggering silent attrition.

## Personas
- **Strict-Grader Engineering Manager**: Watches their strong team lose promo slots to an inflated peer org without cross-team calibration.
- **Overlooked Glue-Work Contributor**: Keeps builds green and mentors 6 juniors yet lacks a flashy launch bullet for promo packet.
- **Title-Chasing IC**: Pushes for Staff/Principal title without demonstrating cross-team leverage or multiplicative impact.
- **People Ops Calibration Chair**: Enforces evidence-backed level anchors, bias checks, and comp equity bands.

## Line-Level & Implementation Checks
- **Scope-Based Level Anchors**: Verify every level row (`L3`–`L7+`) defines concrete scope, ambiguity, and leverage criteria rather than years-of-tenure rules.
- **Dual-Track IC vs. Management Parity**: Confirm senior IC levels (`Staff`, `Principal`) have equivalent comp bands and promo paths without requiring people-management duties.
- **Evidence-Window & Artifact Coverage**: Check promo packets and review templates for dated artifacts spanning the full `6–12 month` cycle (preventing recency bias).
- **Calibration Distribution & Cross-Team Parity**: Audit calibration sheets for rating skew (`> 20%` variance in "Exceeds" across peer orgs) and verify leave-proration rules are applied.
- **PIP Measurability & Support Gates**: Check every PIP template for objective, verifiable `30–60 day` milestones, weekly check-in cadences, and HR/legal sign-off before issuance.
- **Comp Compression & Band Alignment**: Verify new-hire offer bands against existing employee comp at the same level to flag `> 10%` compression anomalies.

## Verification Commands
```bash
# Scan leveling rubrics, promo packets, and PIP templates for vague subjective language or TBDs
rg -ni "TBD|TODO|executive presence|proactivity|culture fit|years of experience" *leveling* *rubric* *calibration* *promo* *pip* *.md 2>/dev/null || true

# Check calibration/comp CSVs for missing level, rating, or proration fields
python3 -c "import glob, csv; [print(f, i) for f in glob.glob('*calibration*.csv') + glob.glob('*leveling*.csv') for i, r in enumerate(csv.DictReader(open(f)), 2) if not r.get('level') or not r.get('rating')]"
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Applying fixed forced-distribution quotas to groups smaller than ten people forces managers to downgrade strong performers to satisfy a percentage cliff. Replace hard quotas on small cohorts with cross-team calibration anchored to written level rubrics.
- Encourage continuous lightweight impact notes throughout the review cycle rather than drafting annual evaluations from memory alone. Recency bias systematically over-weights the final month of work while overlooking major achievements delivered earlier in the year.
- Using review templates that default to last cycle ratings anchors managers to stale evaluations and masks both rapid growth and newly emerging gaps. Require blank rating fields backed by current-cycle behavioral evidence before a manager can submit the assessment.
- Defining career-ladder levels using subjective adjectives like impactful or strategic without concrete behavioral anchors produces inconsistent promotion calibration across managers. Pair every competency with specific scope indicators and observable work examples.
- Address performance gaps promptly inside regular 1-on-1 check-ins so formal annual reviews never contain first-time negative surprises. Delaying hard coaching until review season erodes psychological safety and leaves zero time to improve.
- Collecting promotion peer reviews strictly from self-selected allies creates blind spots around cross-team friction and stakeholder communication. Balance nominated peers with manager-selected partner reviewers.
- **Performance Reviews Skewed by Recency Bias**: Writing annual performance reviews from manager memory overweights the final six weeks and overlooks major early-year impact. Require a year-round accomplishment log and calibrate ratings against written leveling rubrics.
- Share written next-level scope expectations six months ahead of promotion review cycles and track concrete evidence continuously in 1-on-1 docs. Surfacing unwritten bars during committee week breeds frustration and attrition.
