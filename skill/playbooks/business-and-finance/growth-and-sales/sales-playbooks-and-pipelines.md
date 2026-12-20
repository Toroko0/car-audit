---
id: business-and-finance/growth-and-sales/sales-playbooks-and-pipelines
pillar: business-and-finance
subdomain: growth-and-sales
tags: [sales-pipeline, qualification, forecasting, discovery, deal-desk]
file_types: []
---
# Domain Playbook: Sales Playbooks & Pipelines

*Covers: CRM stage definitions, discovery scripts, MEDDPICC/SPICED qualification, Mutual Action Plans, and forecast reviews.*

## Map
1. **Buyer-Verified Stage Exit Criteria**: Check whether each pipeline stage (`Discovery -> Demo -> Validation -> Legal/Procurement -> Closed Won`) advances on *buyer actions* (NDA signed, pilot criteria agreed, procurement ticket ID) rather than seller wishes ("sent proposal").
2. **Qualification Framework**: Verify budget/economic buyer, quantified pain, decision process, timeline trigger, and competitor status are captured before forecasting Commit.
3. **Mutual Action Plan (MAP)**: Trace backward from buyer's target go-live date across InfoSec, DPA/legal redlines, pilot sign-off, and PO issuance.
4. **Deal Desk & Approval Guardrails**: Map non-standard terms (custom SLAs, payment net-90, opt-out clauses) to required approvers.

## Simulate
1. **Pipeline Coverage & Win-Rate Reality Check**: Compare `Open_Qualified_Pipeline / Quota_Target`:
   - If historical win rate from Stage 2 is `20%`, pipeline coverage `< 4x` cannot hit quota mathematically; flag `1.5-2x` coverage as guaranteed miss.
2. **Stage Aging & Zombie Deal Audit**: Flag deals sitting `> 2x` median stage cycle time with no scheduled next meeting; verify reps do not carry stale deals for 3 quarters to pad coverage.
3. **Single-Threaded Champion Stress**: Simulate the primary contact going silent or losing internal budget priority; verify multithreading into Economic Buyer and InfoSec/Ops before Stage 3.
4. **End-of-Quarter Sandbagging & Pull-Forward Check**: Audit discount spike in Week 12 of quarter; verify pulled-forward deals do not gut Q+1 pipeline or create immediate Year-1 non-adoption churn.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Seller-Action Pipeline Stages | "Demo Done" or "Quote Sent" counts as 60% | Pipeline inflated 3x with unengaged prospects; misses forecast |
| Demo-First Discovery Skip | AE runs 45-min feature tour before pain discovery | Prospect says "looks cool, send pricing" and ghosts forever |
| Unpriced InfoSec & Legal Lag | Forecast closes Q2; InfoSec starts June 20 | Deal slips to Q3/Q4; misses quarterly revenue guidance |
| Single-Threaded "Happy Ears" | Rep trusts friendly mid-level user's "yes" | Economic buyer vetoes budget at final signature stage |
| Missing Pilot Success Criteria | Free 30-day POC with no written pass metrics | POC drags 90 days; prospect extracts free work then declines |
| Quota-to-Capacity Mismatch | AE quota = 2x realistic territory pipeline | Chronic rep turnover; desperate discounting on bad-fit accounts |

## Edge Cases
- **Procurement Fiscal-Year Freeze**: Targeting Q4 close when buyer's finance team locks new vendors 3 weeks before fiscal close causes guaranteed slip unless PO starts 45 days prior.
- **No-Decision Competitor**: Over 40% of B2B pipeline loses to "do nothing," not a rival vendor; playbooks without urgency triggers ("cost of inaction") fail late-stage.
- **Channel vs. Direct Attribution Collision**: Inbound prospect already talking to a partner creates commission split conflict unless CRM rule timestamping is enforced.
- **Custom Engineering Commitments**: Rep verbally promises roadmap feature "by Q3" without PM sign-off, creating legal breach or forced distraction later.

## Personas
- **Optimistic "Happy-Ears" AE**: Keeps 9-month dead deals in Commit because the champion still replies "circle back next month."
- **Silent Economic Buyer**: Never joins a call until redlines hit legal, then cuts scope or kills the deal.
- **Overburdened SE**: Pulled into unqualified early demos because discovery gatekeeping is missing.
- **Strict CRO / RevOps Lead**: Audits stage aging, multi-threading count, and historical conversion math.

## Line-Level & Implementation Checks
- **Buyer-Action Stage Exit Criteria**: Verify every pipeline stage transition requires an observable buyer commitment (e.g., mutual NDA executed, technical validation criteria signed, procurement ticket opened), not seller activity ("sent deck").
- **MEDDPICC / SPICED Field Completeness**: Check Commit-forecasted deals for non-empty Economic Buyer identity, quantified pain/ROI, decision process steps, and paper-process timeline.
- **Stage Aging & Ghost-Deal Threshold**: Flag any opportunity sitting `> 2x` median stage duration with zero scheduled next-step calendar event.
- **Multi-Threading Minimum**: Verify Stage 3+ enterprise deals (`>= $25k` ACV) have `>= 2` engaged buyer contacts across business and InfoSec/procurement.
- **POC Success Criteria & End Date**: Confirm every pilot/POC Mutual Action Plan specifies written pass/fail metrics, a hard end date (`<= 30 days`), and pre-agreed commercial pricing upon pass.
- **Deal-Desk Approval Mapping**: Verify non-standard terms (Net-60/90, custom SLA, termination for convenience, roadmap commitments) map to explicit Finance/Legal/PM approvers.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **CRM Pipeline Defining Stages Without Buyer-Verified Exit Criteria**: When CRM pipeline stages advance based on rep actions like demo sent rather than buyer commitments, forecasts bloat with dead deals; require verifiable buyer-side exit criteria for every stage transition.
- **Unqualified Deals Inflating Late-Stage Sales Pipelines**: Advancing enterprise opportunities to late forecast stages without verifying economic buyer access and a mutual close plan fills pipelines with stalled deals. Enforce objective stage-exit criteria before moving opportunities forward.
- **Sales Pipeline Stages Lacking Verifiable Buyer Exit Criteria**: Advancing CRM deals between stages based on rep intuition or completed internal demos rather than objective buyer actions inflates quarterly forecasts with stalled opportunities. Require verifiable exit criteria such as written champion alignment, security review kickoff, or mutual action plan confirmation at each stage gate.
- Allowing sales reps to close lost CRM opportunities under vague labels like other or timing prevents product and marketing teams from diagnosing real pricing, feature, or competitor gaps. Enforce a concise required closed-lost taxonomy paired with a short mandatory note.

