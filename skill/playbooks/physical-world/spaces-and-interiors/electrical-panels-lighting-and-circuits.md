---
id: physical-world/spaces-and-interiors/electrical-panels-lighting-and-circuits
pillar: physical-world
subdomain: spaces-and-interiors
tags: ["electrical", "breaker-panel", "circuits", "lighting", "afci-gfci"]
file_types: ["*.md", "*.pdf", "*.csv", "*electrical*", "*panel*", "*circuit*", "*lighting*"]
---
# Domain Playbook: Electrical Panels, Lighting & Circuits

*Covers: Residential/light-commercial service-panel load calculations, AFCI/GFCI protection placement, multi-wire branch circuit (shared-neutral) handle-ties, dedicated 120V/240V appliance/EV circuits, conductor ampacity and voltage drop, box-fill limits, dimmer-to-LED driver compatibility, and recessed IC-rated fixture clearances.*

## Map
- Inventory main service amperage (`100A/200A/400A`), panel manufacturer/model (flagging known recalled/obsolete bus designs), spare breaker spaces, surge protection device (`SPD`), and grounding/bonding electrode path.
- Map every branch circuit breaker: amperage, wire gauge (copper vs. aluminum), insulation type, dedicated vs. shared loads, multi-wire branch circuits (`MWBC`) sharing one neutral, and AFCI/GFCI protection status.
- Document high-draw continuous loads (EV charger, heat pump, range, dryer, tankless water heater, workshop dust collector/saw) applying the 80% continuous-duty sizing rule (`125%` breaker factor).
- Record lighting zones, driver/transformer locations, dimmer control protocol (`0-10V`, `TRIAC/ELV`, `DALI`), recessed fixture `IC`/airtight ratings, and clear emergency egress/path lighting coverage.

## Simulate
1. **Peak Simultaneous Continuous-Load Demand**:
   - Model Level 2 EV charging running simultaneously with an electric dryer, HVAC compressor, and induction cooktop. Verify total calculated demand remains safely within main-service ampacity without nuisance main-breaker trips or load-shedding gaps.
2. **Multi-Wire Branch Circuit (MWBC) Out-of-Phase Check**:
   - Suppose two circuits sharing a single neutral land on the same panel phase leg after a breaker swap. Neutral return current *adds* instead of cancels, silently overheating the neutral wire behind drywall without tripping either breaker.
3. **Recessed Fixture Buried Under Attic Insulation**:
   - Place blown-in cellulose over non-IC rated recessed cans. Simulate 4-hour evening lighting runtime to verify heat cannot accumulate past fixture thermal limits or ignite neighboring insulation fibers.
4. **Dimmer / LED Flicker & Ghosting at Low Trim**:
   - Test a legacy forward-phase incandescent dimmer driving modern LED retrofit bulbs at 10% brightness. Check for audible buzz, shimmer, slow turn-on, or phantom glow when switched off.

## Line-Level & Implementation Checks
- **Handle-Ties & Phase Separation on MWBCs**: Confirm every multi-wire branch circuit uses a common-trip 2-pole breaker (or listed handle-tie) landing on opposite phase legs so disconnecting one leg kills the shared neutral and currents cancel properly.
- **Box-Fill & Derating Discipline**: Verify junction and switch boxes stay within NEC-equivalent conductor volume limits, and bundled cables passing through shared bore holes apply ampacity derating factors.
- **Dedicated Circuits & Wet-Zone Protection**: Check bathrooms, kitchens, garages, basements, and exterior outlets carry GFCI protection (with accessible reset locations), while bedrooms/living spaces follow AFCI standards and heavy appliances run on dedicated circuits.
- **Accurate Directory & Disconnect Labeling**: Confirm every breaker slot uses plain-language room + load labels (no faded "MISC / PLUGS") matching verified physical circuit tracing, with main disconnects unobstructed (`30" × 36"` working clearance).

