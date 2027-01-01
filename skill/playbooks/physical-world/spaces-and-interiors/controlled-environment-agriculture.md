---
id: physical-world/spaces-and-interiors/controlled-environment-agriculture
pillar: physical-world
subdomain: spaces-and-interiors
tags: [vertical-farming, hydroponics, dehumidification, fertigation, vpd]
file_types: ["*.csv", "*.xlsx", "*cea*", "*hydroponic*", "*grow*"]
---

# Domain Playbook: Controlled Environment Agriculture & Vertical Farms

*Covers: Indoor grow rooms, vertical farms, greenhouses, HVAC/dehumidification VPD control, hydroponic EC/pH dosing loops, PPFD/thermal load balance, airflow, and irrigation drainage.*

## Map
- **Scope Boundary**: Facility layout, environmental-control logic, and dosing-safety audit only—never replaces licensed mechanical/electrical engineers, agricultural safety inspectors, or pesticide/food-safety compliance audits.
- **Climate & VPD Envelope**: Sensible vs. latent heat load (`W` lighting + plant transpiration `L/day`), dehumidifier runtime hysteresis, target Vapor Pressure Deficit (`VPD kPa`), and supply/return stratification.
- **Fertigation & Dosing Loops**: Peristaltic/venturi nutrient injectors, EC/pH probe calibration and lag, hard dosing timeouts, backflow prevention, and drain-to-waste vs. recirculating runoff sanitization.
- **Canopy Lighting & Thermal Rejection**: Target `PPFD` / `DLI`, fixture driver heat rejection, heatsink thermal derating, photoperiod dark-leak sealing, and electrical circuit phase balancing.
- **Racking, Airflow & Biosecurity**: Vertical tier spacing, horizontal laminar canopy fans (eliminating stagnant pockets), aisle egress (`>= 90 cm`), floor drains/slope, and quarantine/vestibule entry.

## Simulate
1. **Lights-Off Latent Humidity Spike**:
   - At photoperiod transition (lights off), leaf and air temperatures drop rapidly while canopy transpiration continues briefly, pushing relative humidity past `85–90%` and collapsing `VPD` toward `0.2 kPa`.
   - Verify dehumidifier capacity and minimum runtime hysteresis cover lights-off recovery without compressor short-cycling or evaporator coil icing.
2. **Dosing-Probe Lag & Stuck-Relay Runaway**:
   - Simulate a fouled, dry, or drifted EC/pH probe reading low for 10 consecutive minutes. Without a hard max-dose timer, dilution lockout, and secondary high-EC cutoff, peristaltic pumps inject undiluted concentrate continuously until crop root burn occurs.
3. **Power Outage & Pump/HVAC Recovery**:
   - Cut main power for 2 hours during peak canopy lighting. Verify generator/UPS priorities (dehumidification + recirculation before full PPFD), staggered lighting restrike to prevent breaker trips, and flood containment if gravity-fed reservoirs back-siphon.
4. **Tier-to-Tier Microclimate Variance**:
   - Compare top-tier canopy temperature and CO2 against bottom-tier sensors. Stratified warm air rises to upper racks while cold dense air pools below, producing uneven maturation and botrytis outbreaks hidden from a single wall thermostat.

## Line-Level & Implementation Checks
- **HVAC Hysteresis & Defrost Guard**: Verify dehumidification specs define minimum on/off runtime timers, defrost cycles, and separate lights-on vs. lights-off VPD setpoints (flag deadbands `< 2% RH`).
- **Dosing Timeouts & Interlocks**: Check fertigation specs/PLCs for hard maximum run-seconds per cycle, minimum mixing delay between doses, dual-probe drift alarms, and low-flow shutoffs.
- **Latent & Electrical Load Math**: Confirm total dehumidification (`L/day`) covers peak transpiration (`~95–98%` of irrigation volume) and electrical panel budgets include simultaneous HVAC + LED + pump startup surges.
- **Drainage & Backflow**: Verify floor slopes (`1–2%`) toward trapped drains, siphon breaks on elevated reservoirs, and certified backflow preventers on potable water feeds.

