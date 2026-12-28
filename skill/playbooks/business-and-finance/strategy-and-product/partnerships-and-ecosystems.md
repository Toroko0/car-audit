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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Ecosystem Partnership Shipping Integration Without Co-Sell Plan**: When teams build a partner integration without agreeing on shared referral attribution, support routing, and joint launch enablement, usage flatlines after press day; lock co-selling ownership and support SLAs before engineering starts.
- **Ecosystem Partnership Announced Without Co-Selling Ownership**: Signing strategic partnership agreements and press releases without assigning dedicated field owners, shared pipeline targets, and joint enablement kits produces zero incremental revenue after launch week. Define clear referral incentives, named channel managers, and ninety-day joint pipeline reviews before announcement.
- **Co-Selling Partnerships Without Pipeline Accountability**: Launching co-selling or ecosystem partnerships without defined lead-handoff SLAs and symmetric incentives yields announcement press releases with zero closed revenue. Tie partner benefits to verified sourced pipeline and quarterly joint reviews.
- Integrating two partner products without defining who triages cross-platform bugs leaves shared customers ping-ponging endlessly between support queues whenever API sync fails. Document joint escalation contacts, error-ownership rules, and shared status-page visibility prior to launch.
- When internal reps discount direct quotes on partner-sourced leads, channel resellers stop bringing qualified opportunities; establish strict deal-registration rules protecting partner margins on registered accounts.
- Publish explicit API versioning and breaking-change deprecation windows before inviting third-party developers to build integrations. Unannounced schema breaks shatter partner trust and shrink marketplace adoption rapidly.
- Tying a strategic integration alliance entirely to one champion at a partner organization leaves the roadmap orphaned the day that contact changes roles; establish executive sponsors and joint quarterly check-ins on both sides.
- Recruiting implementation partners without supplying resettable demo sandboxes leaves agencies unable to pitch integrations cleanly to prospects. Provision free non-billing partner sandbox environments at onboarding.
- Allowing reseller partners to undercut direct list pricing without deal-registration rules triggers channel conflict and erodes margin on existing pipeline. Enforce deal registration and price-parity bands.
- Structuring co-selling partnerships without clear lead-registration rules and reciprocal quotas leads to channel conflict and stalled pipeline; define explicit attribution windows, deal-registration protection, and quarterly mutual review gates.
- Launching joint webinars or integration announcements without pre-agreed lead-sharing SLAs and attribution metrics leaves both partners debating results afterward; record target qualified leads and follow-up ownership before publishing.
- Signing co-marketing or integration agreements without defining clear deal-registration ownership, revenue share, and quota credit leaves field sales teams competing instead of referring. Align compensation rules and joint pipeline reviews prior to public partnership announcements.
- When partnerships stop at a press release and logo swap without sales enablement or shared referral incentives, leads dry up fast; define one concrete joint pipeline play and quarterly check-in metric before signing.
- Include clear minimum activity milestones and mutual termination triggers inside joint go-to-market partnership agreements. Open-ended exclusivity or co-selling clauses without performance gates lock teams out of better alternatives when partner priorities shift.
- Launching referral partnerships without explicit response-time SLAs and named deal owners lets warm partner leads cool off unassigned. Define intake routing and follow-up targets before announcing co-selling.
- Provision dedicated, non-expiring sandbox accounts and synthetic test payloads for integration partners before joint development begins. Testing against live production accounts risks accidental customer notifications or billing writes.
- Wire joint ticket routing, escalation contacts, and shared troubleshooting docs between both partners before announcing an integration publicly. Customers caught in finger-pointing loops between vendors abandon integrations rapidly.
- Signing broad strategic MOUs with no concrete sales quota credit, integration milestone, or named field champions results in press releases that generate zero pipeline. Tie partner agreements to measurable joint-account targets, shared enablement kits, and bilateral quarterly business reviews.
- Investing months engineering deep two-way API integrations purely for a promised partner press release yields zero active installs when neither customer base overlaps. Validate integration demand via lightweight manual export workarounds or signed joint-pilot letters before committing engineering sprints.
- Signing open-ended channel referral terms without defining annual payout caps, tier resets, or multi-year renewal cutoffs creates sudden unbudgeted commission liabilities when one large enterprise deal closes. Specify per-deal caps, fiscal-year reset dates, and renewal eligibility boundaries inside every partner agreement.
- Signing integration or co-marketing agreements without explicit post-termination data retention and deletion clauses leaves customer records stranded or disputed when a partnership winds down. Specify ownership, export formats, and deletion timelines in the base agreement before launch.
- When cumulative channel volume crosses a platform fee or rebate tier boundary without adjusting partner margin schedules, stacked fees can invert net deal profitability overnight; model net contribution at every volume tier boundary and publish clear pricing guardrails before enrollment.
- Signing a joint distribution agreement without a post-termination transition window strands shared customers when API credentials or billing relays are revoked abruptly. Write a 90-day offboarding SLA covering data export formats, support routing, and notice ownership.
- Sharing joint webinar or campaign registrant lists without explicit opt-in consent silently violates privacy terms and damages partner trust. Define lead-ownership fields, consent wording, and retention limits in writing before launching co-branded assets.
- Routing all ecosystem integrations through one shared partner API key lets a single high-volume customer exhaust the quota for every other tenant. Provision per-tenant rate-limit buckets and publish burst ceilings before joint launch.
- When direct sales reps earn full quota credit on accounts registered through a channel partner without explicit deal-registration protection, direct teams undercut partner quotes and kill ecosystem trust; enforce time-bound deal registration with neutral conflict arbitration and split-credit rules.
