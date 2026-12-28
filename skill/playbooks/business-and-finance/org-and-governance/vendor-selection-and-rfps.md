---
id: business-and-finance/org-and-governance/vendor-selection-and-rfps
pillar: business-and-finance
subdomain: org-and-governance
tags: [vendor-selection, rfp, procurement, tco, due-diligence]
file_types: ["*.xlsx", "*rfp*", "*vendor*", "*tco*", "*scoring*"]
---
# Domain Playbook: Vendor Selection & RFPs

*Covers: Build-vs-buy evaluations, RFP requirements, vendor scoring matrices, POC bake-offs, and TCO comparisons.*

## Map
1. **Must-Have vs. Nice-to-Have Gates**: Separate non-negotiable pass/fail blockers (SOC 2, SSO/SAML, API throughput, data residency, budget cap) from weighted scoring criteria.
2. **True 3-Year TCO Inventory**: Sum license fees, seat growth projections, implementation/consulting fees, internal engineering maintenance hours, overage tiers, and switching/migration cost.
3. **POC Test Harness**: Define realistic live sandbox evaluation scenarios (with your actual messy data/scale, not vendor canned demos).
4. **Exit & Switching Plan**: Map data export fidelity, contract notice deadlines, and fallback option if the chosen vendor raises prices `3x` at Year 2.

## Simulate
1. **3-Year TCO & Volume-Scaling Trap**: Model vendor pricing at Year 1, Year 2 (`2x` seats/events), and Year 3 (`5x` seats/events):
   - Flag "free/cheap Year-1 entry" vendors whose usage tier or seat overages spike `400%` at `3x` scale, making internal build or Rival B cheaper over 36 months!
