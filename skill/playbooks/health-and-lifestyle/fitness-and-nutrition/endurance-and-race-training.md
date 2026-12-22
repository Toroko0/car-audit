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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Time-Based vs. Distance-Based Long Runs**: For slower runners (>6:30/km), prescribing a fixed 35 km long run yields a 3.8–4.5 hour bout; cap long runs by time (<= 3.0–3.25 hours) and build total weekly frequency instead.
- **Marathon Goal Realism Check**: Audit target race pace against a recent 10K/half-marathon time trial at least 8–10 weeks out; an unverified aspirational pace invalidates all threshold and marathon-pace workouts.
- **Anabolic Window Myth Restriction**: Restricting total daily protein intake under the false belief that all muscle protein synthesis must occur within an arbitrary 30-minute 'anabolic window' post-workout limits daily muscle recovery. Fix: Focus on meeting total daily protein targets evenly distributed across 3-4 meals every 3-5 hours.
- **Endurance Training Plans Omitting Taper Before Race Day**: Keeping peak weekly mileage and high-intensity workouts right up to race week leaves glycogen depleted and neuromuscular fatigue elevated on the start line. Reduce volume progressively over the final one to three weeks while keeping brief race-pace strides to preserve sharpness.
- **Fasted Cardio Muscle Catabolism**: Executing prolonged, high-intensity fasted cardio (>60 mins) depletes liver glycogen and triggers the breakdown of lean muscle tissue for gluconeogenesis. Fix: Limit fasted cardio to low-intensity steady-state (LISS) under 45 minutes, or ingest 10g of BCAAs/EAAs prior to the session.
- **Fermentation Thermal Fusel Alcohol Spike**: Allowing exothermic yeast fermentation temperatures to spike un-controlled above 24°C (75°F) causes yeast to produce harsh fusel alcohols and solvent off-flavors. Fix: Install active cooling jackets on fermentation tanks connected to a glycol chiller loop to maintain temperature between 18°C and 20°C.
- **Long Distance Race Plain Water Over-Hydration Hyponatremia**: Drinking excessive plain water during long-distance marathons without sodium electrolyte replacement dilutes blood sodium levels. Consume electrolyte replacement fluids containing sodium during endurance efforts exceeding 90 minutes.
- **Skipping Pre-Race Taper Before Endurance Events**: Maintaining peak training mileage into race week without a structured taper leaves glycogen stores depleted and neuromuscular fatigue elevated on race day. Reduce weekly volume by 40 to 60 percent over the final 10 to 14 days while keeping brief race-pace efforts.
- **Peak Race Taper Intensity Reduction Deconditioning**: Reducing workout intensity alongside volume during pre-race marathon tapers leads to muscle power loss and deconditioning. Maintain high workout intensity while dropping total training volume by 40-60 percent.
- **Endurance Plan Spiking Weekly Mileage Too Rapidly**: When a running or cycling ramp plan jumps total weekly volume by 25 to 40 percent after a missed week, tendons and bones overload faster than aerobic fitness; cap week-over-week volume growth around 10 percent.
- **Endurance Plan Testing Race Fuel Only on Race Day**: When an endurance runner uses untested carbohydrate gels or hydration mixes for the first time during a race, gastrointestinal distress ruins pacing; practice race-day fueling rates during long training runs.
- **Intra Workout Glycogen Depletion Wall**: Relying solely on pre-workout meals for endurance events exceeding 90 minutes exhausts liver and muscle glycogen stores, causing athletes to 'hit the wall' (severe central fatigue). Fix: Consume 30-90g of fast-absorbing carbohydrates per hour during endurance efforts lasting longer than 90 minutes.
- Consuming non-heme iron supplements simultaneously with high-calcium dairy products severely inhibits iron absorption. Fix: Schedule iron supplementation at least 2 hours apart from dairy intake and pair with Vitamin C to maximize absorption.
- Transitioning rapidly into nutritional ketosis without aggressively supplementing sodium, potassium, and magnesium leads to the 'Keto Flu' and severe dehydration. Fix: Mandate a daily electrolyte supplementation protocol (e.g., 5000mg Na, 1000mg K, 300mg Mg) during the first two weeks of keto adaptation.
- Placing wet protein directly onto a hot pan without thorough surface drying causes surface water to steam, keeping temperatures below 100°C and preventing the Maillard browning reaction. Fix: Thoroughly pat meat dry with paper towels and salt 45 minutes in advance to draw out and dry surface moisture prior to searing.
- Fermenting beverages in plastic vessels with microscopic interior surface scratches creates harborage points for wild bacteria (like Pediococcus) that resist chemical sanitizers. Fix: Use polished stainless steel or smooth glass fermentation vessels, replacing scratched plastic equipment.
- Sustaining peak training volume without upwardly adjusting baseline caloric and carbohydrate intake leads to rapid fat loss and muscle catabolism. Fix: Recalculate macro requirements bi-weekly based on actual energy expenditure during peak micro-cycles.
- Feeding sugar syrup to weak honeybee hives using open-air outdoor feeders triggers aggressive robbing behavior from stronger neighboring hives, destroying weak colonies. Fix: Feed sugar syrup exclusively using internal hive entrance feeders or top board feeders equipped with entrance reducers.
- Overstriding during long-distance running by forcing the heel to strike far ahead of the body's center of mass sends high braking forces up the tibia, causing tibial stress fractures. Fix: Increase running cadence by 5-10% and shorten stride length so feet land directly beneath the center of mass.
- Adding cold butter all at once to a boiling reduction sauce breaks the delicate fat-in-water emulsion, causing the butter fat to separate into a greasy layer. Fix: Remove the pan from direct heat and whisk chilled butter into the liquid gradually piece-by-piece (monter au beurre).
- Accepting unfamiliar carbohydrate gels, sports drinks, or caffeine doses provided at race aid stations without prior gut training risks acute gastrointestinal distress mid-event. Rehearse exact race-day fueling products, volumes, and sodium timing during peak long training sessions.
- Ignoring delayed onset muscle soreness (DOMS) or low HRV metrics when scheduling speedwork increases acute injury risk. Fix: Require a 24-hour green recovery threshold or a subjective readiness score above 7/10 before executing high-impact interval sessions.
- Holding vacuum-sealed anaerobic protein in a sous vide water bath between 4°C and 52°C for longer than 4 hours fosters the growth of lethal Clostridium botulinum spores. Fix: Ensure sous vide water bath temperatures remain strictly above 54°C (130°F) for any cooking sessions lasting longer than 4 hours.
- Failing to provide additional super frames or split brood boxes during peak spring nectar flows causes brood box congestion that triggers unexpected colony swarming. Fix: Execute weekly hive inspections during spring and add honey supers or perform hive splits upon observing queen cell construction.
- Maintaining peak workout intensity without reducing volume by at least 40% during a pre-race taper phase prevents full muscle glycogen replenishment. Fix: Reduce overall training volume by 40-60% in the final two weeks while maintaining frequency and selectively dropping intensity.
- Failing to monitor and treat Varroa destructor mite infestation counts in honeybee colonies in late summer leads to viral transmission and winter colony collapse. Fix: Conduct monthly alcohol wash mite counts and apply organic oxalic acid or thymol treatments when infestation exceeds 2%.
- Leaving fermented beverages on dead yeast sediment (lees) at warm temperatures for extended periods triggers yeast autolysis, releasing rubbery off-flavors and fatty acids. Fix: Rack fermented liquids off primary yeast sediment into secondary aging tanks immediately following active attenuation completion.
- Jumping weekly running or cycling mileage aggressively after a missed week or early motivation spike overloads tendons and connective tissue faster than aerobic fitness adapts. Cap progressive weekly volume increases near ten percent and insert recurring recovery deload weeks every three to four weeks.
- Escalating total weekly distance and high-intensity threshold pace during the same microcycle compounds mechanical tendon stress. Adjust either volume or intensity independently with built-in down weeks.
- Turning every scheduled recovery run into a moderate tempo effort accumulates chronic fatigue that blunts peak speed on designated hard interval days. Keep easy runs genuinely conversational so hard sessions stay sharp.
- When race-morning crowds pull opening pace far ahead of goal effort, early energy depletion causes painful late-mile slowdowns; intentionally hold the first tenth of the event slightly slower than target pace.
- Executing every weekly run inside the hard middle gray zone accumulates chronic fatigue without maximizing either low-intensity capillary adaptation or true interval peak output. Keep roughly eighty percent of weekly volume genuinely easy conversational pace and reserve hard efforts for one or two structured sessions.
- Replace both fluid volume and sodium lost during long warm-weather endurance sessions rather than drinking plain water exclusively. Heavy sweaters replacing electrolytes with plain water alone risk cramping and diluted blood sodium.
- Relying on a single good night right before race morning fails when pre-race adrenaline and 4 AM alarms cut rest short. Prioritize extra sleep two nights before event day during taper week.
- Skipping lubricant on strap, collar, and seam contact zones turns prolonged sweat friction into distracting raw chafing late in marathons or long rides. Apply tested anti-chafe balm during pre-race prep.
- Increasing weekly running distance or intensity abruptly after a layoff overloads tendons and bone adaptation timelines, causing shin splints or stress fractures. Cap weekly volume increases around ten percent and schedule cutback recovery weeks every third or fourth cycle.
- Running past 500 to 650 km in the same pair of shoes degrades shock-absorbing midsole foam even when outer uppers still look clean, raising shin and knee irritation; log shoe mileage and rotate a fresh pair in gradually.
- When running shoes log hundreds of miles past foam lifespan while uppers still look clean, diminished shock absorption invites joint aches; track approximate mileage and rotate fresh pairs before deep wear hits.
- When starting speed workouts cold right after prolonged sitting, early reps feel sluggish and raise soft-tissue strain risk; spend ten minutes on easy aerobic buildup plus light dynamic mobility first.
- When athletes keep heavy training volume into the final week before an event, residual fatigue masks fitness gains on race day; reduce total volume gradually over 7 to 14 days while keeping brief crisp efforts.
- Limit week-over-week endurance volume increases conservatively around ten percent and keep most weekly sessions at conversational easy effort. Spiking mileage or intensity simultaneously outpaces tendon adaptation and triggers overuse injuries.
- Raising plain water and carbohydrate intake during race week without adjusting sodium drops electrolyte balance and triggers early cramping. Pair taper hydration targets with measured sodium intake.
- During the final race taper window, reduce training volume progressively while maintaining carbohydrate intake and consistent sleep rather than aggressively cutting calories. Undereating during taper leaves muscle glycogen depleted on race morning.
- Cramming extra long runs into the final week before a race leaves glycogen depleted and legs heavy on the starting line; cut training volume gradually over the last ten to fourteen days while keeping brief crisp strides.
- Consuming unfamiliar energy gels, electrolyte mixes, or caffeine doses for the first time during an endurance race increases the risk of cramping and gastrointestinal failure under high effort. Practice the exact race-day fueling brand and timing during peak long-run rehearsals.
- Rehearse exact race-day shoes, socks, breakfast, and fueling gels on multiple long training runs and try nothing new on event morning. Unfamiliar gear or carbs trigger blisters and digestive distress mid-race.
- Rehydrating solely with plain water during multi-hour hot runs dilutes blood sodium levels, impairing neuromuscular signaling and raising cramping or hyponatremia risk. Pair fluids with balanced sodium-containing electrolytes scaled to sweat rate on workouts exceeding sixty to ninety minutes.
- Chugging large volumes of plain water during prolonged sweaty workouts dilutes blood sodium without replacing electrolyte loss. Pair hot-weather fluid intake with measured sodium targets.
- Tackling high-intensity or extended endurance workouts completely fasted lowers top-end output and increases lingering afternoon fatigue. Take light digestible carbs prior to hard or prolonged sessions.
- Debuting untested footwear, socks, or fueling gels on race morning risks painful chafing, blisters, and stomach upset with no time to adapt. Rehearse full race kit during long taper tune-up sessions.

