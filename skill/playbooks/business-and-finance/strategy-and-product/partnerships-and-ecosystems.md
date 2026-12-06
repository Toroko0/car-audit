---
id: business-and-finance/strategy-and-product/partnerships-and-ecosystems
pillar: business-and-finance
subdomain: strategy-and-product
tags: [partnerships, ecosystems, channels, rev-share, incentives]
---
# Domain Playbook: Partnerships & Ecosystems

*Covers: Co-marketing/co-sell agreements, channel/reseller programs, technology integrations, and marketplace alliances.*

## Map
1. **Incentive Symmetry**: Map what each side gets in hard economics (margin, pipeline, retention, attach rate) — not vague "brand synergy."
2. **Operational Ownership**: Assign who handles lead registration, co-sell demos, implementation, Tier-1/Tier-2 support, and billing disputes.
3. **Channel Conflict Boundaries**: Define account rules of engagement when direct sales and partner reps chase the same prospect.
4. **Exclusivity & Exit Terms**: Inventory any MFN, exclusivity windows, minimum revenue commitments, and termination/wind-down periods.

## Simulate
1. **Rep Wallet-Share Math**: Calculate what a partner AE earns selling your product vs. their core product:
   - Rule of thumb: If partner AE gets `0%` quota retirement or `< 15-20%` margin/referral bounty on a small deal (`< $5k`), partner reps will ignore the integration after launch press release.
2. **Double-Margin Stack Check**: `Net_Collected_Price - Partner_RevShare(20-35%) - Marketplace_Fee(15%) - COGS` must remain above target contribution margin floor.
3. **Joint Customer Support Escalation Trace**: Simulate a production outage affecting a joint customer at 02:00 UTC; trace who answers Tier-1, how tickets cross org boundaries, and whether SLA clock pauses or breaches.
4. **Asymmetric Dependency Test**: If one partner drives `> 40%` of leads or owns the API you depend on, simulate unilateral API deprecation or rev-share cut (`50%` reduction) and verify survival path.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Press-Release Partnership | Big logo announcement, zero rep incentives | Zero pipeline generated after launch webinar fades |
| Direct vs. Partner Channel War | Direct AEs undercut partner quotes | Partners stop bringing deals; channel collapses permanently |
| Asymmetric Scale Mismatch | Seed startup signs exclusivity with giant | Giant stalls roadmap for 12 months; startup barred from rivals |
| Orphaned Joint Integration | Built for launch, no owner for API v2 breaks | Integration silently rots; joint customers churn on upgrade |
| Unclear Support Finger-Pointing | Neither partner owns cross-system bugs | Customers stuck in 5-day ticket ping-pong between vendors |
| Stacked Fee Erosion | Marketplace + reseller + referral fees stack | Margin turns negative on co-sold enterprise bundles |

## Edge Cases
- **API Gatekeeper Risk**: Building a core business inside a host platform's ecosystem where the host later launches a native competing feature.
- **Co-Sell Attribution Disputes**: Two partners and one direct SDR claim credit on the same account without timestamped deal-registration SLA (`48-72h` approval).
- **White-Label Brand Dilution**: Reseller delivers poor implementation under your software engine without certification gates, driving direct churn.
- **Unwind Data Ownership**: On partnership termination, unclear terms over shared customer lists or integration tokens freeze customer renewals.

## Personas
- **Quota-Carrying Partner Rep**: Ignores any co-sell motion that slows their primary deal or pays no quota credit.
- **Direct Sales VP**: Blocks partner deal protection if direct team already logged an email touch 6 months ago.
- **Ecosystem PM**: Discovers neither org budgeted engineering hours to maintain the integration post-launch.
- **Joint Enterprise Customer**: Demands one throat to choke when the integration drops webhook events.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
