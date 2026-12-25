---
id: physical-world/home-and-maintenance/vehicle-maintenance-and-roadtrips
pillar: physical-world
subdomain: home-and-maintenance
tags: [vehicle-maintenance, roadtrip, ev-charging, payload, roadside-safety]
file_types: ["*.csv", "*.gpx", "*vehicle*", "*roadtrip*", "*checklist*"]
risk_domain: life-safety
---

# Domain Playbook: Vehicle Maintenance & Roadtrips

*Covers: Pre-trip mechanical inspection (tires, brakes, fluids, 12V battery), payload/GVWR limits, realistic range/EV charging buffers, mountain/winter traction, and roadside recovery kits.*

## Map
- **Scope Boundary**: Readiness and maintenance-log audit only—never replaces an ASE-certified mechanic or OEM safety-recall inspection for brakes, steering, or structural suspension work.
- **Rolling & Braking Triangle**: Tire tread depth (`>= 3 mm` rain / `4–5 mm` snow), cold PSI + spare tire PSI, sidewall age (`<= 6 yr` DOT code), brake pad thickness, and lug-nut torque.
- **Powertrain & Fluids**: Engine oil level/interval, coolant freeze point & hoses, transmission/diff fluid, wiper blades/washer fluid (`-30°C` winter mix), and 12V battery load health (`>3–5 yr` check).
- **Load, Roof & Tow Limits**: Curb weight + passengers + cargo + tongue weight (`<= door-jamb payload sticker!`), roof-rack dynamic load limit (`often only 50–75 kg`), and sightline clearance.
- **Range, Fuel & Charging Topology**: Real highway consumption (`115 km/h` + roof box + cold headwind), reserve buffer (`>= 20–25%`), and backup station spacing along remote corridors.
- **Roadside Recovery & First-Aid**: Jumper pack (`Li-ion` charged), full-size/donut spare + working jack + breaker bar, reflective triangles/vests, tire inflator, tow strap, and seasonal survival layers.

## Simulate
1. **Door-Jamb Payload & Roof-Rack Math**:
   - Check the yellow/white door-jamb tire-and-loading sticker (NOT brochure towing max!). A compact SUV rated for `410 kg` (`900 lb`) payload loaded with 4 adults (`310 kg`) + rooftop cargo box (`20 kg` box + `50 kg` gear) + trunk coolers (`60 kg`) = `440 kg` -> overloaded!
   - Remember: roof rails list *dynamic* (driving) limits (`typically 68–75 kg`) far below static parked tent loads, and a rooftop box cuts highway MPG/EV range by `12–22%`!
2. **Real-World Highway & Winter EV/Fuel Range Check**:
   - Never plan legs using EPA/WLTP combined range (`100% -> 2%`). At `115–120 km/h` in `0°C` rain or mountain grades, EV highway range drops `25–35%` (and fast-charging above `80%` slows drastically). Plan fast-charge stops on the `10–75%` window (`~65%` usable chunk), leaving `>= 20%` (`~60–80 km`) arrival reserve in case the target charger is broken or iced.
3. **Flat-Tire Roadside Execution Drill**:
   - Check the trunk BEFORE departing: does the vehicle even *have* a spare tire (many modern/hybrid/EVs ship only with a tiny 12V foam kit that fails on sidewall slashes)? Is the spare inflated to `60 PSI` (donuts drop to 15 PSI in 2 years)? Can the factory scissor jack lift a loaded car on soft gravel shoulder (`pack a 20×20 cm plywood jack pad`)?
4. **Steep Mountain Descent & Winter Pass Simulation**:
   - Riding friction brakes down a `12 km`, `7%` grade overheats fluid into vapor lock (`zero pedal!`); verify driver knows low-gear/engine-braking or regen levels, carries legal tire chains (`practice fitting in dry driveway first!`), and checks pass closure cams before committing past last services.

## Line-Level & Implementation Checks
- **Payload & Dynamic Roof-Load Sum**: Sum `Passengers + Cargo + Tongue_Weight + Roof_Box_And_Gear` against door-jamb payload (`kg`/`lb`) and roof dynamic rating (`<= 68–75 kg`).
- **Leg Distance & Reserve Buffer**: For every route leg row, verify `Leg_Distance <= Usable_Real_Range * 0.75` (leaving `>= 20–25%` arrival reserve) and confirm backup fuel/charging station within reserve range.
- **Tire, Spare & Lug-Key Tolerance**: Check tread depth (`>= 3–4 mm`), DOT age (`<= 6 yr`), cold spare PSI (`60 PSI` donut), lug-key presence, and jack pad.
- **Cabin Cargo & Clearance**: Verify heavy cargo sits below seatback height (or behind cargo net) and roof-loaded vehicle height is noted on steering-wheel reminder.

