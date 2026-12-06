---
id: knowledge-and-communication/writing-and-comms/proposals-and-rfp-responses
pillar: knowledge-and-communication
subdomain: writing-and-comms
tags: [proposals, rfp, sales-writing, scoping, procurement]
---
# Domain Playbook: Proposals and RFP Responses
*Covers: Client consulting proposals, enterprise RFP/RFI responses, SOW executive narratives, and commercial bid packages.*

## Map
- **Buyer Problem & Success Criteria**: Mirror the buyer's exact stated pain, constraints, and evaluation weights before pitching capabilities.
- **Compliance Matrix**: Map every numbered RFP requirement (`REQ-01..N`) to exact response section, compliance status (`Full / Partial / Exception`), and proof.
- **Scope, Deliverables & Exclusions**: Define concrete artifacts, acceptance criteria, timeline milestones, client responsibilities, and explicit out-of-scope boundaries.
- **Commercial Structure & Assumptions**: Tie pricing tiers/milestones to assumptions (team access, data readiness, review SLA `<= 3 business days`).
- **Proof & Risk Reversal**: Pair every major claim with quantified past outcomes, named case-study metrics (anonymized if NDA), and onboarding/exit terms.

## Simulate
1. **100% Requirement Traceability Check**: Cross-check every mandatory RFP question, formatting rule (page cap, font, filename, portal fields), and evaluation criterion. Missing 1 mandatory item = automatic disqualification (`0%` pass).
2. **Weighted Score Simulation**: Using the buyer's scoring rubric (e.g., `40% Technical, 30% Experience, 20% Price, 10% Timeline`), estimate score per section and identify any weak section dragging total below `>= 80%`.
3. **Hostile Scope-Creep Walkthrough**: Read deliverables as a buyer trying to get free extra work ("ongoing support", "unlimited revisions", "data migration"). Flag every ambiguous phrase and convert to numeric caps (e.g., `2 revision rounds`, `<= 40h support`).
4. **Assumption-Failure Pricing Stress**: Test what happens to margin if client reviews slip by `+2 weeks` or source data is dirty; verify change-order trigger and hourly/milestone protection exist.
5. **Boilerplate-Leak Scan**: Search for wrong client names, stale dates, generic "world-class solutions" fluff, or contradictory numbers between Executive Summary and Pricing Table.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Copy-Paste Client Name | Wrong company or industry artifact left in footer | Instant loss of buyer trust; signals low attention to detail |
| Vendor-Centric Opening | 2 pages of company history before buyer's problem | Evaluators skim past and score relevance poorly |
| Uncapped Deliverables | "Support until launch" or "all necessary integrations" | Fixed-fee margin collapses into negative territory |
| Silent Non-Compliance | Skips a hard RFP question instead of noting exception | Procurement disqualifies bid during compliance screening |
| Price-Summary Mismatch | Exec summary states `$45k`, table sums to `$52k` | Legal/procurement stalls contract over contradictory terms |
| Unproven Superlatives | "Fastest implementation in market" with zero evidence | Evaluators score claim zero under rubric proof checks |

## Edge Cases
- **Multi-Audience Committee Split**: Technical evaluators want architecture/security specifics while procurement wants TCO, SLAs, and liability caps—one voice fails the other.
- **Short-Turnaround Addendum**: Buyer issues an RFP addendum 48 hours before deadline altering scope; compliance matrix must reflect updated numbering.
- **Dependency on Client Gatekeepers**: Timeline promises 6-week launch without noting client must provision SSO/sandbox by Day 5 or schedule slips day-for-day.
- **Security / AI Data Addendum**: Enterprise RFP includes data-residency or model-training restrictions omitted from standard proposal boilerplate.

## Personas
- **Procurement Compliance Gatekeeper**: Checks mandatory checkboxes, page limits, insurance/cert attachments, and disqualifies incomplete bids mechanically.
- **Technical Evaluation Lead**: Audits architecture realism, security posture, edge-case handling, and whether proposed timeline matches complexity.
- **Economic Buyer / Sponsor**: Reads Executive Summary, ROI payback, risk mitigation, and total cost vs. status quo.
- **Adversarial Contract Redliner**: Hunts for vague commitments to lock into fixed-price SOW obligations.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
