---
id: physical-world/home-and-maintenance/pools-spas-and-water-features
pillar: physical-world
subdomain: home-and-maintenance
tags:
  - pools
  - spas
  - water-chemistry
  - equipotential-bonding
  - anti-entrapment
file_types:
  - "*.md"
  - "*.txt"
  - "*.csv"
  - "*pool*"
  - "*spa*"
  - "*hot-tub*"
  - "*aquatic*"
---
# Domain Playbook: Pools, Spas & Water Features

*Covers: Pool, spa, and hot-tub hydraulic turnover and pump sizing, suction-entrapment protection (VGB dual-drain covers), equipotential bonding and GFCI electrical safety, chlorine/CYA/pH/LSI water-chemistry balance, barrier/fence/gate self-latching compliance, drainage/backwash routing, freeze winterization, and leak isolation.*

## Map
1. **Life-Safety & Electrical Boundaries**: Map perimeter barrier height, self-closing/self-latching gate swing, alarm triggers, GFCI protection, and the continuous 8-AWG copper equipotential bonding grid tying shell steel, water, rails, ladders, pumps, and heaters together.
2. **Hydraulics & Entrapment Control**: Trace total volume, target turnover window (typically 6–8 hours for pools, 15–30 minutes for spas), total dynamic head (TDH), pipe velocities (`<= 6 ft/s` suction), and VGB-compliant split dual main drains or SVRS/unblockable covers.
3. **Chemistry & Material Compatibility**: Verify sanitizer type (chlorine, saltwater SWG, bromine), cyanuric acid (CYA) stabilizer ceiling, pH/total alkalinity/calcium hardness Langelier Saturation Index (LSI), and salt/acid corrosion exposure on nearby stone, metals, and heaters.
4. **Drainage, Winterization & Emergency Isolation**: Locate backwash discharge routing (never eroding slopes or flooding neighbors), hydrostatic relief valves for groundwater, blowout/antifreeze plug points, and clearly labeled emergency shutoff switches (especially spa EPO).

## Simulate
- Trace a single suction-line blockage or cracked main-drain cover at full pump flow: can a swimmer be pinned against the drain, or does dual-drain spacing plus cover rating keep suction velocity safe?
- Run a 24-hour electrical fault and heavy-rain scenario: does every underwater luminaire, outlet, and pump trip GFCI cleanly, does equipotential bonding prevent touch-potential shocks, and where does overflow water drain?
- Simulate 3 weeks of high bather load and sun without partial water replacement: does CYA climb past chlorine efficacy thresholds, turning "normal" test-strip readings into an unsafe algae/pathogen bloom?

## Line-Level & Implementation Checks
- **VGB / Anti-Entrapment Dates & Spacing**: Confirm dual main drains sit at least 3 ft apart (or use an approved unblockable drain) and check cover expiration dates (typically 5–7 years) with intact stainless fasteners.
- **Bonding Grid & GFCI Coverage**: Verify equipotential bonding connects every conductive item within 5 ft of water (not just the equipment pad), outlets maintain safe clearances, and heaters/pumps sit on dedicated GFCI breakers where required.
- **Chemical Balance Math**: Confirm sanitizer targets scale with CYA (free chlorine roughly 7.5% of CYA for stabilized outdoor pools) rather than blindly chasing a fixed 1–3 ppm strip reading.
- **Barrier & Emergency Access**: Verify gates open outward, self-latch out of small-child reach, stay unpropped, and leave clear deck egress and a reachable emergency shutoff for spas.

## Verification Commands
```bash
# Scan pool/spa plans for single drains, missing bonding/GFCI, fixed chlorine ignoring CYA, or missing barrier specs
rg -ni "(TBD|TODO|single drain|no bond|non.?gfci|skip fence|fixed 1.?3 ppm|drain empty|no ep.?o)" *pool* *spa* *hot-tub* *aquatic* *.md *.txt 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Single suction main drain** | One floor drain plumbed directly to pump suction with no split or unblockable cover | Severe hair/body suction-entrapment hazard at full pump flow |
| **Missing equipotential bonding** | Pump grounded via breaker wire only, skipping deck/rail/water bonding loop | Stray voltage creates painful or lethal touch-potential shocks in water |
| **Fixed chlorine ignoring CYA** | Dosing trichlor tablets continuously while targeting static 1–3 ppm free chlorine | Stabilizer lock renders sanitizer ineffective despite "in-range" test strips |
| **Draining shell in high water table** | Emptying a fiberglass or concrete pool completely without opening hydrostatic relief | Groundwater buoyancy lifts, floats, or cracks the entire pool shell |
| **Unsealed winterized return lines** | Shutting pump off without blowing lines below frost line or plugging skimmers | Freeze expansion fractures buried PVC lines and cracks heat exchangers |
| **Propped or inward-opening gate** | Fence installed with inward-opening swing or manual gate latch near child height | Unsupervised child access bypasses the primary passive drowning barrier |

## Edge Cases
- **High-Temperature Spa Sanitizer Decay**: Chlorine volatilizes far faster at 38–40°C (100–104°F) than in cool pools, and heavy bather load consumes free sanitizer within hours; size ozone/UV or frequent dosing schedules specifically for spa volume and temperature.
- **Saltwater Generator (SWG) vs. Soft Stone & Heaters**: Elevated chloride splash-out pits unsealed limestone, travertine, and cheap stainless hardware, while acid-dosing upstream of a copper heat exchanger accelerates pinholes; specify salt-tolerant coping and place chemical injection strictly downstream of heaters.
- **Indoor Pool / Spa Vapor Barrier & Corrosion**: Placing a heated water feature indoors without dedicated dehumidification and isolated corrosion-resistant ductwork drives structural condensation, mold, and fastener rot inside wall cavities.
- **Backwash into Sanitary vs. Storm Drains**: Discharging chlorinated or salty backwash water straight into storm drains damages waterways and violates local codes; confirm dechlorination holding or approved sanitary/percolation routing.

## Personas
- **Facility Owner / Homeowner**: Needs safe, clear water, predictable operating costs, durable finishes, and low-friction maintenance routines.
- **Pool Engineer / Aquatic Inspector**: Scrutinizes entrapment hydraulics, electrical bonding continuity, barrier code compliance, and winter/groundwater protection.
- **Service Technician**: Wants labeled isolation valves, accessible union-fitted equipment pads, and realistic chemical-balance specs that do not require daily rescues.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When outdoor pools use stabilized chlorine tablets continuously without tracking cyanuric acid (CYA) accumulation, CYA climbs past 80–100 ppm and locks up free chlorine even while test strips read normal; track CYA monthly, scale free-chlorine targets to ~7.5% of CYA, and perform partial drain-refills whenever CYA approaches the ceiling.
- When an in-ground pool is drained completely for resurfacing or cleaning while local groundwater is high or without removing the hydrostatic relief plug, upward buoyancy floats or cracks the entire shell within hours; verify water-table conditions, test sump dewatering ports, and keep hydrostatic plugs open before dewatering.
- When pool equipment installers wire a GFCI breaker for the pump but skip continuous 8-AWG copper equipotential bonding across shell steel, ladders, rails, deck mesh, and water, tiny stray earth currents create dangerous touch-potential shocks on wet coping; verify end-to-end bonding continuity before pouring deck slabs or filling.
- When variable-speed pumps are sized with oversized impeller curves on undersized suction lines (`> 6 ft/s`), cavitation erodes impellers, surges noise, and increases entrapment risk at skimmers and drains; calculate total dynamic head (TDH) honestly and pair dual VGB-rated split drains with properly capped max pump RPM.
