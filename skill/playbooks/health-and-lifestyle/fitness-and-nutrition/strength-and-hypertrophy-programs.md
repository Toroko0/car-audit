---
id: health-and-lifestyle/fitness-and-nutrition/strength-and-hypertrophy-programs
pillar: health-and-lifestyle
subdomain: fitness-and-nutrition
tags: [strength, hypertrophy, progressive-overload, volume, deload]
file_types: ["*.csv", "*.xlsx", "*.json", "*workout*", "*program*", "*split*"]
risk_domain: medical
---
# Domain Playbook: Strength & Hypertrophy Programs

*Covers: Resistance training splits, weekly set volume, intensity/RPE targets, progressive overload rules, deload timing, and schedule/equipment feasibility.*

## Map
Audit strength and hypertrophy programs strictly as structural training systems—never diagnose injuries or prescribe medical rehabilitation:
- **Movement & Muscle Balance**: Map weekly direct and fractional sets across horizontal/vertical push, horizontal/vertical pull, knee-dominant quad, hip-hinge posterior chain, and trunk/stabilizers.
- **Load & Progression Model**: Verify explicit progression triggers (double progression rep ranges, RPE/RIR caps, linear load jumps) and stall/reset rules when reps or bar speed drop.
- **Session Time & Gym Logistics**: Check warm-up sets, rest intervals (2–3 min compounds, 60–90 s isolations), plate-loading/machine transitions, and peak-hour rack bottlenecks against the athlete's real calendar slot.
- **Recovery & Interference Coupling**: Cross-check heavy axial/eccentric sessions against sleep hours, caloric deficit size, concurrent cardio, and physical job demands.
- **Medical & Safety Escalation**: Flag any plan lacking pain stop-rules (sharp joint pain, radiating numbness, dizziness) or spotter/safety-pin setup on max lifts for immediate professional clearance.

## Simulate
Run quantitative load, duration, and progression checks before week 1:
- **Weekly Hard-Set Audit**: Sum hard sets (RPE 7–9.5 / 0–3 RIR) per muscle group; verify 10–20 sets/week for hypertrophy targets (6–10 sets for novices/maintenance) and flag >25 sets/week without proven work capacity.
- **Push-to-Pull & Quad-to-Hinge Ratio**: Compute weekly horizontal+vertical pull sets vs. push sets (target >= 1.0:1, ideally 1.1–1.3:1) and hinge vs. squat sets (target >= 0.7:1) to catch anterior overload.
- **Session Duration Budget**: Calculate `Warmup (10m) + Sum(Sets * (WorkTime + RestTime)) + Transitions (2m/exercise)`. If total exceeds the user's gym window by >10%, cut junk volume or switch to supersets/antagonist pairs.
- **Progression Horizon Check**: Project 6–8 weeks of planned weight increments (e.g., +2.5 kg/week). If projections exceed realistic strength gain rates (>5–10% on compounds in 8 weeks for intermediates), verify autoregulation or micro-loading exists.
- **Dry-Run Verification**: Walk Day 1 through Day 4 assuming 1 missed session, 1 occupied squat rack, and a 5-hour sleep night—confirm swap exercises and RPE auto-drops exist.

## Line-Level & Implementation Checks
- **Exercise Row Completeness**: Every exercise line must specify sets, rep range (or target reps), intensity (`RPE`/`RIR` or `%1RM`), rest interval, and progression rule; flag bare lines like `"Bench Press 3x10"`.
- **Weekly Set & Fractional Volume Sum**: Sum direct + fractional (`0.5` for synergists like triceps on bench, biceps on rows) sets per muscle group per week; flag `<6` (under-dosed) or `>25` (junk volume) sets.
- **Plate-Increment & Load-Jump Feasibility**: Verify prescribed weekly weight jumps match available gym plate increments (`1.25 kg`/`2.5 lb` minimum) and never exceed `5%`/week on compounds past Week 2.
- **Rest-Recovery Spacing**: Check consecutive training days for same-muscle or heavy axial overlap (e.g., heavy deadlifts the day after heavy squats) without at least `48 h` recovery.

