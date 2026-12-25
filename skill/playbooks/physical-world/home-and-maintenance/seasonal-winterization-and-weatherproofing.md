---
id: physical-world/home-and-maintenance/seasonal-winterization-and-weatherproofing
pillar: physical-world
subdomain: home-and-maintenance
tags: [winterization, weatherproofing, freeze-protection, insulation, storm-prep]
file_types: ["*.md", "*.csv", "*winter*", "*checklist*"]
risk_domain: structural
---

# Domain Playbook: Seasonal Winterization & Weatherproofing

*Covers: Pipe freeze prevention, exterior hose-bib and sprinkler blowouts, air sealing and attic insulation, ice-dam prevention, gutter/drain clearing, and heating backup readiness.*

## Map
- **Scope Boundary**: Preventive-checklist audit only—never replaces a licensed HVAC/plumbing contractor or certified chimney/combustion inspector for fuel-burning appliances and freeze-line repairs.
- **Plumbing Freeze Envelope**: Exterior hose bibs, irrigation backflow/lines, unheated crawlspaces/garages, under-sink pipes on exterior walls, and main shutoff access.
- **Thermal & Air-Barrier Shell**: Attic hatch weatherstripping, recessed can-light air sealing, rim-joist spray foam/caulk, door sweeps, and window glazing/storm inserts.
- **Roof, Gutter & Ice-Dam Zone**: Gutter/downspout leaf clearing, attic bypass air sealing (`stack effect`), soffit-to-ridge ventilation baffles, and roof valley flashing.
- **Heating & Chimney Stack**: Furnace/boiler combustion tune-up, chimney sweep (`creosote` check), heat-pump defrost drain clearance, and thermostat battery swap.
- **Winter Storm & Outage Kit**: Snow-melt/sand (concrete-safe!), generator/fuel readiness, shovel/roof-rake access, and secondary freeze-drain protocol.

## Simulate
1. **-15°C Deep-Freeze + 48-Hour Power Outage Drill**:
   - Trace indoor temperature decay if grid heat fails at `-15°C` (`5°F`): uninsulated garages and exterior-wall sink cabinets drop below `0°C` within `8–14 hours`.
   - Verify whether owner knows exact drain-down steps (shut main valve -> open lowest basement tap -> flush toilets -> open highest taps + pour RV antifreeze into P-traps) OR has non-grid backup heat (`vented propane/wood + CO alarms` or `backup generator running furnace blower`).
2. **Exterior Hose-Bib & Irrigation Blowout Audit**:
   - Leaving a garden hose screwed onto even a "frost-free" sillcock traps water inside the stem across the exterior wall line; the first hard freeze splits the copper tube inside the wall, flooding the basement invisibly the moment spring arrives and the spigot is turned on!
   - Verify: disconnect ALL hoses by first frost, shut interior isolation valves, open exterior spigots to drain, and blow out irrigation zones (`<= 50 PSI` compressed air) + drain PVB backflow valve.
3. **Ice-Dam Stack-Effect Diagnostic**:
   - Ice dams form NOT from cold weather alone, but from warm indoor air leaking into the attic (`around bathroom fans, attic hatches, plumbing chases`), melting roof snow that refreezes over cold unheated eaves. Check attic air sealing + `>= R-49` insulation + clear soffit baffles before adding band-aid roof heat cables.
4. **Wind-Driven Rain & Gutter Capacity Check**:
   - Pour test / visual check of all gutters after final leaf drop: clogged elbows send sheets of freezing water straight over fascia boards into window headers and down foundation walls.

## Line-Level & Implementation Checks
- **Freeze-Zone Line-Item Coverage**: Verify every exterior hose bib, irrigation zone (`<= 50 PSI` blowout), crawlspace pipe, and exterior-wall sink is listed with an explicit pre-frost shutoff/insulation action.
- **Outage Drain-Down Sequence**: Confirm the step-by-step drain-down list orders `Main Shutoff -> Lowest Tap -> Flush Toilets -> Highest Taps -> RV Antifreeze in P-Traps` cleanly.
- **Heat-Pump & Thermostat Tolerances**: Check outdoor unit snow-leg clearance (`>= 30 cm` above snowpack), thermostat battery swap, and indoor CO alarm verification when backup/wood heat is present.
- **Concrete & Chemical Safety**: Flag `NaCl` rock salt on `<2-yr` concrete or unvented indoor fuel heaters.

