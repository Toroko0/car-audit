---
id: health-and-lifestyle/fitness-and-nutrition/hydration-electrolytes-and-heat-acclimation
pillar: health-and-lifestyle
subdomain: fitness-and-nutrition
tags: ["hydration", "electrolytes", "heat-acclimation", "wbgt", "sodium"]
file_types: ["*.md", "*.txt", "*.csv", "*hydration*", "*electrolyte*", "*heat*", "*sweat*"]
---
# Domain Playbook: Hydration, Electrolytes & Heat Acclimation

*Covers: Sweat-rate and sodium replacement protocols, exercise-associated hyponatremia (EAH) prevention, WBGT/heat-index pacing and abort thresholds, progressive heat-acclimation ramps, cooling strategies, cold/altitude dehydration blind spots, and pre-event hydration staging.*

## Map
- Record baseline body mass, typical sweat rate (measured via pre/post 60-minute weigh-in corrected for fluid consumed and urine), and approximate sweat sodium clues (salty crust on skin/gear, frequent cramping vs. low salt loss).
- Capture target environment conditions: dry-bulb temperature, relative humidity, solar radiation, wind, altitude, and forecasted WBGT / heat-index band across the full event window.
- Inventory fluid sources, sodium concentration per liter (`mg Na+/L`), carbohydrate osmolality inside bottles, and cooling tools (ice socks, misting, shaded transitions).
- Note personal risk modifiers: recent illness/GI loss, NSAID use, diuretic or anticholinergic medications, unacclimated travel from a cool climate, and prior exertional heat illness.

## Simulate
1. **Unacclimated Heat-Wave Surge (+10 °C / High Humidity)**:
   - Trace an athlete trained in cool morning air racing at midday in 32 °C / 70% RH with unchanged target pace. Cardiac drift spikes early, core temperature climbs past safe thresholds, and attempting to force goal splits triggers heat exhaustion or collapse.
2. **Over-Drinking Plain Water in a 4+ Hour Event**:
   - Simulate a slower finisher drinking plain water at every aid station above sweat loss with minimal sodium. Post-session weight rises instead of dropping 1–2%, diluting serum sodium into exercise-associated hyponatremia (headache, nausea, confusion, swelling).
3. **High-Osmolality Dual-Purpose Bottle Trap**:
   - Mix concentrated carbohydrate powder and extra electrolyte tabs in the same bottle during hot weather. Excessive osmolality slows gastric emptying, causing sloshing, nausea, and simultaneous dehydration despite steady sipping.
4. **Cold-Dry or Altitude Blunted-Thirst Day**:
   - Model a 3-hour winter or high-altitude session where sweat evaporates unseen and cold suppresses thirst cues. Relying on thirst alone produces 3–4% dehydration, impaired cognition, and delayed recovery.

## Line-Level & Implementation Checks
- **Individualized Sweat-Loss Replacement Cap**: Verify fluid targets replace a realistic fraction (~60–80%) of measured hourly sweat loss and never encourage drinking to gain weight above starting mass.
- **Explicit Sodium & Osmolality Separation**: Confirm electrolyte concentration (`mg/L` or `mg/hr`) is scaled separately from high-carb fuel density so gut absorption stays reliable under heat stress.
- **WBGT / Heat-Index Pace & Abort Rules**: Check that plans specify concrete pace/intensity downgrades, extra cooling stops, and hard stop/medical-eval triggers when WBGT rises into high/extreme bands.
- **Progressive 7–14 Day Acclimation Ramp**: Verify heat exposure builds gradually (duration/intensity first, total load reduced initially) with cooling/recovery nights before full-intensity competition.

## Verification Commands
```bash
# Scan hydration/heat plans for missing sodium units, plain-water-only advice, or missing abort rules
rg -ni "(TBD|TODO|drink as much as possible|water only|push through heat|ignore thirst|no sodium|no wbgt)" *hydration* *electrolyte* *heat* *sweat* *.md *.csv 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Plain-water over-drinking** | High fluid intake at every stop without sodium over 3+ hours | Exercise-associated hyponatremia (confusion, vomiting, cerebral edema) |
| **Fixed cool-weather pace in heat** | Holding target splits despite elevated WBGT or humidity | Rapid core-temperature climb, cardiac drift, and exertional heat stroke |
| **Zero heat-acclimation ramp** | Flying from cool weather straight into hot race or camp | Unexpanded plasma volume drives early exhaustion and HR spikes |
| **NSAID + dehydration stacking** | Taking ibuprofen/naproxen during prolonged hot exertion | Compounded renal perfusion drop and acute kidney injury risk |
| **Concentrated hypertonic bottles** | Combining heavy carbs + high salt in minimal water volume | Delayed gastric emptying, GI sloshing, and net fluid deficit |
| **Unmeasured sweat-rate guessing** | Copying generic liter/hour advice across different body sizes | Either chronic under-hydration or unsafe fluid overload |

## Edge Cases
- **Post-NSAID Renal Stress in Heat**: Taking NSAIDs before or during prolonged hot endurance sessions blunts prostaglandin-mediated kidney blood flow when dehydration is already straining filtration; prohibit routine preventive NSAIDs during endurance events and flag dark/absent urine immediately.
- **Weight-Gain Check for Hyponatremia**: Treating dizziness, bloating, and nausea mid-race automatically as "dehydration" leads responders to push even more plain water onto a hyponatremic athlete; check ring/watch tightness and pre-vs-post body mass before forcing fluids.
- **Humid-Night Recovery Failure**: Training hard in daytime heat while sleeping in a warm, humid room prevents core-temperature drop and plasma-volume recovery; prioritize cool sleep environments and aggressive evening electrolyte/fluid restoration.
- **High-Viscosity Salt-Tab Chasing**: Swallowing dry salt capsules with only a sip of water draws fluid into the stomach transiently and irritates the mucosa; dilute sodium evenly across scheduled fluid intake rather than bolusing capsules dry.

## Personas
- **Endurance Athlete / Outdoor Worker**: Needs simple, measured hourly fluid and sodium bands plus unambiguous slow-down/stop thresholds when heat spikes.
- **Coach / Event Medical Lead**: Needs WBGT-linked pacing modifications, acclimation progress tracking, and rapid differentiation between dehydration and hyponatremia.
- **Sports Dietitian**: Audits bottle osmolality, sodium concentration vs. sweat rate, GI tolerance, and post-session rehydration completeness.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When prolonged hot-weather plans encourage drinking plain water "ahead of thirst" at fixed high volumes with little or no sodium, slower participants finish heavier than they started and risk exercise-associated hyponatremia; pair measured sweat-rate targets with explicit sodium concentration and prohibit drinking to gain body weight.
- When athletes carry cool-weather goal paces straight into elevated humidity or WBGT bands without heat acclimation, sweat evaporation stalls and core temperature spikes rapidly; build a 7–14 day progressive heat-acclimation ramp and define pre-committed pace reductions and abort thresholds by WBGT band.
- When endurance participants stack preventive NSAIDs (ibuprofen or naproxen) on top of prolonged heat and fluid deficits, renal blood flow drops sharply and elevates acute kidney injury risk; forbid routine preventive NSAID dosing during hot endurance efforts and escalate dark or absent urination for medical evaluation.
- When athletes combine heavy carbohydrate mixes and extra electrolyte tablets inside one low-volume bottle during hot sessions, hypertonic osmolality stalls gastric emptying and triggers nausea while dehydration worsens; separate high-carb fuel density from plain/light-electrolyte fluid bottles tested in training heat.