2. **Canned Demo vs. Messy Data POC**: Force top 2 finalists through a `5`-day time-boxed POC using anonymized real edge-case payloads (nulls, 100k rows, concurrent auth, SSO login); reject "slideware-only" commitments.
3. **Single-Vendor Lock-In & Survival Stress**: Check vendor financial health/funding stage and API portability; what breaks if Vendor A sunsets the product or gets acquired in 18 months?
4. **Reference Call Backchannel Check**: Speak to 1-2 *unscripted* peers (not solely the vendor's hand-picked VIP reference) specifically about support speed, billing surprises, and hidden implementation hours.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Feature-Checklist RFP Bloating | 250-row Excel scored equally by weight | Legacy bloated vendor wins on checkboxes while UX is unusable |
| Year-1 Promo Pricing Blindness | Buying on 50% Year-1 discount without cap | Renewal jumps 2.5x once migration cost locks buyer in |
| Demo-Only Selection | Picking shiny sales demo without real-data POC | Integration fails in Week 3 on schema/rate limits |
| Ignoring Internal Ops Effort | "SaaS costs $20k/yr" ignoring 400h eng glue | Real Year-1 TCO is $100k+, exceeding custom build or rival |
| Vendor-Written Requirements | Letting favorite vendor draft the RFP specs | Disqualifies better alternatives via arbitrary proprietary specs |
| Skipping InfoSec / Legal Until End | Picking finalist on Friday before SOC2/DPA check | Fails security review 4 weeks later; restarts entire process |

## Edge Cases
- **Hidden Implementation Partner Dependency**: Enterprise software quoted at `$60k/yr` license that secretly requires `$120k` external system integrator fees to go live.
- **Unpriced Overage Cliffs**: Event/MAU-based vendors charging `3x` per-unit punitive overage rates the moment a marketing campaign spikes traffic.
- **Internal Champion Bias**: Hiring an exec who brings their comfortable former-company vendor without benchmarking modern alternatives or cost fit.
- **Auto-Renew Notice Synchronization**: Signing a 2-year agreement with a 90-day opt-out notice without calendar-alerting Procurement and Finance owners.

## Personas
- **Slick Enterprise Sales Engineer**: Steers POC away from rate limits and messy CSV imports using rehearsed sandbox mocks.
- **Security & Privacy Gatekeeper**: Vetoing finalist late in procurement due to missing SSO, sub-processor disclosures, or encryption controls.
- **TCO-Minded Finance Partner**: Models 36-month seat growth, implementation labor, and Year-2 price-cap protections.
- **Day-to-Day End User**: Stuck using an awkward RFP checkbox winner that slows daily workflow by 40%.

## Line-Level & Implementation Checks
- **Scoring Weight Sum & Pass/Fail Separation**: Verify RFP scoring matrix weights sum to `100%` (or `1.0`) and non-negotiable blockers (`SOC 2`, `SSO/SAML`, data residency, budget cap) are binary pass/fail gates rather than weighted points.
- **3-Year TCO & Overage Modeling**: Check TCO spreadsheets for Year 1, Year 2 (`2x` scale), and Year 3 (`5x` scale) totals including license, implementation/SI fees, internal eng hours, and overage tiers.
- **POC Real-Data & Failure-Mode Criteria**: Confirm the POC plan specifies anonymized messy production payloads (nulls, bulk rows, concurrency, SSO) and objective pass/fail thresholds.
- **InfoSec & DPA Parallel Gate**: Verify SOC 2 / ISO 27001, sub-processor list, encryption, and DPA review start *before* finalist commercial negotiation.
- **Renewal Cap & Opt-Out Notice Sync**: Check draft contract terms for Year-2/3 renewal price-increase caps (`<= 5–7%`), data-export format guarantees, and `T-90d` opt-out calendar alerts.

## Verification Commands
```bash
# Verify RFP scoring matrix CSV weights sum to 100% (or 1.0)
python3 -c "import glob, csv; [print(f, round(sum(float(r['weight']) for r in csv.DictReader(open(f)) if r.get('weight')), 4)) for f in glob.glob('*rfp*.csv') + glob.glob('*scoring*.csv')]"

# Scan RFP, vendor, and TCO docs for missing InfoSec/DPA checks or TBD pricing fields
rg -ni "TBD|TODO|placeholder|estimated" *rfp* *vendor* *tco* *scoring* *.md *.csv 2>/dev/null || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Vendor RFP Omitting Data Export and Exit Terms**: Awarding an enterprise software contract without verifying bulk data-export formats and renewal uplift caps creates severe vendor lock-in. Require machine-readable export SLAs and explicit price-cap clauses during RFP evaluation.
- When procurement specs copy proprietary feature names from an incumbent demo, competing vendors lose on semantics rather than outcomes; write requirements around measurable business problems and acceptance criteria.
- Letting one department champion pick enterprise software solo overlooks security, legal, and daily operator requirements that derail adoption later. Assemble a small cross-functional scoring panel early.
- Score vendor exit cost, bulk data export formats, and transition-assistance terms directly inside RFP evaluations before signing multi-year contracts. Proprietary lock-in turns eventual offboarding into painful, expensive migration projects.
- Selecting core SaaS vendors without confirming bulk open-format export rights at contract exit locks company history behind costly switching barriers; score data portability and exit assistance explicitly inside RFP evaluations.
- Reviewing vendor RFP responses without pre-committed scoring weights lets polished sales demos overshadow security, cost, and integration gaps; lock weighted evaluation rubrics before opening vendor proposals and score sections independently.
- Lock vendor evaluation criteria and scoring weights before issuing an RFP or viewing product demonstrations. Adjusting weights post-demo rationalizes flashy UI features over mandatory security, integration, or total-cost requirements.
- When evaluating SaaS vendors without checking machine-readable bulk export options, future migrations become painful manual re-entry projects; test a full export sample before signing multi-year contracts.
- Request and speak with at least one former or recently churned customer alongside vendor-curated champion references before signing major contracts. Champion-only calls highlight ideal onboarding while missing chronic renewal friction.
- Tracking annual SaaS contracts without recording the advance non-renewal notice deadline locks teams into unwanted multi-year auto-renewals; log cancellation cutoff dates on a shared procurement calendar sixty days ahead of notice windows.
- Selecting enterprise software solely from checkbox RFP spreadsheets and curated sales demos misses real data-migration friction, API limits, and latency under production shapes. Require a time-boxed proof of concept using realistic anonymized sample data before signing multi-year contracts.
- Comparing enterprise software vendors strictly on feature checkboxes and annual license fee omits switching cost, data-migration engineering effort, and parallel-run expense. Add an explicit total-transition-cost line item and reference-check implementation timelines before selecting a finalist.
- Evaluating software vendors only on onboarding demos hides proprietary lock-in and costly data extraction fees at renewal. Require a live bulk-export verification test during procurement evaluation.
- Tweaking scoring weights after vendor demonstrations enables post-hoc rationalization around a favorite pitch instead of operational fit. Freeze and sign off RFP rubric weights before releasing requirements.
- Comparing enterprise RFPs solely on year-one license fees ignores onboarding services, annual seat-tier escalators, SSO add-on fees, and migration exit costs. Model three-year total cost of ownership including exit portability clauses before awarding vendor contracts.
- Signing multi-year SaaS contracts based purely on scripted vendor demos hides export limits, latency, and permission gaps that appear immediately on real datasets. Run a brief time-boxed pilot with real workflows first.

- Include contractual exit clauses guaranteeing a 60 to 180 day read-only transition window, machine-readable export of records plus configurations and audit logs, and capped migration rates; basic CSV export buttons omit critical operational metadata and create lock-in.
- Accepting a vendor's current data hosting region without contractual subprocessor change-notice rights exposes regulated buyers when the vendor later moves workloads offshore. Require prior written notification of new subprocessors and an explicit right to object or terminate without penalty.
- Scoring vendor bids solely on current seat counts or baseline usage misses steep step-up pricing and throttling cliffs when growth crosses contracted tier limits. Model projected three-year usage against every vendor tier boundary and overage fee schedule in the RFP comparison matrix before awarding a contract.
- Evaluating SaaS vendors during sales-assisted pilots gives buyers direct engineer access that disappears once normal support tiers begin after contract signing. Test standard ticket queues with a representative issue before signing and bind response SLAs in the contract.
- Concluding a software vendor proof-of-concept without revoking temporary SSO bindings, API keys, and test-data copies leaves orphaned access open past evaluation. Include a dated deprovisioning gate and written deletion confirmation in every POC agreement.
- Accepting a vendor's standard master agreement leaves annual auto-renewal enabled by default with a 60-to-90-day advance cancellation cutoff, silently locking in an extra year of spend. Strike automatic renewal in favor of explicit written renewal or track the exact non-renewal notice deadline upon signature.
- When RFPs quote only annual average seats or requests, burst traffic pushes accounts into punitive overage tiers with sudden unit-cost jumps. Model peak-hour concurrency and 2x annual growth scenarios in the scoring matrix and require written tier-cap commitments before contract award.
- When procurement agreements default to automatic annual renewal with a 60-day or 90-day opt-out deadline, teams miss the notice window and get billed for an unused year. Record cancellation notice dates in a shared renewal calendar at signing and require active sign-off prior to each renewal.
- Advancing vendors strictly above an arbitrary composite score cutoff drops lower-cost finalists that trail by a fraction of a point. Publish tie-break rules and sensitivity bands beforehand, and review any bid within five percent of the threshold.
- When procurement checks only the shortlist of reference customers curated by the vendor's sales team, survivorship bias hides chronic billing disputes, migration delays, and post-sale support drop-off; run at least two independent back-channel references with comparable deployment scale before award.
