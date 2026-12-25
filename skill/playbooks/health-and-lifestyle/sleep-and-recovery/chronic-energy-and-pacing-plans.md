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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Pre-Event Banking & Post-Event Buffer**: Mandatory low-load rest days *both* 24 hours before and 24–48 hours after unavoidable high-cost events (medical visits, travel, family gatherings) prevent multi-week crash spirals.
- **Seated + Batch-Zero Chores**: Converting standing chores (stool at kitchen counter/shower, delivery groceries, paper/dishwasher shortcuts) saves 20–40% of daily energy budget with zero health downside.
- **Chronic Energy Pacing Exceeded on Good-Day Rebound**: Cramming overdue chores and intense workouts into the first high-energy day after fatigue triggers a multi-day symptom crash known as the boom-bust cycle. Cap daily exertion to a steady sustainable baseline even on good days and increase load gradually only after consistent stability.
- **Energy Pacing Plan Allowing Boom-and-Bust Overexertion**: When an energy-pacing plan lets high-energy days trigger full-capacity catch-up sprints, post-exertional crashes erase two days of recovery; cap exertion below the daily energy envelope even on good days.
- **Chronic Energy Pacing Threshold Post-Exertional Relapse**: Exceeding daily physical or cognitive energy envelopes during chronic energy recovery causes severe post-exertional malaise. Implement strict energy pacing limits to keep activity below anaerobic thresholds.
- **Boom-and-Bust Overexertion During Fatigue Recovery**: Expending 100 percent of available energy on good days during chronic fatigue recovery triggers multi-day post-exertional crashes. Cap daily exertion at 70 percent of perceived capacity to steadily raise baseline stamina.
- Evaluating fatigue causes solely against same-day activities overlooks post-exertional crashes that frequently peak twenty-four to seventy-two hours after an intense trigger. Log exertion levels alongside delayed symptom scores across a rolling three-day window to spot true triggers accurately.
- Working straight through four-hour stretches without short posture and eye resets accelerates cognitive exhaustion even on light desk days; take five-minute screen-free breaks every fifty minutes before fatigue peaks.
- Pushing through the natural early-afternoon alertness dip with extra coffee trades crisp evening recovery for sluggish low-quality late hours. Take a brief fifteen-to-twenty-minute quiet non-sleep deep rest or short walk outdoors instead of compounding late caffeine debt.
- Pushing through tasks until exhaustion on good days triggers multi-day energy crashes that erase weekly progress; cap daily activity to a sustainable baseline even when energy feels temporarily high.
- Cramming backlogged errands into the first high-energy day triggers a boom-and-bust crash cycle that sets recovery back for days. Cap daily exertion to a steady baseline even when feeling temporarily strong.
- Resting strictly after symptoms flare turns short pauses into prolonged recovery setbacks. Schedule preemptive timed rest intervals before reaching perceived exhaustion thresholds.
- Performing prolonged chopping, folding, or grooming standing up burns limited stamina faster than seated variations on low-energy days. Stage a sturdy stool in kitchens and laundry areas for energy conservation.
- When people with limited energy over-spend on a rare good day, post-exertion crashes erase days of progress; hold daily activity below a sustainable energy envelope even when feeling unusually strong.
- Cap daily exertion at a sustainable baseline envelope even on unusually high-energy days rather than spending the full surge immediately. Boom-and-bust overexertion triggers delayed post-exertional crashes that shrink total weekly capacity.
- Record both same-day activity load and next-48-hour symptom flare scores inside pacing journals rather than judging tolerance strictly on how an activity feels in the moment. Delayed crashes hide true culprits without a two-day lookback.
- When daytime rest stretches past 30 minutes late in the day, reduced homeostatic sleep pressure pushes nighttime sleep back hours; cap naps at 20 minutes and finish them before mid-afternoon.
- Tracking only physical steps and chores inside daily pacing logs ignores how intense reading, meetings, or screen multitasking deplete identical energy envelopes and trigger delayed payback crashes. Log both physical and cognitive exertion together.
- Ignoring early fatigue signals on high-output days in order to finish ambitious checklists provokes multi-day energy crashes that erase far more progress than stopping early. Budget daily activity below an energy envelope ceiling with scheduled horizontal rest breaks before depletion hits.
- Reserve scheduled rest windows for genuinely low-stimulation downtime rather than cramming deferred taxes, admin chores, or social hosting into recovery days. Replacing physical strain with cognitive overload leaves nervous-system fatigue unresolved.
- When spending the first hours awake inside dim curtains, circadian rhythms drift later and evening alertness stays elevated; step into natural daylight for ten minutes shortly after waking.
- When blinding overhead LEDs flip on during late-night routines, intense light signals daytime alertness and delays sleep; place warm low-level nightlights along bedroom and bathroom paths instead.
- When sleeping near busy intersections or loud hallways, abrupt noise spikes fragment deep sleep repeatedly; use gentle continuous white or pink noise to mask sharp volume jumps smoothly.
- Fixed resting heart-rate ceilings drift upward during hot weather or mild dehydration, making the same low exertion trigger sudden threshold alerts and premature shutdowns or masked strain. Pair heart-rate caps with perceived exertion logs and adjust daily activity limits during thermal or fluid stress.
- Leaving default hourly push reminders enabled in pacing trackers interrupts restorative rest and drains scarce cognitive energy through alert fatigue. Disable repeating notifications by default and consolidate symptom logging into two calm scheduled check-in windows.
- Comparing symptom flares across days after shifting wake times or routine demands hides whether fatigue stems from exertion or timing drift. Tag every routine-change day separately and hold baseline activity caps steady until a full stable cycle passes.
- An energy-envelope budget calibrated in mild spring weather triggers unexpected crashes during summer heatwaves because thermoregulation quietly consumes baseline capacity. Reduce planned physical exertion bands automatically whenever indoor or outdoor heat indexes spike.
- When ambient heat or humidity rises above seasonal baseline, keeping the same fixed exertion budget causes faster cardiovascular drift and delayed recovery crashes; lower the daily energy envelope and add cooling breaks whenever indoor or outdoor heat index crosses your personal tolerance threshold.
- When a personal pacing plan assumes uninterrupted desk shifts without aligning recovery breaks to workplace accommodation policies, flare days push individuals past safe exertion limits. Document practical micro-break intervals with light movement or quiet rest and confirm flexibility early rather than waiting for a crash.
- Ignoring short standing tasks, calls, and errands makes daily pacing logs look lighter than actual load. Track every exertion block over five minutes so recovery budgets reflect true cumulative demand.
- Planning weekly chores and work blocks around best-day energy capacity causes repeated overexertion crashes on average or low-energy days. Set daily activity budgets at seventy percent of sustainable baseline and schedule mandatory low-stimulation recovery windows after demanding tasks.
- Relying purely on subjective effort misses silent autonomic spikes during brief standing chores, pushing total exertion past safe daily pacing limits. Track objective resting and standing cues and switch high-spike tasks to seated intervals.