## Verification Commands
```bash
# Scan electrical plans or panel schedules for missing load calcs, shared neutrals, or obsolete gear
rg -ni "(TBD|TODO|aluminum branch|double.?tap|non.?ic|zinsco|federal pacific|no load calc|shared neutral)" *electrical* *panel* *circuit* *lighting* *.md 2>/dev/null || true
```

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| **Double-tapped single-wire breaker lugs** | Two conductors jammed into a lug rated for one wire | Loose clamping creates arcing heat and melted bus insulation inside the panel |
| **Unlinked MWBC / same-phase shared neutral** | Shared neutral serving two single-pole breakers on one leg | Neutral carries double rated current silently with zero breaker trip protection |
| **Continuous EV/HVAC load at 100% rating** | 40A continuous EV charger wired onto a 40A breaker/wire | Sustained thermal cycling trips breakers or degrades conductor terminations |
| **Missing GFCI or hidden inaccessible reset** | Exterior/garage receptacle fed off an unlabeled buried GFCI | Shocks go unprotected or users assume wiring failed when reset trips silently |
| **Non-IC recessed cans under attic insulation** | Air-leaky metal cans buried in fiberglass/cellulose | Overheating fire hazard plus major attic air-leakage condensation loss |
| **Incompatible dimmer + LED driver** | Legacy incandescent dimmer causing flicker or low-end buzz | Premature LED driver failure, strobe headaches, and unreliable smart controls |

## Edge Cases
- **Subpanel Neutral-Ground Separation**: Bonding neutral and ground bars together inside a downstream *subpanel* (instead of only at the main service disconnect) creates parallel return current across metal conduits and appliance frames, creating dangerous shock potentials.
- **Aluminum Branch-Circuit Thermal Creep**: Legacy 1960s–70s solid aluminum branch wiring expands/contracts under load and oxidizes at standard brass/steel device screws, requiring approved `COPALUM` crimps or `AlumiConn` lugs rather than ordinary twist-on connectors.
- **Long Outbuilding Voltage Drop**: Running 120V power > 100 ft to a shed or gate with minimum code ampacity wire causes voltage sag that stalls motor compressors and burns out sensitive electronics; size conductors for `<= 3%` branch voltage drop.
- **Back-Stabbed Receptacle Chain Failures**: Daisy-chaining heavy space-heater or kitchen loads through spring-clamp back-stabbed outlets opens high-resistance contact arcs inside mid-wall boxes downstream before the breaker ever detects an overcurrent.

## Personas
- **Homeowner / Space Designer**: Needs safe capacity margin for future EV/heat-pump electrification, reliable flicker-free dimming, and clearly labeled breaker directories.
- **Licensed Electrician / Inspector**: Verifies load calculations, torque specs on lugs, MWBC handle-ties, proper subpanel grounding isolation, and box-fill/derating compliance.
- **Lighting / Smart-Home Integrator**: Matches dimmer topology (`ELV/MLV/0-10V`) to driver specs, verifies neutral wires in smart-switch boxes, and documents scene fail-safes.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When two branch circuits sharing a single neutral conductor (multi-wire branch circuit) are placed on the same panel phase leg without a 2-pole linked breaker, return currents sum instead of canceling and can overheat the neutral silently inside walls; always land MWBC legs on opposite phases under a common-trip breaker or listed handle-tie.
- When a downstream subpanel mistakenly bonds its neutral bar to its grounding bar or metal enclosure, return current splits onto grounding conductors and metallic piping, energizing exposed frames during faults; keep neutral and ground strictly isolated in every subpanel and bond only at the main service disconnect.
- When continuous loads such as Level 2 EV chargers or electric water heaters run at 100% of breaker ampacity for hours, sustained terminal heating fatigues lugs and causes nuisance trips or melted insulation; size continuous-duty branch breakers and copper conductors to at least 125% of steady load current (80% utilization cap).
- When two independent branch wires are clamped underneath a breaker terminal lug rated for only one conductor, uneven clamping pressure loosens over thermal cycles and produces arcing inside the load center; split the feed with an approved pigtail wire-nut/splice inside the panel or add a listed tandem/dedicated breaker.
- When LED dimmer switches are paired with non-dimmable or incompatible phase-cut drivers on shared circuits, low-load flicker, audible buzzing, and premature driver capacitor failure occur even with brand-new fixtures; match forward-phase/reverse-phase (ELV/0-10V) dimmers strictly to the fixture manufacturer's compatibility list and respect minimum watt loads.
