---
id: physical-world/home-and-maintenance/plumbing-water-and-drainage
pillar: physical-world
subdomain: home-and-maintenance
tags: ["plumbing", "drainage", "backflow", "water-heater", "shutoff-valves"]
file_types: ["*.md", "*.pdf", "*.csv", "*plumbing*", "*drain*", "*water*", "*sewer*"]
---
# Domain Playbook: Plumbing, Water & Drainage

*Covers: Potable water supply piping, quarter-turn shutoff accessibility, pressure-reducing valves (PRVs) and thermal expansion tanks, drain-waste-vent (DWV) slope and trap-seal integrity, backflow prevention, water-heater relief discharge, sump/ejector pump redundancy, exterior grading/French drains, and automatic leak shutoffs.*

## Map
- Inventory every main and fixture shutoff valve (quarter-turn ball vs. aging gate/multi-turn), pressure-reducing valve (PRV), backflow preventer, and automatic leak-shutoff sensor with clear physical labels.
- Trace potable supply risers (copper, PEX, CPVC, legacy galvanized/polybutylene) alongside hot-water recirculation loops and unconditioned wall runs vulnerable to winter freeze.
- Map drain-waste-vent (DWV) stacks, horizontal branch slope, floor drains, cleanout caps, sewer backwater valves, and sump/ejector pump discharge paths to exterior daylight or storm sewer.
- Document water-heater capacity, anode/flush schedule, thermal expansion tank pre-charge, and T&P (temperature and pressure) relief valve termination.

## Simulate
1. **Supply Line Rupture While Unoccupied**:
   - Assume a braided toilet supply hose or washing-machine line bursts during a 4-day trip. Verify whether smart auto-shutoff valves isolate flow immediately and whether floor drains/pans catch residual volume.
2. **PRV Failure / Overnight Pressure Spike**:
   - Simulate a failed pressure-reducing valve allowing street pressure (> 80 psi) or closed-system thermal expansion to hit domestic fixtures. Check whether an expansion tank and working T&P relief line prevent appliance gasket blowouts.
3. **Heavy Rainstorm & Sump Power Outage**:
   - Assume 3 inches of rain falls during a neighborhood power outage. Confirm the sump pump has battery or water-powered backup, a silent check valve, and discharge routed well away from the foundation footing.
4. **Main Sewer Backup / Trap Siphonage**:
   - Walk through simultaneous draining of high-flow fixtures (washer + tub). Verify DWV venting prevents gurgling/siphoning of nearby P-traps and that basement fixtures have backwater-valve protection where required.

## Line-Level & Implementation Checks
- **Valve & Access Discipline**: Confirm main and branch shutoffs are accessible quarter-turn ball valves (not buried behind drywall or stuck gate valves) and tagged with plain-language zone labels.
- **Pressure & Expansion Control**: Verify static supply pressure stays within safe appliance range (typically 50–65 psi, max 80 psi), with a properly pre-charged expansion tank whenever a PRV or check valve creates a closed loop.
- **DWV Slope & Venting**: Check horizontal drain runs maintain continuous slope (neither flat nor over-steep where solids strand) and never substitute mechanical air-admittance valves (AAVs) without checking local code and access.
- **Relief & Drainage Safety**: Confirm water-heater T&P discharge pipes run full-size downward to a safe visible drain/termination without threaded caps, reductions, or upward loops.

## Verification Commands
```bash
# Scan plumbing/drainage specs for missing backflow, expansion, or shutoff safeguards
rg -ni "gate valve|polybutylene|no expansion tank|TBD|TODO|capped|S-trap" *plumbing* *drain* *water* *.md
```

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| **Seized multi-turn main shutoff valve** | Old gate valve untouched for years near drywall | Stem snaps or fails to seal during active pipe burst, multiplying flood damage |
| **Closed system without expansion tank** | PRV or backflow check valve installed with no tank | Overnight thermal expansion spikes pressure past 100 psi, bursting hoses and T&P valves |
| **Improper DWV slope or S-trap retrofit** | Flat/sagging drain runs or unvented traps | Chronic clogs, slow draining, or siphoned traps venting sewer gas indoors |
| **Single sump pump without backup power** | AC-only sump pump serving finished basement | Storm outage disables pump right as groundwater peaks, flooding finished space |
| **Negative exterior grading & short downspouts** | Soil sloping toward foundation; splash blocks < 4 ft | Roof runoff saturates foundation walls and overwhelms perimeter drain tile |

## Edge Cases
- **Hidden Slow Leaks Behind Shower Valves**: Micro-leaks inside wet walls rarely trigger flow-based smart shutoffs tuned only for burst gpm thresholds; pair whole-home ultrasonic valves with point moisture pucks in vanities and mechanical pans.
- **Evaporated Floor-Drain Trap Seals**: Infrequently used basement/mechanical floor drains lose water seals during dry winter heating months, letting sewer odors seep in until topped up or fitted with trap primers.
- **Mixed-Metal Dielectric Corrosion**: Joining copper directly to galvanized steel without a dielectric union or brass transition causes accelerated galvanic corrosion and pinhole leaks at the joint.
- **Water-Hammer Arrestor Omission on Fast Valves**: High-efficiency dishwashers and washing machines slam solenoid valves shut; without arrestors, pressure shockwaves rattle pipes and fatigue solder joints.

## Personas
- **Homeowner / Property Owner**: Needs clearly labeled quarter-turn shutoffs, leak sensors under high-risk appliances, verified pressure bounds, and zero hidden surprise bursts.
- **Licensed Plumber / Inspector**: Needs clean DWV slope/vent diagrams, accessible cleanouts, dielectric transitions, approved backflow assemblies, and code-compliant T&P discharge paths.
- **Facilities / Maintenance Manager**: Needs scheduled T&P test logs, sump backup battery replacements, annual PRV pressure checks, and winterized exterior sillcocks.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When a pressure-reducing valve or backflow preventer converts a building's supply into a closed loop without adding a thermal expansion tank pre-charged to static line pressure, water-heater cycling spikes pressure past appliance limits overnight; install and annually verify a matched expansion tank whenever adding check valves.
- When sump pumps discharge through long horizontal lines routed close to the foundation or without a check valve, pumped water either drains right back into the pit or re-saturates footing drains during heavy rain; add a silent check valve and extend discharge lines at least 6–10 ft downslope away from the building envelope.
- When rarely used mechanical-room or basement floor drains dry out during low-humidity winter months, lost P-trap water seals allow sewer gas to enter occupied spaces silently; install a mechanical trap seal/primer or add quarterly water top-ups to the maintenance checklist.
- When copper supply piping connects directly to galvanized steel nipples or water-heater ports without dielectric unions or brass transitions, galvanic corrosion accelerates pinhole leaks and internal rust choking right at the junction; install approved brass fittings or dielectric unions at every dissimilar-metal interface.
- When outdoor hose bibs or irrigation lines rely only on indoor shutoff valves without draining trapped exterior water before hard freezes, residual water expands behind siding and splits the pipe inside the wall cavity unseen until spring thaw; install frost-free sillcocks pitched outward, disconnect all hoses, and bleed isolation drains before first freeze.
- When high-velocity solenoid shutoff valves (washing machines, dishwashers, ice makers) slam shut without water-hammer arrestors or secured pipe strapping, pressure spikes vibrate joints loose inside walls and split braided supply lines over time; install piston-type arrestors near fast-acting valves and replace rubber supply hoses with braided stainless every 5–7 years.
