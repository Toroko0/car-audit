---
id: health-and-lifestyle/sleep-and-recovery/sleep-hygiene-and-circadian-plans
pillar: health-and-lifestyle
subdomain: sleep-and-recovery
tags: [sleep, circadian, hygiene, caffeine, insomnia]
file_types: []
risk_domain: medical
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

## Line-Level & Implementation Checks
- **Sleep Opportunity vs. Latency Margin**: Verify `Lights_Out_To_Alarm >= Target_Sleep + 30–45 min` to account for normal sleep latency and brief awakenings.
- **Caffeine & Alcohol Cutoff Math**: Confirm last caffeine sits `>= 8–10 hours` before bedtime and alcohol/heavy meals finish `>= 3 hours` before lights-out.
- **Weekend Mid-Sleep Drift**: Compute `|Weekend_MidSleep - Weekday_MidSleep|`; flag drift `>60 minutes` as social jet lag.
- **Clinical Red-Flag Gate**: Verify loud snoring, witnessed apneas, or `>= 3 months` chronic insomnia trigger sleep-medicine/CBT-I referral rather than stricter hygiene rules.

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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Wake-Time Anchor First**: Fixing morning wake time (+/-30 min daily) plus outdoor daylight within 30 minutes of waking stabilizes circadian phase faster than forcing an earlier bedtime.
- **20-Minute Out-of-Bed Rule**: When awake and frustrated >20 minutes, leaving bed to read dim paper material breaks bed-arousal conditioning better than staying under covers checking the clock.
- **Circadian Blue Light Filter Melatonin Suppression Timing**: When implementing evening blue-light filtering protocols, applying screen tinting less than 60 minutes before bedtime fails to prevent suppression of natural melatonin onset; activate blue-light filters at least 2 hours prior to targeted sleep window.
- **Sleep Plan Ignoring Caffeine Quarter-Life Cutoff**: When a sleep plan permits afternoon coffee 4 to 6 hours before bed because sleep onset still occurs, residual caffeine fragments deep slow-wave sleep; enforce an 8 to 10 hour caffeine cutoff before target bedtime.
- **Sleep Plan Allowing Large Weekend Wake-Time Drift**: When a sleep schedule shifts wake times by more than two hours on weekends to catch up, circadian social jetlag resets Monday insomnia; keep wake time within a 60-minute window daily and use short early-afternoon naps instead.
- **Afternoon Caffeine Adenosine Clearance Sleep Onset Delay**: Consuming caffeinated beverages less than 10 hours before bed blocks brain adenosine receptors during sleep onset. Enforce a strict 10-hour pre-bedtime caffeine cutoff window.
- **Evening Blue Screen Light Circadian Phase Delay**: Exposing eyes to bright 460nm blue screen light within two hours of bed suppresses nocturnal melatonin secretion. Enable blue-light filter night modes or wear amber-tinted glasses two hours before sleep.
- **Weekend Wake-Time Drift Causing Social Jetlag**: Sleeping in 2 to 4 hours later on weekends shifts the circadian phase and triggers Sunday night insomnia and Monday grogginess. Keep weekend wake times within 60 minutes of the weekday schedule.
- Assuming caffeine only delays falling asleep ignores adenosine masking that reduces restorative deep sleep hours later. Enforce a fixed caffeine cutoff 8 to 10 hours before target bedtime.
- Consuming caffeinated drinks within eight to ten hours of bedtime leaves substantial circulating adenosine blockade even when falling asleep feels easy; set a strict early-afternoon caffeine cutoff and track sleep-depth effects.
- Allowing bright exterior street lamps or standby LEDs to illuminate bedrooms subtly fragments late-night sleep continuity. Add blackout window curtains or a contoured sleep mask and tape harsh device LEDs.
- Starting mornings inside dim blackout rooms postpones natural circadian alerting cues and leaves energy lagging well past midday. Open blinds or step into bright daylight promptly after waking.
- Running winter forced-air heat without checking bedroom humidity dries nasal passages and triggers scratchy mid-night awakenings. Maintain moderate bedroom humidity and clean humidifier reservoirs weekly.
- Staying under full cool-white overhead ceiling fixtures late at night suppresses melatonin even when smartphone screens are put away. Dim lamps to low warm fixtures two hours prior to bedtime.
- Tracking only obvious afternoon coffee misses residual caffeine inside dark chocolate, matcha, cola, and decaf roasts eaten near bedtime. Switch strictly to naturally caffeine-free herbal options after cutoff.
- Dim household lighting and shift to warm low-level lamps at least ninety minutes before bedtime while seeking bright outdoor sunlight shortly after waking. Overhead cool-white LEDs late at night delay natural melatonin onset.
- Taking 60-minute naps late in the afternoon lowers homeostatic sleep drive and pushes nighttime sleep onset hours later. Cap naps at 20 minutes and finish them at least seven hours before bed.
- Consuming large spicy or heavy meals right before lying down sustains digestive heat and elevates overnight heart rate. Finish main dinners two to three hours before target lights-out.
- Finishing high-intensity intervals within two hours of bedtime sustains elevated core temperature and heart rate that push sleep onset later. Move intense training earlier or swap late slots to gentle stretching.
- Shift bedtime earlier in fifteen-minute steps before advancing morning wake alarms to hit earlier schedules safely. Pulling wake time forward alone simply accumulates chronic sleep debt by midweek.
- Pair a cool bedroom ambient target around 18 to 19 degrees Celsius with breathable cotton or linen bedding rather than heavy synthetic duvets. Trapped mattress heat blocks core temperature drops needed for deep sleep onset.
- Eating large high-fat meals right before lying down elevates core temperature and digestive activity, fragmenting early deep-sleep stages; finish heavy dinners two to three hours before target bedtime.
- Sleeping in overly warm bedrooms prevents the normal core-body-temperature drop required to initiate and sustain deep sleep cycles; cool rooms toward 18-19 C using breathable bedding and quiet air circulation before bedtime.
- Consuming coffee or energy drinks within eight to ten hours of bedtime still leaves substantial circulating caffeine that delays sleep onset and suppresses slow-wave deep sleep even if you fall asleep normally. Set a firm caffeine cutoff roughly eight to ten hours before target bedtime.
- Cut off caffeine intake at least eight to ten hours before target bedtime because its long half-life keeps adenosine receptors blocked even when fatigue allows falling asleep. Residual caffeine fragments slow-wave sleep architecture silently.
- Eating large high-fat or spicy dinners immediately prior to lying down elevates core temperature, triggers acid reflux, and forces active digestion through early sleep cycles. Finish substantial meals roughly two to three hours before target bedtime while keeping late snacks light if needed.
- Sleeping ninety minutes past four in the afternoon clears accumulated adenosine sleep pressure and delays bedtime onset until well past midnight. Cap naps to twenty to thirty minutes and finish before mid-afternoon so nighttime sleep drive stays intact.
- Taking long or late-afternoon naps dissipates homeostatic sleep pressure built across the day and delays bedtime onset well past midnight. Cap naps under thirty minutes and finish them at least eight hours before intended bedtime.
- Keeping bedrooms overly warm prevents the normal core body temperature drop required to initiate and sustain deep restorative sleep cycles, triggering frequent micro-awakenings. Keep sleeping rooms cool around 16 to 19 degrees Celsius using breathable bedding and ambient ventilation.
- Keeping bedrooms warm above comfortable sleeping ranges prevents the core body-temperature drop required to initiate and maintain restorative slow-wave sleep. Cool the room intentionally and pair breathable bedding to minimize overnight awakenings.
- Sleeping several hours past normal weekday wake times on weekends delays the internal circadian anchor and triggers Monday morning sleep-onset insomnia. Keep wake-time variance within roughly one hour and use short early-afternoon naps to repay acute sleep debt instead.
- Setting cascading nine-minute snooze alarms disrupts the final restorative sleep cycle and induces heavier morning grogginess than waking straight up. Set one final alarm at actual wake time across the room.
- Leaving bedroom heaters high overnight opposes the body's normal core temperature drop and fragments deep sleep stages. Set sleeping rooms cool and breathable relative to daytime living spaces.
- Keep weekend wake times within roughly one hour of weekday wake times and recover acute sleep debt with brief early-afternoon naps instead. Sleeping three hours late on weekends shifts the circadian clock eastward and causes harsh Monday fatigue.

- Budget at least 7 hours of actual sleep opportunity every night for adults aged 18-60 and hold bedtime and wake times consistent across weekdays and weekends; large weekend shifts compound circadian misalignment and chronic sleep debt.
- When shift workers or travelers wear sunglasses during their intended morning alerting window or step into bright daylight right before a daytime sleep block, light hits the retina at the wrong circadian phase and reverses adaptation; schedule bright light exposure exclusively for the target wake start and block daylight with wraparound dark lenses during wind-down commutes.
