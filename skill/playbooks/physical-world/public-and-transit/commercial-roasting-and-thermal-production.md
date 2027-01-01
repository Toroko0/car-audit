---
id: physical-world/public-and-transit/commercial-roasting-and-thermal-production
pillar: physical-world
subdomain: public-and-transit
tags: [coffee-roasting, thermal-safety, exhaust-ducting, chaff-fire, batch-production]
file_types: ["*.csv", "*.xlsx", "*roast*", "*chaff*", "*thermal*"]
---

# Domain Playbook: Commercial Roasting & Thermal Production

*Covers: Drum coffee roasters, commercial batch roasting facilities, exhaust/afterburner ducting, chaff cyclone fire suppression, green-bean moisture adjustments, thermal mass overshoot, and operator workflow safety.*

## Map
- **Scope Boundary**: Facility layout, thermal-process control, and safety-interlock audit only—never replaces licensed mechanical/fire-protection engineers, gas utility inspectors, or local AHJ NFPA/fire-code sign-off.
- **Roaster & Heat Source**: Drum/fluid-bed thermal mass, gas burner modulation range, charge/drop interlocks, emergency gas shutoff (`E-stop`), and cooling-tray airflow separation.
- **Exhaust, Cyclone & Afterburner**: Positive/negative duct pressure differential (`ΔP`), chaff collector access and cleanout cadence, spark arrestors/suppression nozzles, and vertical roof stack clearances.
- **Raw Material & Storage**: Green-bean moisture/density logging (`%` moisture, water activity), pallet airflow clearances, pest control, and lot traceability across origins.
- **Production Space & Egress**: Clear walkways around hot discharge chutes (`>= 120 cm`), heat/CO/NOx make-up air balance, noise protection (`>= 85 dBA` near blowers), and fire-rated separation from retail/public seating.

## Simulate
1. **Chaff Accumulation & Exhaust Restriction**:
   - Trace airflow across a full back-to-back production day (especially dark roasts past second crack). As silver-skin chaff cakes elbows and cyclone cones, static pressure drops, oil-coated chaff smolders near hot exchangers, and an ignition spike flashes into the cyclone.
   - Verify continuous `ΔP` monitoring, accessible cleanout doors, and automated water/inert spark suppression interlocks.
2. **Thermal Inertia Overshoot on Automated Profiles**:
   - Run a heavy cast-iron drum transitioning from a dark high-charge batch into a light low-moisture origin. If the PLC drops gas late without accounting for stored drum heat, rate-of-rise (`RoR`) overshoots, scorching bean surfaces and tipping ends before internal moisture equalizes.
3. **Make-Up Air Starvation & Backdrafting**:
   - Close loading bay doors in winter while running both roaster exhaust and cooling-tray blowers simultaneously. Negative building pressure reverses pilot drafts, pulls flue gas/CO into the workroom, and destabilizes burner flame geometry.
4. **Emergency Power-Loss Mid-Batch**:
   - Cut power while a drum holds a `200°C` charge. Without an emergency manual drum-crank, backup drive battery, or rapid water-quench valve, stationary beans char and ignite inside the drum within minutes.

## Line-Level & Implementation Checks
- **Exhaust ΔP & Cleanout Access**: Confirm drawings/SOPs specify continuous pressure-differential monitoring across the cyclone/duct, cleanout hatches at every elbow, and no flexible corrugated foil ducting on hot exhaust runs.
- **Charge-Recipe Moisture Inputs**: Verify roasting log/recipe tables include green-bean moisture (`%`), density, and drum preheat soak parameters rather than fixed one-size-fits-all charge temperatures.
- **Make-Up Air & E-Stop**: Check HVAC specs balance exhaust CFM with tempered make-up air and document an accessible hard-wired gas `E-stop` plus quench water line at the operator station.
- **Cooling-Tray & Clearances**: Confirm cooling-tray exhaust runs independently of hot roaster exhaust (avoiding cross-sparking hot chaff into room air) and hot surfaces clear combustible storage by local code distance.

