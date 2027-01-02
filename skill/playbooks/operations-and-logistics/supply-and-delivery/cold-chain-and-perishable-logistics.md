---
id: operations-and-logistics/supply-and-delivery/cold-chain-and-perishable-logistics
pillar: operations-and-logistics
subdomain: supply-and-delivery
tags: [cold-chain, perishables, temperature-excursion, fefo, shelf-life]
file_types: ["*.csv", "*.xlsx", "*.md", "*.json", "*cold-chain*", "*reefer*", "*perishable*"]
---

# Domain Playbook: Cold-Chain & Perishable Logistics

*Covers: Refrigerated and frozen freight handoffs, thermal packaging qualification, continuous temperature-logger integrity, excursion disposition rules, dock pre-cooling, FEFO lot rotation, minimum remaining shelf-life gates, and customs-hold spoilage buffers.*

## Map
- **Scope Boundary**: Operational cold-chain planning, thermal handoff, and excursion-governance audit only—never replaces regulated pharmaceutical GDP/GxP certification, food-safety HACCP sign-off, or licensed cold-storage engineering.
- **Thermal Envelope & Packaging**: Target temperature band (frozen, chilled, CRT/controlled ambient), validated hold duration in worst-case seasonal ambient extremes, phase-change conditioning, and void-fill airflow spacing.
- **Monitoring & Excursion Triggers**: Calibrated probe placement (warmest/coldest spots, not just door wall), logging interval, offline buffer memory, alert escalation SLA, and pre-approved accept/quarantine/destroy disposition criteria.
- **Handovers & Dwell Windows**: Pre-cooled staging docks, reefer fuel/shore-power failover, cross-dock wait caps, customs/ag-inspection hold buffers, and weekend/holiday carrier terminal dwell exposure.
- **Shelf-Life & Lot Rotation**: First-Expired-First-Out (`FEFO`) enforcement, minimum remaining shelf-life (`MRSL`) thresholds per receiver, lot-level recall traceability, and quarantine bin isolation.

## Simulate
1. **Unmonitored Cross-Dock / Customs Hold Past Thermal Hold Time**:
   - Stage a qualified 48-hour insulated shipper through a Friday afternoon customs hold where the clearance desk reopens Monday morning. The outer carton arrives intact with zero carrier damage alerts, but internal product spent 18 hours above threshold.
2. **Reefer Setpoint vs. Airflow Dead-Zone Freeze/Thaw**:
   - Load pallets tightly against the trailer nose or rear doors blocking return-air flow. Air at the evaporator sensor reads within band while product at the rear door spoils and top-front cartons freeze solid.
3. **Probe-Less Secondary Leg & Uncalibrated Logger Reset**:
   - Hand off a chilled lot from a monitored line-haul carrier to a local last-mile van without continuous telemetry or a documented seal check. When a customer later flags quality degradation, there is no continuous time-temperature record to isolate liability.
4. **Minimum Remaining Shelf-Life (MRSL) Rejection at Receiving**:
   - Dispatch oldest stock under standard `FEFO` rules without checking the receiving retailer's 70% remaining shelf-life policy. The truck is rejected at the dock and must either return at double freight cost or liquidate locally at a loss.

## Line-Level & Implementation Checks
- **Validated Lane Profile**: Verify every SKU lane specifies numeric min/max temperature bounds, max cumulative excursion budget, and worst-case seasonal lane duration (not average transit time).
- **Logger Placement & Calibration**: Confirm loggers sit inside representative payload mass (or verified worst-case corners), carry active calibration certificates, and report out-of-band alarms before thermal hold exhaustion.
- **Excursion Disposition Matrix**: Check that receiving SOPs define unambiguous actions (`Release`, `Quarantine + Stability Review`, `Reject/Destroy`) before trucks arrive—no ad-hoc dockside judgment calls.
- **MRSL & Quarantine Enforcement**: Confirm WMS/dispatch systems block picking lots that breach the destination's remaining shelf-life floor and auto-route suspect returns to locked quarantine bins.

