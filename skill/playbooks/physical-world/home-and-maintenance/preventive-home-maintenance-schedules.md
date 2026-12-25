---
id: physical-world/home-and-maintenance/preventive-home-maintenance-schedules
pillar: physical-world
subdomain: home-and-maintenance
tags: [home-maintenance, preventive, hvac, plumbing, safety-checks]
file_types: ["*.csv", "*.ics", "*maintenance*", "*schedule*"]
---

# Domain Playbook: Preventive Home Maintenance Schedules

*Covers: Seasonal and annual home systems cadence (HVAC, water heater, roof/gutters, sump/drainage, dryer vents, smoke/CO detectors), shutoff valve drills, and vendor/parts logs.*

## Map
- **Life-Safety & Fire Layer**: Smoke/CO detector tests and 10-year sensor expiry dates, fire extinguisher gauge/date, dryer exhaust duct lint cleanout, and GFCI/AFCI trip tests.
- **Water Intrusion & Plumbing Layer**: Main water shutoff exercise, water-heater anode rod & sediment flush, washing machine braided hoses, sump pump/backup battery test, and roof/gutter/flashing check.
- **HVAC & Air-Quality Layer**: MERV filter cadence (`30–90 days`), condensate drain line bleach/flush, exterior condenser coil wash, HRV/ERV core clean, and combustion heat-exchanger tune-up.
- **Envelope & Exterior Layer**: Caulking/grout around wet zones, window weep holes, grading slope inspection, termite/pest perimeter check, and tree-limb roof clearance (`>= 2 m`).
- **Documentation & Spare Parts Cache**: Labeled breaker/shutoff map, exact filter/belt/bulb sizes, appliance serials, and vetted emergency plumber/HVAC contacts.

## Simulate
1. **3-Minute Burst-Pipe Crisis Drill**:
   - Simulate a ruptured washing-machine supply line or under-sink valve at `02:00` on Sunday. Can ANY household member locate and turn off the main water shutoff in `< 60 seconds` without tools?
   - Old gate valves left untouched for 10 years seize open or snap stems when forced; verify every critical valve is exercised `semi-annually` (or upgraded to quarter-turn ball valve) and tagged with high-visibility label.
2. **Condensate Overflow & Sump-Failure Storm Test**:
   - Pour `2 L` of water slowly into the HVAC condensate pan and `20 L` into the sump pit. Verify float switch triggers pump cleanly, check valve stops backflow, and battery backup / water-powered backup kicks in when breaker is flipped off.
3. **Dryer Vent & Water Heater Neglected-Lifespan Math**:
   - Lint-clogged `>7 m` dryer ducts double drying times and cause thousands of residential fires yearly; inspect exterior flapper airflow and brush duct annually.
   - Sacrificial magnesium anode rod in a tank water heater depletes in `3–5 years`; flushing sediment + swapping a `$35` anode rod doubles tank life from `7 yr` to `14+ yr`, preventing `$2,000` basement flood replacements.
4. **Filter Size & Calendar Friction Audit**:
   - Check whether the schedule lists vague reminders ("check HVAC") vs concrete specs ("replace `20×25×4 MERV 11` filter + vacuum return grille, spare in utility shelf"). Vague checklists fail on Week 6 when user forgets dimensions.

## Line-Level & Implementation Checks
- **Consumable Spec & Cadence Precision**: Every filter, belt, anode rod, and detector line must state exact dimensions/rating (e.g., `20x25x4 MERV 11`), replacement interval (`days`/`years`), and spare-stock location; flag generic `"check HVAC"` rows.
- **Shutoff & Life-Safety Expiry Dates**: Verify smoke/CO unit manufacture/expiry dates (`<= 10 yr`), fire extinguisher pressure/date, and main water/gas shutoff valve locations are explicitly logged.
- **Water-Intrusion & Sump Checkpoints**: Confirm washing-machine braided hose age (`<= 5 yr`), HVAC condensate drain flush, and sump backup battery test appear on semi-annual lines.
- **PPE & Lockout Step**: Verify electrical panel/blower/roof tasks specify breaker lockout, ladder tie-off/spotter, or pro-service threshold.

