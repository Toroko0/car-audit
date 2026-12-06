---
id: business-and-finance/org-and-governance/vendor-selection-and-rfps
pillar: business-and-finance
subdomain: org-and-governance
tags: [vendor-selection, rfp, procurement, tco, due-diligence]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
