---
id: health-and-lifestyle/sleep-and-recovery/sleep-hygiene-and-circadian-plans
pillar: health-and-lifestyle
subdomain: sleep-and-recovery
tags: [sleep, circadian, hygiene, caffeine, insomnia]
---
# Domain Playbook: Sleep Hygiene & Circadian Plans

*Covers: Sleep opportunity windows, light and temperature cues, caffeine/alcohol cutoffs, wind-down friction, weekend drift, and clinical sleep-disorder escalation.*

## Map
Audit sleep and circadian plans as biological-timing and environmental systems—never diagnose sleep disorders or prescribe medications:
- **Sleep Opportunity vs. Actual Sleep**: Distinguish time-in-bed from actual sleep needed, accounting for sleep latency, awakenings, and morning routine buffers.
- **Zeitgeber Alignment**: Map morning outdoor light timing, meal timing, exercise timing, and evening dim-light transition.
- **Pharmacological & Dietary Disruptors**: Audit caffeine half-life cutoff (8–10+ hours pre-bed), late alcohol fragmentation, heavy late meals, and decongestant/stimulant timing.
- **Bedroom Environment & Cueing**: Check temperature (cool ~16–19 C), blackout darkness, noise masking, and bed-stimulus control (no working/doomscrolling in bed).
- **Medical Escalation Triggers**: Flag loud snoring, witnessed apneas/gasping, restless legs, excessive daytime sleepiness while driving, or chronic insomnia >= 3 months for sleep-medicine/CBT-I evaluation.

## Simulate
Run quantitative window, half-life, and schedule-drift checks across a 7-day cycle:
- **24-Hour Time-Budget Audit**: Sum `Work + Commute + Chores + Meals + Evening Wind-Down (45m) + Sleep Opportunity (8.0–8.5h)`. If planned bedtime requires teleporting from desk/gym to asleep in <30 minutes, flag phantom sleep math.
- **Caffeine Half-Life Residue Check**: Assume ~5–6 hour half-life; e.g., 200 mg coffee at 3:00 PM leaves ~100 mg at 8:30 PM and ~50 mg at 2:00 AM. Flag any caffeine inside 8–10 hours of target lights-out.
- **Social Jet Lag Delta**: Compute `|Weekend_MidSleep - Weekday_MidSleep|`. Flag shifts >60–90 minutes (e.g., 11 PM–7 AM Mon–Fri vs. 2 AM–11 AM Sat–Sun) that induce Monday morning circadian whiplash.
- **Nap Interference Check**: Verify naps stay <= 20–30 minutes and end >= 7–8 hours before bedtime so adenosine sleep drive is not depleted.
- **Bad-Night Recovery Simulation**: Walk through a 4.5-hour sleep night—confirm the plan bans oversleeping +3 hours or 4 PM espresso rescue, keeping wake time anchored within 60 minutes.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Phantom 8-Hour Window | Bed at 11:00 PM, alarm 7:00 AM = "8h sleep" | 25 min latency + 20 min wake time yields ~7h15m actual sleep |
| Weekend Sleep-In Binge | Sleeping until noon Sat–Sun to "catch up" | Shifts circadian phase 3 hours later; Sunday night insomnia guaranteed |
| Afternoon Espresso Creep | 3:30 PM double shot to survive post-lunch slump | Residual caffeine cuts deep/slow-wave sleep even if user falls asleep |
| Clock-Watching & Effort | Lying awake 90 min trying harder to sleep | Conditioned bed arousal turns acute bad night into chronic insomnia |
| Alcohol Nightcap Myth | Wine/whiskey used to fall asleep faster | Suppresses REM and triggers rebound 3:00 AM sympathetic awakenings |
| Over-Engineered 12-Step Routine | 90-minute evening checklist of sprays/tapes/logs | Routine collapses under normal late-work stress; triggers guilt |

## Edge Cases
- **Chronic Insomnia Paradox**: Standard sleep hygiene alone fails chronic insomnia; forcing 9 hours in bed when sleeping 5.5 hours worsens conditioned wakefulness and warrants clinician-guided CBT-I.
- **Caregiving / Newborn Interruptions**: Rigid 11 PM–7 AM rules fail when night feeds occur; audit must include protected shift-splitting or planned morning/early-afternoon recovery blocks.
- **Sleep-Tracker Orthosomnia**: Obsessing over consumer ring/watch sleep-stage scores spikes bedtime anxiety; hide morning scores during stabilization weeks.
- **Hot Climates / Poor HVAC**: Bedrooms >23 C block core body temperature drop; require breathable bedding, fan airflow, or warm shower 60–90 min pre-bed to trigger peripheral heat dumping.

## Personas
- **Late-Night Screen Worker**: Finishes Slack/code at 11:45 PM and expects instant 12:00 AM sleep onset.
- **Weekend Night Owl**: Maintains 6.5 hours Mon–Fri, then sleeps 3:00 AM–12:00 PM Saturday/Sunday.
- **3 PM Caffeine Dependent**: Drinks cold brew at 3:30 PM and wonders why 11:00 PM sleep feels shallow.
- **Data-Obsessed Biohacker**: Checks sleep score at 6:00 AM and panics if REM shows 14% instead of 20%.
- **Untreated Snorer**: Sleeps 8.5 hours yet wakes with morning headaches and midday microsleeps (requires medical screen).

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Wake-Time Anchor First**: Fixing morning wake time (+/-30 min daily) plus outdoor daylight within 30 minutes of waking stabilizes circadian phase faster than forcing an earlier bedtime.
- **20-Minute Out-of-Bed Rule**: When awake and frustrated >20 minutes, leaving bed to read dim paper material breaks bed-arousal conditioning better than staying under covers checking the clock.