## Verification Commands
```bash
# Check winterization checklists for unresolved items or missing PSI/temperature thresholds
rg -n "(TBD|TODO|PLACEHOLDER|\[ \]|rock salt|unvented)" *winter* *checklist* 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Garden hose left attached to frost-free spigot** | First hard freeze in November | Trapped water splits pipe inside exterior wall; floods basement on first spring watering |
| **Closed cabinet doors under exterior-wall sinks** | Sub-zero cold snap overnight | Warm room air cannot reach supply lines against uninsulated rim joist; pipes burst behind vanity |
| **Sealing crawlspace vents without vapor/dehumidifier** | Stuffing fiberglass batts in damp crawlspace | Batts trap summer ground moisture, sagging with mold and rotting floor joists |
| **De-icing new concrete with rock salt (NaCl)** | Spreading cheap halite on <2-yr slab | Freeze-thaw osmotic pressure spalls and pits concrete surface permanently |
| **Unvented kerosene/propane heater indoors** | Emergency heating during grid outage | Rapid CO buildup, oxygen depletion, and massive moisture condensation on walls/windows |
| **Leaving wood-stove chimney un-swept >2 cords** | Cool smoky burns with damp pine | Glazed creosote ignites violent flue fire inside chimney chase |
| **Thermostat AA batteries ignored until winter** | Low battery in wall thermostat | Display blanks out at 03:00; furnace stops calling for heat while house freezes |

## Edge Cases
- **Vacation / Snowbird Home Monitoring**: Setting thermostat below `12°C` (`54°F`) risks localized freezing inside exterior-wall closets/cabinets even if hallway thermostat reads 13°C; maintain `>= 13–15°C`, shut main water off, and install cellular/Wi-Fi freeze + leak sensors.
- **Heat-Pump Outdoor Unit Snow Drift & Defrost Ice**: Drifting snow burying outdoor condenser coils blocks airflow and freezes fan blades; elevate unit on `>= 30 cm` snow legs above regional snowpack depth.
- **Sump Pump Discharge Hose Freezing Outdoors**: Corrugated black discharge hose lying flat on frozen lawn plugs with ice, burning out the basement sump motor during mid-winter snowmelt; slope rigid pipe continuously or install freeze-relief air-gap fitting at wall exit.
- **Sill-Plate & Dryer-Vent Pest Entry**: Shrinking fall temps drive mice/squirrels through `>6 mm` gaps around AC line-sets and unscreened soffit vents; seal with stainless steel wool + polyurethane foam/hardware cloth.

## Personas
- **Northern Cold-Climate Homeowner**: Needs October hose/sprinkler blowout, November attic/rim-joist air seal check, snow-leg heat-pump clearance, and clear outage drain-down card.
- **Mild-Climate Resident Facing Rare Freeze**: Homes lack deep pipe insulation (`crawlspace pipes exposed`, slab-edge manifolds); needs foam pipe sleeves, insulated hose-bib covers, and shutoff valve knowledge before rare `-5°C` arctic blast.
- **Wood-Stove / Fireplace Household**: Needs annual CSIA chimney sweep, seasoned dry firewood (`< 20%` moisture), metal ash bucket stored `>= 3 m` from deck, and fresh CO alarms on every floor.
- **Mountain Cabin / Seasonal Property Owner**: Needs full 20-minute winterization drain-down + RV antifreeze checklist laminated right beside main shutoff valve.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always disconnect every outdoor garden hose before the first freeze—even on frost-free sillcocks—because a trapped hose holds water inside the wall stem where it bursts silently until spring.
- **Trapped Water Behind Exterior Shutoff Valve**: When shutting off exterior hose bibs before freezing weather, disconnect hoses and open both the exterior faucet and the interior bleeder cap after closing the supply valve; leaving water trapped between the valve and the sillcock freezes and splits the pipe inside the wall.
- **Exterior Hoses Left Connected Through First Freeze**: Leaving garden hoses attached to exterior frost-free sillcocks during freezing temperatures traps water inside the valve stem and splits the interior pipe. Disconnect all hoses, close interior shutoff valves, and bleed exterior lines before the first freeze.
- **Winterization Outdoor Hose Bibb Pipe Freeze Burst**: Leaving garden hoses connected to outdoor frost-free sillcocks during freezing winter temperatures prevents internal valve draining. Disconnect outdoor hoses before initial sub-freezing temperatures.
- **Autumn Winterization Omitting Exterior Hose Bib Shutoff**: When seasonal winterization covers thermostat checks without shutting interior isolation valves and draining exterior hose bibs, freezing nights burst copper sillcocks; shut interior valves and bleed outdoor spigots before first frost.
- Clear roof gutters, downspouts, and foundation splash blocks each autumn before heavy rains or freezing temperatures arrive. Blocked troughs overflow behind fascia boards and pool water straight against basement walls.
- Letting fallen autumn leaves clog roof gutters and downspouts causes storm runoff to overflow directly alongside foundation walls rather than draining away from the structure. Clean gutters and verify downspout extensions channel water at least 1.5 meters past foundation footings before rainy seasons.
- Leaving garden hoses connected through the first hard freeze traps water inside exterior sillcocks, expanding ice back into the wall cavity and causing hidden pipe ruptures when temperatures thaw. Disconnect all hoses, shut off interior isolation valves, and drain exterior bibs before freezing weather arrives.
- Leaving a garden hose connected through autumn traps water inside outdoor frost-free faucets so freezing temperatures rupture the hidden supply line. Disconnect, drain, and cap exterior spigots before first frost.
- Leaving uninsulated supply pipes exposed inside unheated garages or exterior cabinets risks overnight freezes during sharp cold snaps. Wrap vulnerable runs with foam sleeves and open sink cabinets during deep freezes.
- Entering freezing weather with leaf-packed roof gutters traps meltwater along eaves, forming heavy ice dams that force leaks back under shingles; clear downspouts and gutters thoroughly after final autumn leaf drop.
- Entering freezing weather with leaf-blocked gutters traps refreezing meltwater beneath shingles and leaks water behind interior drywall. Clear gutters and verify downspout extensions before hard freezes.
- Leaving garden hoses attached to frost-free exterior spigots during hard freezes traps standing water inside the valve body, bursting the pipe inside the wall cavity when spring thaws begin. Disconnect hoses, drain exterior lines, and shut interior isolation valves before first frost.
- Leaving garden hoses attached to outdoor spigots into freezing weather traps water inside frost-free valves and cracks interior supply pipes; disconnect hoses, shut interior isolation valves, and drain exterior spigots before the first hard freeze.
- Disconnect garden hoses, drain exterior lines, and shut interior isolation valves before the first hard freeze every autumn. Water trapped inside attached hoses expands back into exterior sillcocks and bursts hidden wall pipes upon thaw.
- When aggressive envelope air sealing is combined with high-volume exhaust fans and naturally drafted fuel appliances, indoor negative pressure can backdraft flue gases indoors. Pair tight winterization air sealing with combustion makeup air checks and working carbon monoxide alarms.
- Blowing loose-fill attic insulation up to the roof deck without installing rafter baffles blocks soffit intake vents, trapping moist winter air and causing roof sheathing mold. Install continuous vent chutes at every bay before adding insulation.
- Turning exterior sprinkler or hose-bib isolation valves back on during a brief mid-winter warm spell without repeating a full drain-down traps water in exposed piping when temperatures drop again. Keep seasonal lines shut and blown clear until after the local final hard-freeze date.
- Setting deep energy-saving setback temperatures during cold snaps or disabling occupancy sensors to trim heating bills lets interior wall cavities dip toward freezing while rooms look mildly cool. Configure a hard minimum safety floor above freezing inside smart thermostats and lock vacation profiles against automatic setback overrides.
- Properties in temperate regions often rely on shallow backflow preventers that survive normal winters but crack during rare hard-freeze events, causing major spring water leaks. Shut off the irrigation supply line, drain the backflow assembly valves, and wrap exposed brass fittings before forecast sub-freezing temperatures.
- Setting a programmable thermostat to off rather than a minimum heat floor when leaving a residence vacant allows indoor plumbing to freeze during sudden overnight cold snaps. Keep heating enabled to at least 55 degrees Fahrenheit during unoccupied winter periods and verify backup battery power before departure.
- Leaving air leaks or thin insulation strips along attic eaves warms the underside of snow-covered roofs above freezing while overhangs stay sub-freezing, triggering rapid melt-refreeze ice dams. Air-seal ceiling penetrations and verify uniform attic insulation depth before heavy snowfall.
- Standard thin foam sleeves slow short overnight chills but still allow stagnant water in unheated walls to freeze solid during prolonged sub-zero spells. Pair thicker closed-cell insulation with controlled drip flow or heat tape below local design minimums.
- Wrapping constant-wattage pipe heat cable in overlapping spirals concentrates heat beyond the jacket thermal rating and creates a fire hazard on plastic supply lines. Install UL-listed self-regulating cable in straight runs or spaced per manufacturer pitch limits and plug into GFCI-protected outlets.
- Switching on roof-edge heat cables only after heavy icicles form melts snow under the dam while leaving the outer lip frozen, forcing trapped water backward under shingles. Test and energize melt cables before the first sustained freezing storm arrives.
- When sump pumps sit idle through dry winter months, debris and mineral buildup jam the float switch until snowmelt floods the basement. Pour a measured bucket of water into the pit each autumn and late winter to verify float activation and check-valve seating.
- Leaving shallow surface downspout extensions filled with standing meltwater before the first hard freeze creates ice plugs that back water under siding and into basements. Pitch extensions continuously downward and disconnect flat hoses before temperatures fall below freezing.
