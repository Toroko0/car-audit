---
id: health-and-lifestyle/sleep-and-recovery/chronic-energy-and-pacing-plans
pillar: health-and-lifestyle
subdomain: sleep-and-recovery
tags: [pacing, energy-envelope, chronic-fatigue, recovery, accommodations]
file_types: ["*.csv", "*pacing*", "*energy*"]
risk_domain: medical
---
# Domain Playbook: Chronic Energy & Pacing Plans

*Covers: Energy-envelope budgeting, boom-and-bust crash prevention, cognitive/physical task chunking, symptom-lag tracking, and medical/specialist care boundaries.*

## Map
Audit chronic-energy and pacing plans strictly as daily energy-allocation and crash-prevention workflows—never diagnose illnesses or prescribe clinical treatments:
- **True Multi-Domain Load**: Map physical, cognitive (screen/admin/decisions), sensory (noise/light), and emotional exertion together—desk focus drains the same pool as walking.
- **Baseline Envelope vs. Peak-Day Capacity**: Set daily activity ceilings around sustainable non-crashing baselines (often 60–75% of what feels possible on a "good" day).
- **24–72 Hour Crash Lag**: Check whether plans track delayed symptom crashes / post-exertional malaise (PEM) rather than relying solely on real-time fatigue.
- **Micro-Pacing & Posture Accommodations**: Audit task chunking (work/rest ratios), seated vs. standing chores, mobility aids, and meal/hydration automation.
- **Medical Oversight Gate**: Ensure new progressive-exercise programs are NOT forced onto PEM-prone users without specialist medical guidance, and flag worsening neurological, cardiac, or orthostatic red flags immediately.

## Simulate
Run quantitative energy-budget, crash-lag, and bad-day fallback checks:
- **70% Good-Day Ceiling Rule**: Test the plan on a rare high-energy day—verify an explicit cap stops the user at ~70% of perceived capacity so they do not spend tomorrow's and Friday's energy in one burst.
- **Total Daily Point / Minute Budget**: Assign weighted cost across physical + cognitive + social tasks (e.g., 10-point daily budget: shower = 2, grocery run = 4, 60-min video call = 3). Flag schedules summing >100% of baseline budget.
- **48–72 Hour Lag Audit**: Verify symptom logs link today's crash back 1–3 days (e.g., Wednesday crash caused by Monday's 90-min errand chain) so causes are not misattributed.
- **Pre-Emptive Rest Ratio**: Check whether short horizontal/sensory-off rest breaks (10–15 min) are scheduled *before* fatigue hits (e.g., every 45–60 min), not only after collapse.
- **Red-Day Minimum Survival Mode**: Simulate a severe flare day—confirm pre-stocked zero-prep meals, auto-drafted cancellation templates, and bedside meds/water exist with zero cognitive friction.

## Line-Level & Implementation Checks
- **Daily Energy-Point Cap Check**: Sum physical + cognitive + sensory + social point weights per day row; flag any day exceeding `100%` of baseline envelope or `70%` on "good" days.
- **48–72 Hour Lag Attribution**: Verify symptom-log rows include `T-1`, `T-2`, and `T-3` exertion totals alongside today's score so delayed PEM crashes are caught.
- **Pre-Emptive Rest Spacing**: Confirm `10–15 min` horizontal/low-stimulus breaks appear every `45–60 min` of active load—not only after symptom onset.
- **High-Cost Event Pre/Post Buffers**: Check medical visits, travel, or family event rows for mandatory low-load buffer days `24 h` before and `24–48 h` after.

## Verification Commands
```bash
# Check pacing/energy CSVs for missing exertion scores, lag columns, or placeholders
rg -n "(TBD|TODO|#REF!|#VALUE!)" *pacing* *energy* 2>/dev/null || true
python3 -c "
import csv, glob
for f in glob.glob('*pacing*.csv')+glob.glob('*energy*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() for c in r):
                print(f, i, r)
"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Boom-and-Bust Trap | Catching up on 5 chores on one "good" day | Triggers a 3–5 day bedbound crash; net weekly output drops sharply |
| Graded Push Without Screening | Forcing +10%/week cardio ramps onto PEM user | Provokes severe post-exertional crashes and functional decline |
| Cognitive Load Blindness | Counting only steps/workouts, ignoring 6h Zoom | Mental/sensory overload causes identical crashes to physical overwork |
| Reactive-Only Resting | Resting only when dizzy, aching, or brain-fogged | Warning signs arrive after energy debt is already incurred |
| Guilt-Driven Overriding | Pushing through wedding/deadline without recovery buffer | Turns a single event into a multi-week setback |
| Unassisted Daily Friction | Standing 40 min to cook/shower on low-energy days | High-cost baseline chores consume entire day's budget by 10 AM |

## Edge Cases
- **Post-Exertional Malaise (PEM) vs. Deconditioning**: Standard "push past fatigue" fitness advice harms PEM-spectrum conditions; plans must prioritize stabilization within the energy envelope under clinician supervision.
- **Orthostatic Intolerance / Heat Sensitivity**: Hot showers, standing queues, and warm kitchens spike heart rate; audit should verify shower stools, cool water, seated prep, and clinician-approved electrolyte/compression strategies.
- **Employer / Caregiver Expectations**: Variable day-to-day capacity breaks rigid 9-to-5 synchronous schedules; verify async buffers, written accommodation requests, and delegated household tasks.
- **Medication / Sleep Timing Coupling**: Morning grogginess or afternoon medication wear-off windows must dictate when high-priority cognitive tasks are placed.

## Personas
- **Boom-and-Bust Overachiever**: Cleans the whole house on Tuesday because energy felt decent, then crashes Wed–Sat.
- **Desk-Bound Cognitive Crasher**: Works 5 intense laptop hours thinking "I didn't even move" and wonders why flu-like fatigue hits Thursday.
- **Unaccommodated Household Cook**: Exhausts daily energy standing at stove and sink, leaving zero capacity for work or socializing.
- **Event-Week Planner**: Attends a family gathering with zero pre-rest day beforehand or recovery buffer afterward.
- **Well-Meaning Athlete Friend Victim**: Follows a healthy friend's "just push through and build stamina" plan straight into relapse.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Leaving default hourly push reminders enabled in pacing trackers interrupts restorative rest and drains scarce cognitive energy through alert fatigue. Disable repeating notifications by default and consolidate symptom logging into two calm scheduled check-in windows.
- **Pre-Event Banking & Post-Event Buffer**: Mandatory low-load rest days *both* 24 hours before and 24–48 hours after unavoidable high-cost events (medical visits, travel, family gatherings) prevent multi-week crash spirals.
- Resting strictly after symptoms flare turns short pauses into prolonged recovery setbacks. Schedule preemptive timed rest intervals before reaching perceived exhaustion thresholds.
- When daytime rest stretches past 30 minutes late in the day, reduced homeostatic sleep pressure pushes nighttime sleep back hours; cap naps at 20 minutes and finish them before mid-afternoon.
- Performing prolonged chopping, folding, or grooming standing up burns limited stamina faster than seated variations on low-energy days. Stage a sturdy stool in kitchens and laundry areas for energy conservation.
- Cramming backlogged errands into the first high-energy day triggers a boom-and-bust crash cycle that sets recovery back for days. Cap daily exertion to a steady baseline even when feeling temporarily strong.
- Fixed resting heart-rate ceilings drift upward during hot weather or mild dehydration, making the same low exertion trigger sudden threshold alerts and premature shutdowns or masked strain. Pair heart-rate caps with perceived exertion logs and adjust daily activity limits during thermal or fluid stress.