## Verification Commands
```bash
# Check roasting/thermal production specs for missing quench, cleanout, or moisture fields
rg -n "(TBD|TODO|PLACEHOLDER|no quench|flex duct|skip cleanout)" *roast* *chaff* *thermal* *.csv 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Unmonitored chaff cyclone buildup** | No ΔP gauge or skipped dark-roast cleanouts | Airflow chokes, oil-soaked chaff reaches ignition temperature, causing thermal runaway fire in cyclone |
| **Fixed charge temp across bean origins** | Low-moisture green lots run on standard recipe | Uneven inner-bean heat transfer scorches and tips bean ends during first crack, ruining batch flavor |
| **Ignoring cast-iron drum thermal mass** | Automated profile delays burner turndown | Stored drum energy drives RoR overshoot, scorching bean exteriors before core development finishes |
| **Exhausting without dedicated make-up air** | Tightly closed winter shop with big blowers | Negative room pressure destabilizes burner combustion and pulls CO/smoke backward into operator zone |
| **Shared cooling-tray and hot-flue exhaust** | Combined duct without dampers/spark arrestors | Hot sparks from roasting drop straight into dry cooling-tray chaff and ignite entire batch |
| **No quench or backup drum rotation** | Power failure with live charge in hot drum | Stationary coffee chars past ignition point and ignites inside an inaccessible drum cavity |

## Edge Cases
- **Post-Roast Cooling-Tray Clumping**: Overloading a cooling tray above rated batch depth slows airflow through the center cone, leaving trapped heat that continues exothermic roasting and triggers spontaneous bag smoldering hours later.
- **Single-Wall Duct Near Combustibles**: High-temperature flue gas during an afterburner fault or chaff fire radiates past safe limits unless double-wall insulated venting maintains full rated clearances to framing.
- **Static Charge in Pneumatic Bean Conveyors**: Dry low-humidity winter air builds static electricity inside ungrounded green/roasted bean transport pipes; bond and ground metal ducting to prevent nuisance shocks and dust-ignition arcs.
- **Seasonal Humidity Drift in Green Storage**: Storing green coffee unsealed near exterior bay doors lets moisture swing rapidly between summer humidity and winter dry heat, invalidating saved roast curves between deliveries.

## Personas
- **Head Roaster / Production Lead**: Needs repeatable moisture-adjusted charge recipes, thermal-mass-aware gas modulation, and fast cooling-tray turnaround without scorching.
- **Facility & Safety Manager**: Needs instrumented exhaust `ΔP`, scheduled duct-scrape logs, balanced make-up air, hard-wired gas `E-stop`, and drum quench readiness.
- **Roastery Build-Out Architect**: Needs code-compliant vertical vent runs, fire-rated separation from café seating, and clear `>= 120 cm` hot-zone circulation paths.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When batch charging recipes apply a fixed high temperature to low-moisture green coffee, uneven inner-bean heat transfer tips bean ends during first crack; log incoming green moisture and density and scale initial charge temperature accordingly.
- When exhaust ducting restricts airflow near the heat exchanger without differential-pressure monitoring, silver-skin chaff accumulates and initiates thermal runaway fires in the cyclone collector; add continuous `ΔP` alarms, scheduled cleanouts, and spark suppression interlocks.
- When automated roasting profiles delay gas-burner turndown without modeling heavy cast-iron drum thermal mass, stored heat causes rate-of-rise overshoot and scorches bean surfaces; advance heat-reduction steps ahead of peak thermal inertia.
- When cooling-tray exhaust shares a single duct with hot roaster flue exhaust without fire dampers or spark arrestors, glowing chaff embers drop straight into dry cooling-tray debris and trigger rapid fires; separate cooling-tray and hot-flue runs completely with dedicated cleanout access.
- When roasteries operate without a drum-quench water line or backup manual drum crank during a power outage, a live charge trapped inside a hot stationary drum chars past ignition point; equip every drum with a dedicated water-quench valve and a documented blackout-recovery SOP.
- When green-coffee storage sits on bare concrete against exterior uninsulated walls without vapor barriers or pallet air gaps, seasonal dew-point swings wick moisture unevenly into bottom burlap sacks and trigger mold or stalled roast curves; store sacks off-floor on slatted pallets away from perimeter walls with continuous RH/temperature logging.