## Verification Commands
```bash
# Validate workout CSV/JSON files for missing sets/reps/RPE fields or formula errors
rg -n "(#REF!|#VALUE!|#DIV/0!|TBD|TODO)" *workout* *program* *split* 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*workout*.csv')+glob.glob('*program*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Junk Volume Inflation | 28+ weekly sets/muscle at RPE 10 | Systemic fatigue masks stimulus; connective tissue irritation forces unplanned layoff |
| Linear Progression Forever | Fixed +5 lb/session with no reset rule | Athlete grinds ugly form at RPE 10 by week 4 and stalls or strains lower back |
| Mirror-Muscle Skew | 18 push sets vs. 6 pull sets, zero hinges | Internal shoulder rotation, elbow tendinopathy, and hamstring/glute underdevelopment |
| Phantom 45-Min Session | 8 exercises x 4 sets x 3 min rest in 45 min | Requires 85+ min in reality; user skips accessories or rushes rests and fails lifts |
| Unscheduled Deloads | 12+ weeks continuous high-intensity blocks | Cumulative CNS/joint fatigue causes sleep disruption, grip drop, and regression |
| Peak-Hour Superset Trap | Tri-sets across barbell rack, cables, and turf | Another lifter takes equipment mid-round; session collapses into waiting |

## Edge Cases
- **Aggressive Caloric Deficit**: During >500 kcal/day cuts, volume tolerance drops 20–35%; preserve intensity (load on bar) while trimming total sets rather than adding metabolic finishers.
- **Missed Week / Illness Re-Entry**: Returning after 7–14 days off at 100% prior volume induces severe DOMS; prescribe a 1-week ramp at 60–70% sets and RPE <= 7.
- **Joint Pain vs. Muscle Burn**: Plans must distinguish normal muscular fatigue from sharp, localized, or escalating joint pain, triggering immediate exercise regression or clinician/PT review.
- **Unilateral / Asymmetric Equipment**: Home or minimal gyms without small fractional plates (1.25 kg) break 2.5% progression math unless rep-range double progression is specified.

## Personas
- **Busy Parent (45-Min Hard Cap)**: Tests whether warm-ups, rest timers, and transitions actually fit before school/work drop-off.
- **Ego Lifter / Maximalist**: Pushes RPE 10 on every set and adds extra arm/chest days; breaks plans without strict RIR ceilings and deload triggers.
- **Return-After-Layoff Lifter**: Jumps straight to old PR weights after 6 weeks off; exposes missing re-entry ramps.
- **Peak-Hour Commercial Gym Member**: Cannot hold two stations simultaneously; breaks poorly sequenced supersets.
- **Concurrent Runner/Worker**: Works 10 hours on feet or runs 30 km/week; exposes unbudgeted axial and knee fatigue.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Program proactive deload weeks every four to eight training weeks by reducing volume or load temporarily before cumulative fatigue degrades form. Waiting until tendon pain or stalled lifts appear forces longer unplanned layoffs.
- Relying on memory for working weights and reps across sessions leads to stalled loading or accidental jumps that provoke tendon flare-ups; record load, reps, and perceived effort after every working set in one persistent log.
- When a small isolation lift uses fixed minimum weight increments, adding the smallest dumbbell or plate jump can spike relative load by twenty to fifty percent and break form. Require hitting the top of an expanded rep range before stepping up weight or use micro-plates.
- Schedule at least 48 hours of recovery between heavy resistance sessions targeting the same muscle group while aiming for 2 to 3 sessions per group weekly via non-consecutive full-body or alternating split days; back-to-back high-effort overlap blunts recovery and adaptation.
- Relying on subjective RPE ratings alone without a reference top-set load or rep-speed cue drifts estimates across high-fatigue blocks. Anchor RPE checks against a recurring benchmark set or video review.
- Standardize controlled tempo and repeatable full range of motion before adding load to key lifts. Half-repping heavier plates disguises actual regression and shifts stress onto joints instead of target muscles.
