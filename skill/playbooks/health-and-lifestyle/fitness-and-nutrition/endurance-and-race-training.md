---
id: health-and-lifestyle/fitness-and-nutrition/endurance-and-race-training
pillar: health-and-lifestyle
subdomain: fitness-and-nutrition
tags: [endurance, marathon, pacing, taper, fueling]
file_types: ["*.fit", "*.gpx", "*.tcx", "*.csv", "*training*", "*plan*"]
risk_domain: medical
---
# Domain Playbook: Endurance & Race Training

*Covers: Running, cycling, and triathlon race builds, weekly mileage progression, intensity polarization, long-run caps, race fueling, taper math, and injury/medical safeguards.*

## Map
Audit endurance and race plans structurally for physiological load balance, fueling logistics, and execution realism—never diagnose injuries or clear medical conditions:
- **Base & Prerequisite Gate**: Verify the starting weekly volume and longest recent session match Week 1 demands without an abrupt jump.
- **Intensity Distribution**: Map easy/Zone 2 vs. threshold/VO2max work; check that hard days have easy buffers before and after.
- **Long-Session & Brick Architecture**: Evaluate long-run/ride duration, terrain specificity (elevation, surface), and pacing discipline against target race time.
- **Gut Training & Hydration**: Audit carb/hour, fluid, and sodium targets practiced on long sessions—never tested for the first time on race day.
- **Taper & Race-Day Ops**: Verify volume reduction, intensity retention, travel/sleep logistics, and weather heat/altitude pacing adjustments.
- **Safety & Medical Stop-Rules**: Ensure explicit red flags (chest pain, exertional dizziness, bone/stress-fracture pinpoint pain, dark urine/heat illness) halt training for medical clearance.

## Simulate
Run quantitative volume, ramp, and fueling checks across the full training block:
- **Week-Over-Week Ramp & Cutback Audit**: Compute weekly volume delta; flag increases >10–15% in running (or >20% in low-impact cycling/swimming) and verify a 20–30% step-back recovery week every 3–4 weeks.
- **80/20 Intensity Split Check**: Sum minutes in Zone 1–2 vs. Zone 3–5; flag plans where >25–30% of weekly time sits in moderate-hard "grey zone" or back-to-back hard days occur.
- **Long-Run Proportion & Duration Cap**: Verify the single longest run is <= 30–35% of weekly mileage (and generally <= 3 hours for marathoners to limit orthopedic breakdown without proportional aerobic gain).
- **Fueling & Sweat Math**: Verify long sessions >75–90 min plan 45–90 g carbs/hour and realistic fluid/sodium replacement, plus a documented gut-training progression starting in early build weeks.
- **Taper & Slip Simulation**: Check a 2–3 week taper dropping volume ~25% -> ~50% -> race week while keeping short race-pace strides; simulate a 10-day illness/travel interruption at Week 8 to verify catch-up rules never stack missed mileage onto the next week.

## Line-Level & Implementation Checks
- **Week-to-Week Volume Delta**: Compute `(Week[i] - Week[i-1]) / Week[i-1]` across every consecutive week row; flag any non-recovery jump `> 15%` (running) or `> 20%` (cycling) and verify a `20–30%` cutback every 3–4 weeks.
- **Daily Intensity Adjacency**: Inspect consecutive day rows for back-to-back Zone 4–5 intervals, tempo, or long-run efforts without an easy/rest day between them.
- **Long-Session Cap & Fueling Line**: Verify `Long_Session_Distance / Weekly_Total <= 0.35`, `Long_Session_Duration <= 3.25 h` (running), and every session `> 75 min` lists explicit `carbs_g_per_hr` and `fluid_ml_per_hr`.
- **GPX/TCX Elevation & Pace Realism**: When course `.gpx`/`.tcx` files exist, verify target pace adjustments account for total elevation gain (`+15–20 s/km` per 1% grade) rather than flat-road splits.