## Verification Commands
```bash
# Scan cold-chain SOPs and manifests for missing temperature bounds, MRSL rules, or placeholder values
rg -ni "(TBD|TODO|ambient ok|check temp later|placeholder|tbd hours)" *cold-chain* *reefer* *perishable* 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Validating thermal packs to average transit** | Delays, reroutes, or weekend holds exceed pack hold | Silent spoilage inside intact packaging with no visible damage |
| **Single wall-mounted logger near evaporator** | Sensor reads setpoint while payload edges drift | False-clean temperature report hides spoiled or frozen corner pallets |
| **Ad-hoc dockside excursion decisions** | Driver/receiver negotiates "feels cool enough" | Compromised product enters sale or sound lots are unnecessarily scrapped |
| **Shipping over-the-wall Thursday/Friday** | Customs or receiving closes over weekend | Multi-day unpowered dwell drains gel packs or reefer fuel completely |
| **Blind FEFO ignoring buyer MRSL rules** | Oldest lot ships to strict-shelf-life retailer | Full-truckload dock rejection, return freight loss, and wasted inventory |
| **No pre-cooling of trailer or staging dock** | Warm box/dock absorbs thermal mass during loading | Product spikes above threshold before transit even begins |

## Edge Cases
- **Sub-Freezing Winter Exposure for Chilled Goods**: Lanes qualified only against summer heat can silently freeze chilled biologics, produce, or beverages on overnight airport tarmacs during winter cold snaps, destroying emulsions or glass containers.
- **Dry-Ice Sublimation & Air-Freight Pressure Rules**: Dry-ice shipments lose mass rapidly during unexpected flight reroutes, trigger carrier hazardous-material quantity caps, and require vented packaging so CO2 buildup does not burst liners.
- **Degraded Logger Battery in Extreme Cold**: Consumer-grade coin-cell temperature loggers can brown out and drop readings below -20°C, leaving blank audit gaps that force entire high-value lots into destruction under strict compliance rules.
- **Mixed-Load Ethylene & Odor Cross-Contamination**: Co-loading ethylene-producing fruit or strong aromatics with sensitive greens or dairy in a shared chilled trailer ruins quality even when temperature stays perfectly inside specification.

## Personas
- **Cold-Chain Logistics Manager**: Needs seasonal lane validation, weekend-dispatch cutoffs, shore-power/fuel backups, and carrier excursion SLAs before releasing freight.
- **Quality / QA Disposition Lead**: Needs continuous calibrated time-temperature logs, lot-level chain of custody, and pre-approved accept/quarantine/reject thresholds.
- **Receiving / Store Operations Lead**: Needs unambiguous logger-stop instructions, dock pre-cooling targets, and MRSL rejection flags before unloading begins.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When chilled shipments dispatch on Thursdays or Fridays without verified weekend receiving and customs staffing, unpowered terminal holds exceed passive thermal hold times and spoil intact cartons; enforce weekday-only dispatch cutoffs for passive-pack lanes.
- When trailer pre-cooling is skipped before loading chilled cargo at an ambient dock, warm air and walls spike core product temperature above threshold before departure; require verified pre-cooled trailer temperature logs prior to dock loading release.
- When temperature-sensitive lots rely on a single wall-mounted trailer sensor without pallet-level probes, airflow dead zones near doors or floor vents mask localized freezing or spoilage; place calibrated loggers at mapped warmest and coldest load positions.
- When thermal shippers are qualified solely against summer heat profiles and dispatched through winter hubs, overnight tarmac cold snaps silently freeze chilled goods and ruin emulsions or glass vials; validate passive lanes against both upper and lower seasonal ambient extremes.
- When dry-ice shipments lack CO2 venting or exceed carrier hazmat weight caps on rerouted air legs, pressure buildup bursts inner liners or flights offload cargo unexpectedly; confirm airline dry-ice limits, vented packaging specs, and refill stations along hub routes.
- When standard `FEFO` picking dispatches oldest stock without enforcing receiver minimum remaining shelf-life (`MRSL`) thresholds, trucks face full-load dock rejections and double freight loss; encode buyer-specific `MRSL` floors directly into WMS allocation rules.
- When refrigerated trucks rely solely on active diesel reefer units without shore-power adapters or backup fuel checks during prolonged port or cross-dock waits, empty tanks overnight silently push whole trailers past excursion limits; require pre-dispatch fuel minimums, geofenced reefer-alarm escalation, and verified shore-power plugs at staging hubs.
