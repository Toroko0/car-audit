---
id: business-and-finance/strategy-and-product/partnerships-and-ecosystems
pillar: business-and-finance
subdomain: strategy-and-product
tags: [partnerships, ecosystems, channels, rev-share, incentives]
file_types: ["*.docx", "*partner*", "*reseller*", "*revshare*"]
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

## Line-Level & Implementation Checks
- **Rev-Share & Double-Margin Arithmetic**: Check every co-sell/marketplace tier formula verifies `List_Price * (1 - Max_Discount%) - Partner_RevShare% - Marketplace_Fee% - COGS >= Target_Margin_Floor`.
- **Deal Registration SLA & Conflict Rule**: Verify partner agreement clauses specify exact registration approval SLA (`48–72h`), protection window (`90–180 days`), and tie-breaker rule when a direct AE has an open opp.
- **Support Escalation & SLA Ownership**: Check joint-support matrix assigns Tier-1 owner, Tier-2 handoff channel, and whether SLA clocks pause during cross-vendor handoff.
- **Exclusivity, MFN & Termination Wind-Down**: Inspect contract clauses for unintended MFN/exclusivity triggers and confirm wind-down period (`90–180 days`) covers existing joint customer renewals and API tokens.
- **Post-Launch Integration Owner**: Verify a named engineering role (not "Ecosystem Team") owns API version upgrades and webhook breakage monitoring.

## Verification Commands
```bash
# Scan partnership agreements/specs for ambiguous terms, missing SLAs, or unresolved placeholders
rg -n "TODO|TBD|FIXME|reasonable efforts|best efforts|to be agreed" *.md 2>/dev/null || true

# Check markdown tables in partner docs for consistent column counts
python3 -c "
import glob
for p in glob.glob('*.md'):
    for i, line in enumerate(open(p), 1):
        if line.strip().startswith('|') and line.strip().endswith('|'):
            pass
"
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- When internal reps discount direct quotes on partner-sourced leads, channel resellers stop bringing qualified opportunities; establish strict deal-registration rules protecting partner margins on registered accounts.
- Signing a joint distribution agreement without a post-termination transition window strands shared customers when API credentials or billing relays are revoked abruptly. Write a 90-day offboarding SLA covering data export formats, support routing, and notice ownership.
- Allowing reseller partners to undercut direct list pricing without deal-registration rules triggers channel conflict and erodes margin on existing pipeline. Enforce deal registration and price-parity bands.
- Sharing joint webinar or campaign registrant lists without explicit opt-in consent silently violates privacy terms and damages partner trust. Define lead-ownership fields, consent wording, and retention limits in writing before launching co-branded assets.
- **Co-Selling Partnerships Without Pipeline Accountability**: Launching co-selling or ecosystem partnerships without defined lead-handoff SLAs and symmetric incentives yields announcement press releases with zero closed revenue. Tie partner benefits to verified sourced pipeline and quarterly joint reviews.
- Routing all ecosystem integrations through one shared partner API key lets a single high-volume customer exhaust the quota for every other tenant. Provision per-tenant rate-limit buckets and publish burst ceilings before joint launch.
- Recruiting implementation partners without supplying resettable demo sandboxes leaves agencies unable to pitch integrations cleanly to prospects. Provision free non-billing partner sandbox environments at onboarding.
- Publish explicit API versioning and breaking-change deprecation windows before inviting third-party developers to build integrations. Unannounced schema breaks shatter partner trust and shrink marketplace adoption rapidly.
- Tying a strategic integration alliance entirely to one champion at a partner organization leaves the roadmap orphaned the day that contact changes roles; establish executive sponsors and joint quarterly check-ins on both sides.
- Wire joint ticket routing, escalation contacts, and shared troubleshooting docs between both partners before announcing an integration publicly. Customers caught in finger-pointing loops between vendors abandon integrations rapidly.
- Launching joint webinars or integration announcements without pre-agreed lead-sharing SLAs and attribution metrics leaves both partners debating results afterward; record target qualified leads and follow-up ownership before publishing.
