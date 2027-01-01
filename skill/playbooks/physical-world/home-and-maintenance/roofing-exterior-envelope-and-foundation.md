---
id: physical-world/home-and-maintenance/roofing-exterior-envelope-and-foundation
pillar: physical-world
subdomain: home-and-maintenance
tags: ["roofing", "flashing", "building-envelope", "foundation", "waterproofing"]
file_types: ["*.md", "*.pdf", "*.csv", "*roof*", "*envelope*", "*flashing*", "*foundation*"]
---
# Domain Playbook: Roofing, Exterior Envelope & Foundation

*Covers: Roof assemblies and underlayment, ice-and-water shield placement, step/counter/kickout flashing, attic intake-vs-exhaust ventilation balance, window/door sill flashing pans, siding rainscreens, exterior grading slope, foundation waterproofing, perimeter drain tile, and structural settlement crack triage.*

## Map
- Inventory roof pitch, material type (asphalt shingle, standing-seam metal, tile, low-slope membrane), deck sheathing, underlayment, ice-and-water shield extent, and every penetration (chimney, skylight, plumbing boot, solar standoff).
- Map all wall-to-roof intersections, kickout flashing points, window/door rough-opening flashing sequences (sill pan → jamb → head → WRB shingling), and exterior cladding drainage plane (rainscreen air gap vs. face-sealed stucco/EIFS).
- Document attic insulation depth, baffle clearance, continuous soffit intake free area vs. ridge/exhaust vent free area (avoiding mixed exhaust types that short-circuit airflow).
- Trace foundation wall material (poured concrete, CMU block, rubble stone), exterior waterproofing membrane, dimple mat, perimeter footing drain, daylight/sump discharge, and finished soil grade slope away from the structure.

## Simulate
1. **Wind-Driven Rain at Roof-to-Wall Intersection**:
   - Simulate a horizontal 50 mph storm pushing rain sideways along a dormer or chimney wall. Verify kickout flashing diverts runoff into the gutter instead of behind siding, and step flashing interlocks shingle-by-shingle underneath counter-flashing.
2. **Freeze-Thaw Ice Dam Formation**:
   - Model heavy snow atop a warm attic with blocked soffit baffles and mixed ridge + gable vents. Check whether ice-and-water shield extends at least 24 inches inside the warm exterior wall plane to prevent meltwater backing under shingles.
3. **Uncontrolled Window Head / Sill Penetration**:
   - Assume upper window caulk fails in year five. Trace whether water travels down the weather-resistive barrier (WRB) onto a sloped sill pan and exits cleanly to the exterior, or drops straight into the framed wall cavity.
4. **Saturated Spring Soil Against Foundation Wall**:
   - Simulate 4 inches of rain across two days with clay backfill. Verify positive exterior grade drops away from the wall for the first 6–10 feet and footing drains relieve hydrostatic pressure before groundwater pushes through cold joints or crack planes.

## Line-Level & Implementation Checks
- **Shingle-Lapped Flashing Continuity**: Confirm every flashing layer, WRB lap, and window tape sheds water *outward and downward* (upper layer always overlaps lower layer) with zero reverse-lapped seams or reliance on surface caulk alone.
- **Balanced Attic Ventilation**: Verify soffit intake net free area equals or slightly exceeds exhaust vent area (`NFA` ~1:150 or 1:300 with vapor retarder) and remove conflicting powered/gable vents that pull air sideways instead of ridge-to-soffit.
- **Positive Foundation Grading & Drain Termination**: Check soil slopes down at least 6 inches within the first 10 feet from the foundation wall, downspouts discharge well past the backfill zone, and crawlspace/basement vapor barriers seal cleanly to perimeter walls.
- **Structural vs. Shrinkage Crack Classification**: Document crack width, direction (horizontal/stair-step vs. hairline vertical), active offset, and telltale gauges before specifying cosmetic patching versus structural underpinning or carbon-fiber bracing.