## Verification Commands
```bash
# Check vehicle/roadtrip CSVs for missing leg buffers or unresolved maintenance items
rg -n "(TBD|TODO|PLACEHOLDER|\[ \])" *vehicle* *roadtrip* *checklist* 2>/dev/null || true
# Validate GPX route files if present
python3 -c "import glob, xml.etree.ElementTree as ET; [ET.parse(f) and print('OK:', f) for f in glob.glob('*.gpx')]"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Ignoring donut spare PSI & missing wheel lock** | Flat tire 80 km from town at dusk | Spare is flat at 12 PSI or locking lug key was left in home garage; forced expensive tow |
| **Driving on 7-year-old "plenty of tread" tires** | Garaged car with old rubber | Hardened rubber loses wet grip and delaminates tread at highway speed in summer heat |
| **Planning EV legs to 3% at lone rural charger** | Relying on single-stall 50 kW station | Charger offline or blocked; zero range left to reach next station 45 km away |
| **Exceeding payload with hitch rack + 4 adults** | Heavy e-bikes or cargo tray on rear hitch | Rear springs bottom out, unloading front steer tires and blinding oncoming cars with headlights |
| **Mixing summer washer fluid into winter trip** | Freezing rain at mountain pass | Washer nozzles freeze solid instantly; salt spray turns windshield opaque at 100 km/h |
| **Dead 12V starter battery in hybrid/EV** | Assuming big traction pack starts car | 12V auxiliary battery dies at trailhead, locking doors and preventing main contactors from closing |
| **Unsecured heavy coolers/luggage in SUV cabin** | Hatch stacked above seatback line | Hard braking or collision turns `25 kg` cooler into lethal projectile into rear passengers' heads |

## Edge Cases
- **All-Wheel Drive Mismatched Tire Circumference**: Replacing one blown AWD tire against three half-worn tires (`>2–3 mm` tread delta) shears center viscous differentials within hundreds of km unless shaved or replaced as a pair/set.
- **Low-Clearance EV Underbody & Roof Height**: Low battery skid plates snag on rutted forest-service roads; rooftop bike racks (`2.7+ m` height) smash into parking-garage height bars and drive-through canopies (`put sticky note on steering wheel when bikes are loaded!`).
- **Rental / Borrowed Vehicle Unknowns**: Verify spare presence, fuel/plug type, windshield wiper condition, and toll transponder status in the rental lot before driving onto the highway.
- **Exhaust / Snowbank CO Hazard**: Running engine for heat while stuck in deep snow with tailpipe packed causes fatal cabin CO poisoning within 15 minutes; clear tailpipe perimeter + crack downwind window.

## Personas
- **Family Cross-Country Roadtripper**: Needs realistic `2.5–3 hr` bladder/stretch leg cadence, cargo kept below seatback height (or cargo net), and pre-downloaded offline maps.
- **EV Long-Distance Driver**: Needs `A->B` charger redundancy check (`>= 4+ stalls` preferred over single-plug sites), tire-repair + portable L1/L2 adapter (`J1772`/`NEMA 14-50`), and winter preconditioning plan.
- **Mountain / Ski Pass Commuter**: Needs `3PMSF` snow-rated tires, pre-fitted chains + waterproof gloves + kneeling mat + shovel, and `-30°C` washer fluid.
- **Occasional / Low-Mileage Driver**: Must track tire DOT manufacture date (`6-year` replacement rule) and 12V battery float-charging (`>2 weeks` parked drains modern telematics).

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always verify the spare tire's pressure (often 60 PSI), lug-wrench fit, and locking-lug key location before every long trip—and place a visual steering-wheel reminder whenever cargo is loaded on the roof.
- **Vehicle Roadtrip Fully Loaded Tire Pressure Under-Inflation**: Driving fully loaded roadtrip vehicles on highway trips using unladen door-jamb cold tire pressure recommendations causes excessive tire sidewall heat build-up. Adjust tire pressures for maximum gross vehicle weight rating payload.
- **Road Trips Without Checking Spare Tire Pressure**: Starting a long road trip without checking the spare tire's inflation pressure and lug-wrench fitment leaves drivers stranded with a flat spare on the shoulder. Verify spare tire PSI, jack, and wheel-lock key before departure.
- **Roadtrip Checklist Skipping Spare Tire Pressure Check**: When pre-trip vehicle checks inspect only the four mounted tires without checking the spare tire PSI and lug-wrench fitment, a highway flat leaves drivers stranded with a flat spare; check spare PSI and jack tools before every long trip.
- **Warm-Tire Pressure Setting Underinflation**: Always measure and set tire pressure when tires are cold (parked at least 3 hours or driven under 1 mile), because setting pressure immediately after highway driving overstates pressure by 3 to 5 psi and leaves tires underinflated once they cool overnight.
- Checking engine coolant level visually without testing fluid age or freeze-protection rating risks acidic internal corrosion and overheating on steep summer climbs; inspect hose suppleness and follow scheduled flush intervals.
- Checking only the four mounted tires before a long trip leaves an underinflated or flat spare unusable when a highway blowout occurs; check spare tire pressure, jack hardware, and lug-wrench fitment before every extended drive.
- Overlooking cracked rubber wiper blades and empty washer reservoirs turns routine highway storms into sudden visibility emergencies. Inspect wipers and top up fluid prior to seasonal travel.
- Checking only the four mounted driving tires prior to highway trips often leaves trunk spare tires dangerously flat or dry-rotted after years uninspected. Check spare tire pressure, jack hardware, and lug-wrench fitment during pre-trip inspections.
- Check air pressure inside the trunk spare tire and confirm the jack and lug wrench are present before long highway drives. Spare tires lose pressure quietly for years and leave drivers stranded when flats happen.
- Inspect windshield wiper rubber edges and top up washer fluid before seasonal highway road trips rather than waiting for heavy downpours. Streaking hardened blades reduce nighttime rain visibility drastically.
- Approving low-mileage vehicle tires purely by remaining tread depth ignores rubber hardening and sidewall cracking past six years of age. Inspect the four-digit DOT manufacture week and year before long highway drives.
- Setting tire pressures immediately after highway driving measures heat-expanded air and leaves tires under-inflated once ambient temperatures drop. Measure and adjust tire pressures cold using the door-jamb placard specification rather than the sidewall maximum.
- Assuming a trunk spare tire holds safe air pressure for years without ever checking it leads to discovering a flat donut spare right after suffering a highway blowout. Inspect spare tire PSI, jack hardware, and lug wrench fit before every long roadtrip.
- Checking engine oil exclusively before long road trips misses slow coolant loss that overheats engines on steep summer grades. Check coolant overflow level when the engine is cool before departure.
- Checking pad thickness alone misses aged hygroscopic brake fluid whose absorbed moisture lowers boiling points on long mountain downgrades. Inspect fluid service age before steep alpine road trips.
- Checking inflation only on mounted road tires leaves seldom-touched trunk spares severely underinflated by the time a puncture occurs. Check spare PSI and jack completeness before every long trip.
- Inspect the four-digit DOT manufacture date code on vehicle tire sidewalls alongside tread depth before long highway trips. Rubber compounds harden and crack after six to ten years even when parked indoors with deep remaining tread.
- Measuring tire PSI immediately after highway driving reads artificially high from heat expansion, disguising dangerously underinflated sidewalls that lower grip and accelerate blowout risk. Check tire pressure strictly when tires are cold before morning departures using the door-jamb placard specification.
- Arriving at a winter fast charger with a cold-soaked battery cuts peak charge rates severely and doubles stop duration while risking schedule misses. Enable navigation-linked battery preconditioning early enough to warm the pack before plugging in.
- When drivers rely solely on dashboard oil-life percentage reminders before towing or high-altitude mountain trips, slow consumption or short-trip moisture dilution goes undetected until low-pressure warnings trigger. Physically check dipstick level and color before departure.
- Judging towing safety solely by total trailer weight ignores vertical tongue-weight limits on the hitch receiver, which unload the front steering axle and degrade braking stability at highway speed. Weigh combined hitch tongue load alongside passenger and cargo payload before departure and stay below the lowest rated component limit.
- Installing a roof cargo box or bike rack pushes total vehicle height past standard garage and ferry clearance limits, risking sudden overhead impact during stops. Measure loaded roof height before departure and clip a visible maximum-height reminder card near the instrument cluster.
- Descending steep mountain grades in default automatic drive mode relies solely on friction pads, risking brake fade from overheating on long drops. Shift into lower gear or enable regenerative braking hold early before descent speed builds.
- When cooling system components are replaced and the system is refilled without completing a full thermal bleed cycle, trapped air pockets stay hidden during short city drives and trigger overheating on highway grades. Run the engine through a full thermostat-open cycle with cabin heat on, recheck reservoir level after cooldown, and carry spare coolant.
- When drivers add rooftop boxes, bikes, or campers and rely on default passenger-car navigation, routing guides vehicles under low bridges and parking-garage beams. Measure total loaded height after mounting cargo, post it visibly on the dashboard, and switch routing to height-aware profiles.
- Waiting until tires hit the legal minimum tread bar before long highway road trips causes hydroplaning distance to spike sharply during heavy rain. Measure tread depth across inner and outer grooves before departure and replace touring tires before wet-grip thresholds degrade.