## Verification Commands
```bash
# Check CEA / hydroponic spec files for missing hysteresis, timeout, or unresolved placeholders
rg -n "(TBD|TODO|PLACEHOLDER|no timeout|continuous dose|uncalibrated)" *cea* *hydroponic* *grow* *.csv 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Single wall thermostat for multi-tier racks** | Sensors mounted on perimeter aisle wall | Canopy microclimate drifts `+3–5°C` and `+15% RH` from wall reading; fungal blight hits dense cores first |
| **Short-cycling dehumidifier compressors** | Tight RH deadband without minimum runtime | Evaporator coils freeze, net moisture removal collapses, and VPD drops trigger powdery mildew/botrytis |
| **Unbounded EC/pH peristaltic dosing** | Slow sensor mixing or fouled probe | Controller dumps excess nutrient salts or acid continuously, causing root burn or total crop loss |
| **Sizing HVAC solely for LED sensible heat** | Ignoring plant transpiration latent load | Air stays cool but saturated (`>85% RH`); condensation drips from ceilings and fixtures |
| **Mixing potable water without backflow prevention** | Direct municipal line to fertigation tank | Pressure drop siphons concentrated fertilizer or sterilizers backward into building drinking water |
| **Zero dark-period light-leak checks** | Unshielded indicator LEDs or leaky curtains | Photoperiod-sensitive crops stress, stall flowering, or turn hermaphroditic |

## Edge Cases
- **Substrate Dry-Back & Channeling**: Hydrophobic coco/rockwool after an irrigation pump outage channels water around dry pockets, spiking localized root-zone EC even when average runoff EC looks normal.
- **LED Driver Thermal Derating**: Poorly ventilated fixtures above upper tiers silently throttle output and shift spectral ratios when heatsink temperatures climb, reducing yield without throwing a hard fault.
- **CO2 Enrichment With Exhaust Overlap**: Running uncoordinated exhaust fans during elevated CO2 dosing vents gas directly outdoors while starving dehumidification balance.
- **Redundant Sensor Drift**: Using two identical probes in the same sump detects single-probe failure, but both still drift together on shared biofouling unless paired with periodic manual reference checks.

## Personas
- **Commercial Vertical Farm Operator**: Needs lights-off VPD stability, fail-safe dosing timeouts, redundant rack-level sensors, and staggered breaker recovery.
- **Indoor Greenhouse Grower**: Needs seasonal solar-gain vs. dehumidification balance, backflow-protected irrigation manifolds, and pest-exclusion airlocks.
- **R&D Crop Facility Designer**: Needs isolated room zones, calibrated PPFD/thermal maps, and repeatable SOPs for probe cleaning and reservoir swap-outs.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When dehumidification controls lack minimum runtime hysteresis, rapid compressor cycling freezes evaporator coils and drops microclimate VPD below targets, triggering fungal outbreaks across crop benches; enforce minimum on/off timers and defrost interlocks.
- When hydroponic peristaltic dosing loops rely solely on lagged EC probes without a hard cycle timeout, pumps inject continuously and cause root-zone salt burn; enforce per-cycle max runtime, mixing-delay dead time, and an independent high-EC safety cutoff.
- When LED fixture drivers operate without heatsink thermal derating above upper grow tiers, elevated temperatures shift PAR spectrum and reduce canopy output silently; monitor fixture board temperature and maintain clear upper-plenum airflow.
- When automated fertigation lines connect directly to municipal potable water without a reduced-pressure-zone (RPZ) backflow preventer, brief supply pressure drops siphon concentrated nutrients or oxidizers into drinking water; install a tested RPZ assembly or physical air gap before commissioning.
- When unshielded status LEDs on controllers or leaky blackout curtains glow during dark-period cycles, photoperiod-sensitive crops suffer hormonal stress and stalled flowering; run a full lights-off dark walk with eyes dark-adapted and tape or shroud every indicator source.
- When single-sensor VPD or CO₂ controllers drift out of calibration without a redundant cross-check or drift alarm, HVAC and enrichment loops silently over-humidify canopies or exhaust high-cost gas for weeks; pair critical environmental zones with dual staggered probes and schedule monthly calibration checks against a handheld reference meter.
