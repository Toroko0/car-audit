---
id: operations-and-logistics/events-and-travel/complex-travel-itineraries
pillar: operations-and-logistics
subdomain: events-and-travel
tags: [travel, itineraries, layovers, flights, disruptions]
---
# Domain Playbook: Complex Travel Itineraries

*Covers: Multi-leg international flights, tight connections, multi-city business/event travel, time-zone shifts, and disruption recovery.*

## Map
- **Ticket Protection & Booking Structure:** Verify whether connecting flights sit on a single protected PNR/alliance ticket or risky self-transfer separate tickets (where a delayed leg voids onward legs).
- **Minimum Connection Time (MCT) + Real Margin:** Check airport terminal changes, immigration/customs clearing, baggage re-check, and security re-screening—not just airline legal MCT.
- **Time-Zone & Date-Line Alignment:** Audit every departure, arrival, hotel check-in, and meeting slot in local time with `+1 day` / `-1 day` crossings explicitly flagged.
- **Last-Mile Ground & After-Hours Check-In:** Confirm airport-to-hotel transit availability after 23:00 and notify hotels of late arrivals to prevent no-show room cancellation.
- **Disruption & Backup Matrix:** Identify next-flight frequency on critical routes (hourly shuttle vs. 2x/week regional) and offline access to PNRs, insurance, and embassy/assistance lines.

## Simulate
- **Real Layover Buffer Math:** Compute `Available Transfer = Scheduled Layover - Deplane (20m) - Immigration/Baggage (45m if intl->domestic) - Terminal Transit (20m) - Gate Close Before Departure (20m)`. Flag any international-to-domestic or separate-ticket connection under `150–180 minutes`, or any single-PNR domestic connection under `60 minutes`.
- **30% Delay Cascade Test:** Delay Leg 1 by `90 minutes`: trace which connecting flight, hotel night, train, or Day-1 client meeting breaks, and verify whether missing Leg 2 automatically cancels Leg 3–4 return segments on the same PNR!
- **Red-Eye & Arrival-Day Load Check:** Trace sleep window across overnight flights: if arrival is 06:30 local and hotel check-in is 15:00, verify early check-in/day-room or shower lounge before any high-stakes meeting.
- **Midnight / Date-Line Trap Check:** Verify hotel booking dates for 01:15 AM arrivals (must book the *prior* calendar night to have a room on arrival!) and Pacific date-line crossings where Tuesday departure lands Thursday morning.
- **Offline Phone-Dead Recovery:** Simulate arriving in a new country with dead battery and no local eSIM yet: verify printed/offline PDF of hotel address in local script, PNR codes, and transit instructions.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Self-transfer separate tickets | Booked two cheap airlines on separate PNRs | Leg 1 delays 40 min; Leg 2 treated as no-show; full new walk-up fare required |
| Legal MCT vs. real transfer | 50-min intl->domestic layover at hub (e.g., ORD/LHR) | Legal minimum fails once customs + terminal train + bag drop take 75 minutes |
| Return-leg no-show wipeout | Traveler skips outbound Leg 2 for a train | Airline automatically cancels entire rest of itinerary including return home |
| 01:00 AM hotel date off-by-one | Arrival at 01:30 on May 12 booked for May 12–15 | Traveler stranded in lobby for 13 hours until 15:00 check-in |
| Last-flight-of-day dependency | Only one flight/day before next morning's keynote | Mechanical delay forces overnight airport stay and missed morning event |
| Baggage check on tight hop | Checked bag on 55-min hub connection | Traveler arrives for 3-day conference with zero business clothes/gear |
| Cloud-only ticket & address access | Confirmation emails require 2FA SMS on foreign SIM | Traveler cannot pull hotel address or booking reference at immigration |

## Edge Cases
- **Airport code / city trap:** Booking into secondary distant airports (e.g., Stansted/Beauvais/Narita vs. Haneda/Oakland) creates an unexpected 90-minute cross-city transfer during rush hour.
- **Name mismatch with passport:** Middle name or hyphen discrepancy between frequent-flyer profile and passport blocks international check-in.
- **Overnight airport closure:** Small regional airports close security/terminals from 00:00–04:30, kicking layover passengers outside landside.
- **Car-rental after-hours lock:** Flight delays 90 min past rental counter 22:00 closing time, voiding pre-paid car booking.
- **Checked lithium/gear restrictions:** Camera batteries or hardware prototypes flagged at gate/security require unplanned carry-on repack or abandonment.

## Personas
- **Time-Pressed Keynote / Exec:** Has a hard commitment `T+3h` after landing; tests prior-day buffer, carry-on-only rule, and backup morning flight availability.
- **Budget Self-Transfer Planner:** Combines LCCs + trains to save $250; tests cascade cost when one 45-min delay breaks unprotected connections.
- **Late-Night International Arriver:** Lands at 00:45 after 14 hours flying; tests hotel prior-night booking, pre-booked driver, and offline local-language address card.
- **Checked-Equipment Traveler:** Carries trade-show samples or camera gear; tests bag-recheck layover math and 24-hour essentials in carry-on.
- **Offline / Dead-SIM Traveler:** Crosses border with no roaming data; tests printed backup itinerary, cash/card redundancy, and airport Wi-Fi independence.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Require `>= 180 minutes` buffer for any self-transfer (separate PNR) or international-to-domestic bag-recheck connection, and never take the final flight of the day before a hard next-morning commitment.
- For arrivals between `00:00` and `06:00`, book the hotel starting the previous calendar night and send an explicit late-arrival note so the room is not released at night audit.