## Verification Commands
```bash
# Check CSV training logs for week-over-week mileage spikes >15% or missing pace/zone fields
rg -n "(TBD|TODO|#REF!|#VALUE!)" *training* *plan* 2>/dev/null || true
# Validate GPX/TCX XML structure if route files are present
python3 -c "import glob, xml.etree.ElementTree as ET; [ET.parse(f) and print('OK:', f) for f in glob.glob('*.gpx')+glob.glob('*.tcx')]"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Couch-to-Peak Ramp | Week 1 starts 2x current baseline volume | Shin splints, bone stress injury, or Achilles tendinopathy by Week 4 |
| Grey-Zone Chronic Grind | Every "easy" run pushed to Zone 3 tempo | Perpetual fatigue blunts threshold workouts and triggers overtraining |
| Hero Long Run | Long run equals 50%+ of total weekly mileage | Acute tendon/joint overload and 4-day post-run recovery debt |
| Unpracticed Race Fueling | Zero gel/electrolyte rehearsal before race day | GI distress, cramping, or bonk at mile 18–22 despite strong fitness |
| Missing Step-Back Weeks | 14 straight weeks of rising volume | Accumulated micro-trauma peaks right before taper; athlete arrives stale |
| Panicked Catch-Up Week | Doubling Week 9 mileage after Week 8 illness | Immediate injury spike right during peak build phase |

## Edge Cases
- **Heat, Humidity & Altitude**: Race-pace targets without temperature/dew-point pace slowdown rules (e.g., 1–3% slower above 20–25 C) cause early blowups and exertional heat risk.
- **Shoe Rotation & Surface Shock**: Transitioning straight from cushioned road flats to carbon plates or steep technical trails without gradual tissue adaptation triggers calf/plantar overload.
- **Pinpoint Bone Pain vs. Muscular Soreness**: Focal tenderness on tibia/metatarsal/hip that worsens on hopping or persists at rest requires immediate run cessation and sports-medicine evaluation.
- **Low-Energy Availability (RED-S)**: High-volume blocks paired with intentional weight loss, chronic coldness, stalled recovery, or missed cycles require immediate nutritional/medical review.

## Personas
- **First-Time Marathoner (Under-Based)**: Starts a 16-week plan with <15 km/week baseline; exposes unsafe Week 1–4 ramps.
- **Time-Crunched Age-Grouper**: Squeezes 60% of weekly volume into Saturday/Sunday; exposes extreme weekend loading skew.
- **Fast-Twitch Competitor**: Runs easy days too fast and races training partners; breaks poorly guarded heart-rate/pace zones.
- **Stomach-Sensitive Racer**: Skips fluids and gels on 24 km runs; exposes unvalidated race-day nutrition.
- **Travel/Illness Interrupted Runner**: Misses 7 days mid-block; tests whether the plan safely trims goals instead of cramming missed miles.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Consuming non-heme iron supplements simultaneously with high-calcium dairy products severely inhibits iron absorption. Fix: Schedule iron supplementation at least 2 hours apart from dairy intake and pair with Vitamin C to maximize absorption.
- **Skipping Pre-Race Taper Before Endurance Events**: Maintaining peak training mileage into race week without a structured taper leaves glycogen stores depleted and neuromuscular fatigue elevated on race day. Reduce weekly volume by 40 to 60 percent over the final 10 to 14 days while keeping brief race-pace efforts.
- Overstriding during long-distance running by forcing the heel to strike far ahead of the body's center of mass sends high braking forces up the tibia, causing tibial stress fractures. Fix: Increase running cadence by 5-10% and shorten stride length so feet land directly beneath the center of mass.
- Placing wet protein directly onto a hot pan without thorough surface drying causes surface water to steam, keeping temperatures below 100°C and preventing the Maillard browning reaction. Fix: Thoroughly pat meat dry with paper towels and salt 45 minutes in advance to draw out and dry surface moisture prior to searing.
- **Anabolic Window Myth Restriction**: Restricting total daily protein intake under the false belief that all muscle protein synthesis must occur within an arbitrary 30-minute 'anabolic window' post-workout limits daily muscle recovery. Fix: Focus on meeting total daily protein targets evenly distributed across 3-4 meals every 3-5 hours.
