---
id: health-and-lifestyle/personal-ops/medication-and-supplement-schedules
pillar: health-and-lifestyle
subdomain: personal-ops
tags: ["medication", "supplements", "adherence", "interactions", "refills"]
file_types: ["*.md", "*.txt", "*.csv", "*medication*", "*supplement*", "*dosage*", "*rx*"]
---
# Domain Playbook: Medication & Supplement Schedules

*Covers: Personal prescription and supplement dosing schedules, duplicate-ingredient and interaction screening, food/sleep/exercise timing separation, refill lead-time buffers, missed-dose guidance, travel and timezone shifts, cold-chain storage, and emergency wallet lists.*

## Map
- Inventory every active prescription, OTC drug, vitamin, herbal supplement, and as-needed (PRN) item with exact generic name, dose, unit (mg/mcg/IU), route, frequency, prescriber, and start date.
- Capture known drug/food allergies, prior adverse reactions, and any timing rules (with food, empty stomach, separated from minerals/dairy/coffee, morning vs. bedtime).
- Note pharmacy location, remaining refill count, supply days on hand, prior-authorization expiration dates, and storage constraints (room temp vs. refrigerated vs. light-sensitive).
- Identify travel cadence, timezone shifts, and any backup emergency contact or wallet medication card.

## Simulate
1. **72-Hour Refill Stockout Before a Holiday Weekend**:
   - Simulate hitting the last two pills on Friday evening when the pharmacy is closed, a prior authorization just expired, or the drug is on backorder. Without a 10–14 day refill trigger and transfer backup, critical therapies suffer abrupt withdrawal or missed coverage.
2. **Double-Dose Confusion on "Did I Take It?" Mornings**:
   - Trace an interrupted morning routine with loose bottles on the counter and no pill organizer or timestamped log. Guessing wrong causes either a skipped dose or a dangerous accidental double dose of blood pressure, thyroid, or blood-sugar medication.
3. **Hidden Active-Ingredient Overlap Across OTC & Supplements**:
   - Introduce a cold/flu combo product or new "energy/focus" stack alongside daily acetaminophen, NSAIDs, stimulants, or magnesium. Overlapping active ingredients silently exceed safe daily upper limits without any single bottle appearing excessive.
4. **Long-Haul Timezone Shift (>5 Hours)**:
   - Model an international flight crossing 6–8 time zones while taking time-critical medications (e.g., insulin, anticoagulants, seizure drugs, oral contraceptives, or thyroid hormone). Guessing local clock times without a pre-planned bridge schedule breaks safe dosing intervals.

## Line-Level & Implementation Checks
- **Generic Name & Exact Unit Discipline**: Verify every line lists generic active ingredient (not brand name alone) plus exact unit (`mcg` vs `mg` vs `IU`)—never bare numbers.
- **Separation & Food-Binding Rules**: Confirm chelating or absorption-sensitive pairs (e.g., thyroid hormone vs. calcium/iron/coffee, antibiotics vs. dairy) have explicit minimum separation gaps written on the schedule.
- **Written Missed-Dose Rule & Red Flags**: Check that every time-sensitive prescription records the pharmacist-verified missed-dose rule ("take when remembered unless within X hours of next dose — never double") instead of improvised guessing.
- **Refill & Expiration Buffer**: Verify reorder reminders fire at least 10–14 days before run-out (30 days for controlled or specialty prior-auth drugs) and that emergency/PRN items (e.g., inhalers, epinephrine) have visible expiration-date checks.

## Verification Commands
```bash
# Scan medication/supplement logs for vague units, missing generic names, or unverified refill/timing notes
rg -ni "(TBD|TODO|as needed|double up|whenever|no unit|expired|pending auth)" *medication* *supplement* *dosage* *rx* *.md *.csv 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Loose-bottle memory tracking** | Relying on memory instead of a compartment organizer or log | Missed doses or accidental double-dosing during busy mornings |
| **Duplicate-molecule stacking** | Adding OTC combo drugs or multi-blends without checking generics | Silent overdose of acetaminophen, zinc, vitamin A, iron, or stimulants |
| **Absorption-blocking co-dosing** | Taking thyroid/iron/antibiotics with coffee, dairy, or calcium | Treatment appears ineffective, prompting unnecessary dose increases |
| **Last-pill refill scramble** | Reordering only when the bottle is empty | Holiday closures, backorders, or lapsed prior auths force missed days |
| **Improvised missed-dose doubling** | Taking two pills after realizing yesterday's dose was skipped | Acute toxicity, hypotension, or hypoglycemia spikes |
| **Unprotected heat/checked-bag storage** | Packing daily or cold-chain meds inside checked luggage or hot cars | Lost bags or temperature excursions degrade potency mid-trip |

## Edge Cases
- **Unit-Magnitude Confusion (`mcg` vs `mg`)**: Mixing micrograms and milligrams in personal spreadsheets or supplement blends causes a 1,000x dosing error risk; always spell out full units and keep a single verified column matched to the pharmacy label.
- **Stimulant / Sedative Sleep Drift**: Taking activating supplements, B-complex, steroids, or decongestants late in the afternoon quietly fragments deep sleep, triggering fatigue that users mistakenly treat with extra caffeine the next morning.
- **Bathroom-Cabinet Humidity Degradation**: Storing moisture-sensitive capsules, test strips, or nitroglycerin in a steamy bathroom cabinet accelerates breakdown well before the printed expiration date; store in a cool, dry, dark cabinet outside bathroom humidity.
- **Checked-Luggage Loss on Travel**: Putting essential prescriptions inside checked airline bags strands travelers without critical medication during baggage delays; keep 100% of essential doses plus extra buffer days inside personal carry-on luggage in original labeled containers.

## Personas
- **Individual / Caregiver**: Wants a simple, mistake-proof daily schedule, clear separation gaps, zero double-dosing, and stress-free refills.
- **Frequent Traveler**: Needs carry-on packing rules, timezone bridge dosing, original-label customs readiness, and temperature protection.
- **Pharmacist / Clinical Reviewer**: Audits generic-name accuracy, interaction/duplication risks, unit clarity, and prior-auth renewal timing.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When a person pairs morning thyroid medication or iron with coffee, dairy, or multivitamin minerals at the same minute, binding sharply reduces absorption and masquerades as treatment failure; write explicit separation windows (30–60 min for fasting meds, 2–4 hrs for mineral chelators) directly on the schedule.
- When OTC cold, pain, or sleep combo products are added onto an existing daily list tracked only by brand name, duplicate active ingredients silently push totals past safe daily ceilings; inventory every item by generic molecule name and check cumulative daily totals with a pharmacist before adding combinations.
- When essential or temperature-sensitive medications travel in checked luggage or hot parked cars, airline delays and thermal excursions destroy access and potency before arrival; carry full-trip supply plus three buffer days in labeled original containers inside a carry-on with an insulated pouch when needed.
- When refill alerts fire only after the bottle hits empty, weekend pharmacy closures, supplier backorders, or expired prior authorizations force abrupt treatment gaps; set automated refill triggers ten to fourteen days ahead of run-out (thirty days for controlled or specialty therapies).
- When a person changes international time zones by five or more hours without a written bridge schedule for time-critical medications (e.g., anticoagulants, insulin, seizure drugs, or hormonal regimens), abruptly shifting to local wall-clock time compresses or stretches dosing intervals dangerously; obtain a pharmacist-verified step-shift plan before departure.