## Verification Commands
```bash
# Scan roofing, envelope, or foundation specs for missing flashing, caulk-only seams, or ventilation conflicts
rg -ni "(caulk only|no kickout|TBD|TODO|face.?seal|gable and ridge|negative grade|efflorescence)" *roof* *envelope* *flashing* *foundation* *.md 2>/dev/null || true
```

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| **Missing kickout flashing at roof-to-wall** | Gutter terminates flush against siding without diverter | Water pours directly behind cladding, silently rotting sheathing and rim joists |
| **Caulk-only flashing or reverse-lapped WRB** | Exposed sealant smeared over metal/wall joints without step flashing | UV breakdown opens invisible leak paths directly into framed cavities |
| **Mixed attic exhaust vents short-circuiting** | Ridge vent installed alongside gable louvers or powered attic fan | Exhaust pulls air from neighboring vent instead of soffits; roof deck sweats and molds |
| **Flat or reverse-graded exterior backfill** | Mulch beds or patios pitching slightly toward foundation wall | Chronic hydrostatic pressure drives water through slab seams and block walls |
| **Face-sealed siding over trapped moisture** | Masonry/stucco tight against WRB with no drainage gap | Wind-driven moisture stays trapped against OSB sheathing, accelerating rot |
| **Ignoring horizontal basement wall cracks** | Bowing block or poured wall patched only with hydraulic cement | Active lateral soil pressure progresses toward structural wall failure |

## Edge Cases
- **Low-Slope Transition Without Membrane**: Continuing standard overlapping asphalt shingles onto a porch roof or dormer pitched below 2:12–3:12 allows capillary pull and wind-blown rain to track backwards up the fasteners; specify self-adhered or single-ply low-slope membrane.
- **Solar Racking Standoffs Installed Over Old Roofs**: Mounting a 25-year solar array onto shingles with less than 10 years of remaining life forces expensive array tear-down and re-install mid-lifecycle; align roof replacement before racking penetrations.
- **Spray-Foam Unvented Roof Deck Trap**: Applying open-cell spray foam directly under a roof deck without proper exterior rigid insulation or vapor control in cold climates risks winter condensation accumulating hidden against the plywood sheathing.
- **Tree-Root & De-Icing Salt Attack on Masonry**: Planting deep-rooted trees or heavy winter de-icing salts tight against brick/concrete foundations accelerates spalling, mortar washout, and cracked footing drains over repeat freeze-thaw cycles.

## Personas
- **Homeowner / Building Owner**: Needs leak-free service life, documented flashing photo logs prior to cladding close-up, and clear inspection intervals after major storms.
- **Envelope / Roofing Inspector**: Verifies shingle-lap physics, net-free-area ventilation math, sill-pan continuity, and active crack monitoring across seasons.
- **Structural / Waterproofing Contractor**: Separates surface dampness from hydrostatic pressure, preserves footing drain daylight flow, and specifies engineered stabilization for lateral wall movement.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When a roof-to-wall intersection terminates without kickout flashing to deflect gutter-edge runoff outward, rainwater channels invisibly behind siding and rots wall sheathing and rim joists long before indoor stains appear; install seamless metal kickout flashing lapping behind step flashing and into the gutter end.
- When ridge vents are paired with open gable louvers or powered attic fans on the same connected attic bay, exhaust pulls intake air from the nearest upper vent rather than sweeping up from the soffits, trapping heat and winter condensation at the roof deck; seal gable vents and keep one consistent ridge-to-soffit airflow path.
- When window or door replacements rely on exterior bead caulking without a sloped sill pan and shingle-lapped head flashing, minor sealant shrinkage admits wind-driven rain directly into the framing cavity; require continuous flashed sill pans draining outward and head flashing lapping behind the weather-resistive barrier.
- When basement or foundation walls exhibit horizontal or stair-step cracking accompanied by inward bowing, applying interior waterproof paint or hydraulic cement hides active lateral earth pressure without stopping structural movement; diagnose exterior grading/drainage and obtain structural engineering review before sealing.
- When low-slope roof penetrations or skylights rely on pitch-pocket mastic without rigid metal curbs raised above peak ponding depth and cricket diverters upslope, pooled water and freeze-thaw cycles crack sealant and leak directly into ceiling cavities; specify flashed raised curbs with tapered saddles to shed water around the penetration.
