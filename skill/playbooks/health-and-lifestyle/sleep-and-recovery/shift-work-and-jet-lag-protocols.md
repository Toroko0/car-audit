---
id: health-and-lifestyle/sleep-and-recovery/shift-work-and-jet-lag-protocols
pillar: health-and-lifestyle
subdomain: sleep-and-recovery
tags: [shift-work, jet-lag, circadian, night-shift, travel]
---
# Domain Playbook: Shift Work & Jet Lag Protocols

*Covers: Night and rotating shift schedules, anchor-sleep strategies, transmeridian time-zone transitions, light/darkness timing, and drowsy-driving safety.*

## Map
Audit shift-work and jet-lag schedules structurally for circadian biology, transition safety, and real-world family/work constraints—never prescribe restricted sleep drugs:
- **Direction & Speed of Shift**: Map forward (clockwise: day -> swing -> night) vs. backward rotation and eastward vs. westward time-zone jumps.
- **Anchor Sleep vs. Full Inversion**: Distinguish permanent night workers (full phase shift) from rapid rotating shifts (fixed 4-hour anchor sleep + split recovery naps).
- **Light & Darkness Exposure Windows**: Audit sunglasses on morning commute home, bright light during shift start, and blackout daytime bedroom conditions.
- **Meal & Stimulant Timing**: Align largest meals with biological daytime or early shift, avoiding heavy digestion and caffeine in the final 5–6 hours before sleep.
- **Commute & Safety Gates**: Require drowsy-driving fallbacks (20-min pre-drive nap, rideshare, carpool) and medical escalation for persistent Shift Work Disorder.

## Simulate
Run quantitative phase-shift, sleep-sum, and commute-safety checks:
- **Time-Zone Shift Rate Math**: Natural circadian shifting averages ~1 hour/day eastward and ~1.5 hours/day westward. For a 9-hour jump over a 3-day trip, flag full-inversion plans as counterproductive and recommend home-time anchor sleep instead.
- **Shift Turnaround Gap Check**: Measure hours between Shift End and Next Shift Start; flag "clopening" gaps <11 hours (e.g., off at 11 PM, back at 7 AM) where commute + meals leave <6 hours total sleep opportunity.
- **Caffeine Cutoff Before Daytime Sleep**: For a 7:00 AM shift end aiming for 8:30 AM sleep, verify last caffeine occurs no later than 1:30–2:30 AM (not 5:00 AM on the final stretch).
- **Light Exposure Timing Check**: Verify bright light is NOT hit during the circadian "delay" vs. "advance" wrong window—e.g., night-shift workers exposed to bright 7:30 AM sun on the drive home without wraparound dark glasses will suppress melatonin and fragment daytime sleep.
- **Day-Off Flip Simulation**: Walk through a 3-nights-on / 2-days-off week—verify whether the worker keeps a compromise anchor sleep (e.g., 4:00 AM–11:00 AM) rather than swinging 12 hours twice a week.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Backward Rapid Rotation | Night -> Swing -> Day in same week | Fights natural >24 h human clock; severe cumulative sleep debt |
| Unshielded Morning Commute | Driving home at 7:30 AM without dark sunglasses | Morning sunlight resets clock to daytime; worker wakes after 3.5 hours |
| 5 AM Final-Stretch Coffee | Caffeine at 5:00 AM to finish 7:00 AM shift | Blocks 8:30 AM sleep onset and cuts daytime restorative sleep in half |
| Short-Trip Full Inversion | Trying to shift 8 time zones for a 48-hour trip | Triggers peak jet lag right on return flight; double circadian penalty |
| Daytime Bedroom Leak | Unmasked street noise, deliveries, and curtains | Phone rings and daylight peeks break sleep into 90-min fragments |
| Drowsy Post-Night Drive | 45-min highway commute after 12-hour night shift | Microsleep crash hazard equivalent to legal alcohol impairment |

## Edge Cases
- **On-Call / Unpredictable Callouts**: Healthcare, maritime, or incident-response workers need "banked" baseline sleep before high-risk blocks plus strategic 20-min or 90-min prophylactic naps.
- **Eastward 6+ Hour Flights**: Morning sunlight immediately on arrival at 6:00 AM after a red-eye actually lands *before* temperature minimum and delays the clock the wrong way—wear sunglasses until local late morning.
- **Household Day-Night Friction**: Daytime sleepers living with kids/roommates fail without door signage, phone DND bypass only for emergencies, and white-noise masking.
- **Melatonin Dosing Misuse**: High doses (5–10 mg) at random times cause next-day grogginess rather than phase shifting; advise verifying timing/dosing with a physician or pharmacist.

## Personas
- **Rotating ER Nurse (3x12h Nights)**: Flips back to daytime parenting on Days 4–7; needs compromise anchor sleep.
- **48-Hour Transatlantic Executive**: Flies NY -> London for 2 days; breaks rigid local-time conversion rules.
- **Long-Haul Truck / Plant Operator**: Drives home into sunrise after 12-hour night shift; tests sunglasses + pre-commute nap safety.
- **On-Call SRE / Responder**: Woken 2–3 times per week at 3:00 AM; needs post-incident recovery protocol.
- **Light-Sensitive Apartment Sleeper**: Faces east-facing window and daytime construction noise.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Pre-Trip vs. Arrival Light Timing**: On trips >= 4 days across >= 5 time zones, shifting wake time 1 hour/day for 3 days pre-departure cuts arrival adaptation time nearly in half.
- **Dark-Glasses Commute Shield**: For night-shift workers, wearing dark wraparound sunglasses from exit door to bedroom preserves daytime sleep continuity more reliably than evening supplements.