## Verification Commands
```bash
# Check maintenance schedule CSVs/ICS for missing intervals, dimensions, or placeholders
rg -n "(TBD|TODO|PLACEHOLDER|check HVAC)" *maintenance* *schedule* *.ics 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*maintenance*.csv')+glob.glob('*schedule*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Untested main water/gas shutoff valves** | Valve corroded or buried behind storage | Minor toilet/hose leak floods two floors for 40 min waiting on municipal shutoff truck |
| **Rubber washing-machine hoses >5 years old** | Constant 60 PSI static line pressure | Hose bulges and bursts unattended, dumping `1,500+ L/hr` across laundry/basement |
| **Zero HVAC condensate drain maintenance** | Algae biofilm plugs PVC trap in July | Ceiling drywall collapses beneath attic air handler from silent pan overflow |
| **Replacing smoke detector batteries only** | Unit manufactured >10 years ago | Ionization/electrochemical CO sensors silently lose sensitivity while green LED stays lit |
| **Ignoring water-heater anode & expansion tank** | Thermal cycling in closed-loop plumbing | T&P relief valve weeps constantly and tank bottom rusts through abruptly |
| **Over-restrictive MERV 16 filter on old blower** | High static pressure drop | Starves airflow, freezes AC evaporator coil into solid ice block, and burns blower motor |
| **No physical breaker & valve directory** | Generic unlabeled panel ("Bed/Bath?") | Wrong circuit killed during emergency or contractor wastes hours tracing lines |

## Edge Cases
- **Vacant Home / Extended Travel (>7 days)**: Turning off main water supply + setting thermostat away (`13–15°C` winter, `28°C` summer) + installing Wi-Fi leak pucks under sinks/water heater cuts catastrophic flood risk by >90%.
- **Hard Water (>150 ppm) & Tankless Descaling**: Tankless water heaters in hard-water regions scale up heat exchangers within 18 months without annual vinegar flush via isolation service valves.
- **Flat / Low-Slope Roof Scuppers & Parapet Drains**: One handful of autumn oak leaves dams a roof drain, ponding tons of water until roof deflection leaks or collapses.
- **Radon Mitigation Fan & Septic Pump Alarms**: Continuous sub-slab fan manometer (`0.5–2.0 in WC`) and septic high-water float alarms fail silently in crawlspaces unless included in quarterly visual walk.

## Personas
- **New Homeowner (First Year)**: Overwhelmed by unknown systems; needs a Day-1 baseline mapping checklist (shutoffs, panel map, filter sizes, detector dates) plus quarterly 45-min routines.
- **Busy Dual-Income Household**: Needs consolidated 4-times/year seasonal blocks (`< 2 hr` per quarter), pre-stocked 2-year filter/battery bin, and automated calendar triggers.
- **Remote Landlord / Property Manager**: Needs tenant-safe filter delivery, semi-annual lease walkthrough photo checklist (under-sinks, caulking, detector test), and vendor SLA contacts.
- **Aging-in-Place / Mobility-Limited Resident**: Needs ground-level accessible shutoffs, zero-ladder gutter guards/service contract, and loud/visual leak & smoke alerts.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always stock 2–3 exact spare HVAC filters, sump fuses, and detector batteries directly inside the utility closet so a scheduled reminder never stalls on a hardware-store errand.
- **Smart Thermostat Hysteresis Short Cycling**: Set minimum compressor runtime and deadband hysteresis in HVAC control algorithms to prevent rapid short cycling equipment damage.
- **Tank Water Heater Rust From Neglected Anode Rod**: Failing to flush sediment and inspect the sacrificial anode rod in a storage water heater allows internal tank corrosion to cause sudden leaks. Flush the tank and check the anode rod every 1 to 2 years.
- **HVAC Filter Static Pressure Efficiency Drop**: When selecting residential HVAC air filters, installing high-MERV rated filters without verifying system blower static pressure capacity restricts airflow and overheats heat exchangers; match filter MERV rating to furnace static pressure specifications.
- **Home Maintenance Schedule Omitting Water Heater Anode**: When preventive home maintenance tracks HVAC filters without inspecting the tank water heater sacrificial anode rod and sediment flush, tank corrosion causes premature leaks; flush sediment annually and inspect the anode every 2 to 3 years.
- **Downspout Extension Omission Foundation Water Intrusion**: Terminating roof downspouts adjacent to exterior foundation walls without 5-foot extension pipes or splash blocks directs storm runoff directly into basement perimeter soils. Require downspout extensions discharging at least 5 feet away from foundation walls.
- Letting sump pumps sit untouched through dry months hides stuck mechanical float switches or tripped breakers until heavy storms hit. Pour a bucket into the pit annually to verify prompt pump activation.
- Placing carbon monoxide alarms only near basement boilers leaves occupants asleep upstairs unaware of silent exhaust seepage. Mount CO detectors outside every sleeping area and test monthly.
- Cleaning only the indoor lint trap while neglecting rigid exterior clothes-dryer exhaust ducts lets combustible lint accumulate over years, extending dry cycles and elevating residential fire risk. Brush out full vent runs to the exterior hood annually.
- Leaving main water and gas shutoff valves untouched for years lets sediment and corrosion seize the stem right when an emergency leak hits. Test-cycle shutoff valves annually and tag their locations clearly.
- Letting pet hair and lint coat refrigerator condenser coils forces continuous compressor runs, higher utility bills, and early failure. Vacuum rear or bottom coils gently once every year.
- Clean the entire rigid dryer exhaust duct all the way to the exterior wall hood annually in addition to emptying the lint screen each load. Long flexible foil hoses trap combustible lint rapidly and double fire risk while lengthening dry times.
- Emptying only the interior lint trap lets fine flammable fibers accumulate inside rigid or flexible exhaust ducts over months, choking airflow and risking overheating fires. Disconnect and brush-vacuum the full exhaust vent path to the exterior hood at least once per year.
- Emptying the lint trap alone misses dense lint accumulating inside concealed exhaust runs that overheat heaters and spark fires. Clean the full vent duct and inspect the exterior flapper annually.
- Test smoke and carbon monoxide alarms monthly, replace batteries annually, and replace entire sensor units strictly every ten years (or per manufacturer expiration stamp). Aging sensors silently fail even when test buttons still chirp.
- Leaving circuit breakers scribbled with vague faded notes or blank labels forces panicked guessing during plumbing leaks, electrical arcing, or appliance replacements. Test and map every breaker accurately to specific rooms and outlets using printed laminated labels mounted inside the panel door.
- Skipping periodic sacrificial anode rod checks on storage water heaters lets hard water corrode the steel lining silently until the tank ruptures. Schedule anode inspection every three to five years and flush sediment annually to preserve service life.
- Inspect and replace the sacrificial anode rod inside storage water heaters every three to five years depending on water hardness. Once the rod depletes completely, corrosive minerals attack the steel tank liner directly and trigger sudden leaks.
- Neglecting HVAC air filters across high-run seasons chokes blower airflow, hikes electricity draw, and damages heat exchangers or cooling coils. Set recurring quarterly filter reminders sized to exact filter dimensions.
- Cleaning only the front lint screen while skipping the rigid exhaust duct allows combustible lint to choke airflow and overheat heating elements; disconnect and brush the full exterior dryer duct once every year.
- Swapping fresh batteries into smoke alarms older than ten years leaves worn chemical sensors unreliable even when the test chirp sounds. Replace the entire detector unit at its printed ten-year manufacture mark.
- Ignoring sacrificial anode rod inspection and annual sediment flushing in tank water heaters accelerates interior rust and premature tank leaks; schedule yearly drain flushes and inspect anode rods every three years.
- Letting a tank water heater run untouched for a decade allows the sacrificial magnesium anode rod to dissolve completely, exposing bare steel tank walls to rapid rust and sudden basement flooding. Inspect the anode rod every three to five years and flush sediment annually from the drain valve.

- Leaving a tank water heater temperature-and-pressure relief valve untested past its five-year service interval lets mineral buildup seize the mechanism before an overpressure event. Test the lever annually with a catch bucket and schedule full valve replacement every five years or whenever weeping occurs.
- Replacing furnace or heat-pump filters rapidly without checking the airflow arrow forces the blower motor to pull against reinforced backing, raising energy draw and overheating coils. Mark the return-to-blower arrow permanently on the plenum door.
- When laundry rooms rely on ribbed flexible foil or vinyl exhaust tubing, ridges trap damp lint that restricts airflow and elevates fire risk. Replace non-rigid transition ducts with smooth rigid or semi-rigid metal ducting and inspect the exterior damper flap annually.
- Swapping fresh batteries into ceiling smoke alarms older than ten years creates false confidence while degraded ionization or photoelectric sensors silently lose sensitivity. Log manufacture dates during annual checks and replace entire alarm units at the ten-year mark.
