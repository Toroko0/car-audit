---
id: physical-world/home-and-maintenance/pet-care-and-boarding-handovers
pillar: physical-world
subdomain: home-and-maintenance
tags: [pet-care, boarding, handover, veterinary, safety]
file_types: ["*.md", "*.csv", "*pet*", "*boarding*", "*handover*"]
---

# Domain Playbook: Pet Care & Boarding Handovers

*Covers: Feeding and medication precision, double-barrier escape prevention, household toxin/hazard sweeps, veterinary emergency authorization, and separation-anxiety/routine continuity.*

## Map
- **Identity & Medical Packet**: Microchip ID + registry photo, up-to-date rabies/DHPP/Bordetella proof, primary vet + 24-hr ER clinic address, and signed `$ limit` emergency treatment authorization.
- **Feeding & Dosing Protocol**: Exact scoop/gram measurements, water bowl placement, medication schedule (`dose, with/without food, pill-pocket trick`), and strict "do NOT feed" list.
- **Containment & Escape Barriers**: Double-door airlock entry, fence latch/gap height check, harness/martingale collar fit (`2-finger` rule), AirTag/GPS tracker battery, and crate latches.
- **Home Hazard Sweep**: Toxic plants (lilies!), human meds, chocolate/xylitol/grapes, trash-can locks, loose charging cords, and balcony railing gaps.
- **Routine & Enrichment Schedule**: Walk windows, potty cues, wipe-down towel station, sleeping spot, comfort items, and emergency backup local keyholder.

## Simulate
1. **Front-Door Delivery & Fence-Escape Walkthrough**:
   - Simulate a package delivery or sitter arriving with groceries in hand: does opening the front door give the dog/cat a direct sprint to an unfenced street? Verify an interior baby gate, hallway door, or "crate/room first before opening entry" rule.
   - Walk yard perimeter at pet eye level: check gate spring self-closers, `>8 cm` gaps under chain-link for small dogs, and patio furniture placed against fences (jumping launchpad for athletic dogs).
2. **Medication & Feeding Ambiguity Test (Zero-Context Sitter)**:
   - Hand the care sheet to a stranger: "1 scoop morning & night" fails if two scoops sit in the bin or if "give pill" omits whether it goes with food. Require explicit weight/tablespoon measure + pre-filled AM/PM pill organizer + photo of medication bottle.
3. **24-Hour ER Vet & Unreachable-Owner Simulation**:
   - Owner is on a 12-hour flight with zero Wi-Fi when the dog swallows a sock or bloats. Does the sitter have (a) a pre-authorized vet card/credit limit (`e.g., up to $2,500 stabilize without waiting for voice call`), (b) physical transport carrier/car harness, and (c) backup local family contact?
4. **Multi-Day Separation Stress & Destructive Reset Check**:
   - High-drive pets under sudden routine shifts chew drywall, shred trash, or refuse food for 24–48 hr. Verify sitter knows normal baseline appetite, stool red flags (blood/repeated vomiting = ER), and hiding-spot checks for timid cats (`never assume cat escaped without checking inside sofa/closets`).

## Line-Level & Implementation Checks
- **Medication & Feeding Measure Precision**: Every meal/med line must state exact unit (`grams`, `mL`, `level tbsp`, `mg`), time window, and food-pairing rule; flag vague `"1 scoop"` or `"as needed"` instructions.
- **Emergency Vet & Spending Cap Line**: Confirm 24-hour ER clinic address/phone, signed stabilization spending limit (`$`), and local backup keyholder appear at the top of the sheet.
- **Vaccine Lead-Time & Escape-Barrier Check**: Verify Bordetella/rabies expiry dates (`>= 14 days` pre-boarding) and explicit double-door airlock / gate-latch verification steps.
- **Toxin & Species-Specific Red Flags**: Confirm `"no lilies/xylitol/grapes"` and urgent flags (e.g., male cat litter straining `<24 h`, bloat, insulin meal refusal) are listed.

## Verification Commands
```bash
# Check pet handover sheets for vague scoop units or unresolved placeholders
rg -n "(TBD|TODO|PLACEHOLDER|1 scoop|\[ \])" *pet* *boarding* *handover* 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Missing vet ER authorization & spending cap** | Owner unreachable on flight/cruise | Emergency clinic delays life-saving stabilization waiting for owner financial consent |
| **Single-door entry without airlock gate** | Sitter opens front door with arms full | Startled dog/indoor cat bolts straight into traffic on Day 1 of sitting |
| **Verbal-only medication instructions** | "Give half the blue pill if limping" | Double-dosing by co-sitters or missed insulin/seizure doses; verify written AM/PM checkoff log |
| **Loose lilies / xylitol gum / open trash** | Boarding at sitter's unfamiliar home | Acute kidney failure (cats + lily pollen) or hypoglycemia/liver failure from sugar-free gum |
| **Outdated vaccine records before kennel drop** | Bordetella expired or given <10 days prior | Boarding facility refuses check-in at the door 2 hours before owner's flight |
| **Unfit collar on fearful dog during walks** | Loose flat buckle collar on flighty rescue | Dog backs out of collar when startled by truck/fireworks and runs loose |
| **Assuming yard fence latch stays closed** | Lawn crew or wind leaves side gate unlatched | Sitter lets dog out solo in morning without visually verifying gate latch |

## Edge Cases
- **Diabetic / Insulin-Dependent Pets**: Requires exact food-before-shot sequencing; if pet refuses >50% meal, full insulin dose can cause fatal hypoglycemia—must specify half-dose/vet-call threshold explicitly.
- **Brachycephalic Breeds in Summer (>25°C) or Air Cargo**: Pugs, French Bulldogs, and Persians suffer rapid heatstroke on midday walks; mandate early-morning/late-evening walks (`< 22°C`) and zero uncooled car waits.
- **Multi-Pet Resource Guarding**: Boarding two dogs from different homes (or feeding near resident cat) triggers sudden bowl/toy fights; enforce strictly separated behind-door feeding zones.
- **Cat Urinary Blockage (Male Cats)**: Straining in litter box with zero output is a `< 24 hr` fatal emergency, NOT "mild constipation"; include explicit litter-output check in daily log.

## Personas
- **In-Home Pet Sitter (Staying Overnight)**: Needs alarm codes, Wi-Fi, trash/recycling days, spare key lockbox, neighborhood hazard map (aggressive dogs/coyotes), and checkoff med chart.
- **Friend / Drop-In Neighbor (2–3 Visits/Day)**: Needs ultra-clear 1-page fridge sheet, exact leash/harness hooks, litter/waste bag stash, and explicit "text me a photo each visit" confirmation.
- **Commercial Boarding Facility Drop-Off**: Needs PDF + printed vaccine certificates (rabies, DHPP, Bordetella, canine flu) verified `>= 14 days` pre-drop, labeled sealed food bags, and no rawhide/choking toys.
- **Senior / Special-Needs Pet Owner**: Needs ramp/sling instructions, quiet low-slip rug paths, strict pill-log timestamps, and direct vet-clinic account pre-deposit.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always leave a signed veterinary emergency authorization with an explicit stabilization dollar limit and pre-check vaccine lead times (>= 14 days pre-boarding) so flights and urgent care are never blocked.
- **Pet Boarding Facility Rabies Vaccination Expiration Rejection**: Booking pet boarding stays without verifying facility rabies and bordetella vaccination lead times results in last-minute boarding refusal. Confirm required vaccination booster timelines 14 days prior to handover.
- Confirming kennel reservations without checking vaccine expiration dates risks last-minute drop-off refusal on flight day. Send current vet certificates two weeks ahead of boarding check-in.
- Sending pets straight to new boarding facilities with zero familiar bedding amplifies separation anxiety and appetite drops during day one. Pack an unwashed home towel or blanket with familiar scent.
- Handing a pet to sitters without confirming microchip registration holds current phone numbers stalls return if the animal slips out during travel. Verify registry contact details and emergency vet authorization prior to departure.
- Provide pet sitters or boarding staff with written feeding dosages, regular veterinarian contacts, and a pre-authorized emergency treatment spending limit before departing. Missing authorization delays urgent care when owners are unreachable in flight.
- Dropping pets with sitters without a written emergency clinic card and pre-approved treatment ceiling stalls care if owners lose cell service abroad. Sign vet authorization terms before travel departure.
- Booking pet boarding or sitters without confirming current vaccine certificate expiration dates risks last-minute drop-off refusal on travel morning; verify booster certificates at least three weeks ahead of departure.
- Leaving pets with sitters or boarding facilities without signed emergency veterinary consent and a spending cap delays urgent treatment if owners are unreachable on flights. Record primary vet contacts, medications, and pre-authorized spending limits before departure.
- Leaving pet sitters with feeding scoop sizes only omits common fatal kitchen and bouquet hazards unfamiliar to non-owners. Tape a one-line list of forbidden foods, plants, and vet poison-line numbers on the fridge.
- Leaving a pet with sitters without written feeding portions, current vaccination certificates, regular vet contact details, and pre-authorized emergency spending limits stalls urgent clinic treatment. Leave a single printed care sheet plus signed emergency care authorization on the kitchen counter before travel.
- Include pet microchip numbers, current vaccine certificates, and a local backup neighbor contact on every boarding or pet-sitter sheet alongside feeding instructions. Missing IDs delay reunification during escapes or storm evacuations.

- When an intake form leaves food instructions blank, facilities default to house kibble and trigger abrupt gastrointestinal upset during a stressful stay. Pack pre-portioned sealed meals for the full stay plus two buffer days and explicitly prohibit house-food substitution.
- When transcribing veterinary dosages between kilograms and pounds, a factor-of-2.2 unit error triggers acute toxicity or underdosing. Record both the metric weight with date and the exact milliliter or tablet dose per interval on the handover sheet.
- When transferring a pet across municipal or regional borders for boarding, a three-year rabies certificate valid at home may be rejected where annual local boosters or county tags are required. Verify destination jurisdiction rules and attach signed clinic certificates before drop-off.
- Handing over a pet mid-day without recording whether the morning medication dose was already given causes caretakers to double-dose or skip a therapeutic window. Write the exact timestamp of the last administered dose and the next scheduled time on the handover sheet.
- Assuming standard end-of-day pickup when a boarding facility defaults to an early checkout cutoff leaves pets unattended overnight and triggers unexpected extra-night charges. Confirm exact pickup windows, late-arrival policies, and after-hours contact numbers in writing prior to drop-off.
- Applying home-climate walking schedules when boarding a pet in a hotter region exposes animals to pavement burns and heatstroke during midday outings. Align exercise timing with local heat advisory thresholds and check surface temperature before walking.
- Assigning boarding playgroups strictly by the intake booking weight rather than re-weighing at drop-off places rapidly growing puppies or borderline-weight dogs in unsafe size tiers. Re-confirm current weight and temperament group at handoff before clearing group play.
- Applying a home topical pest treatment right before a boarding facility performs a routine intake bath or dip can cause chemical overlap or reduced efficacy. Record the exact product name and application date on the handover sheet and confirm facility intake rules beforehand.
- Listing only a primary owner phone number when traveling offline leaves boarding staff blocked on time-sensitive veterinary authorization if the owner is unreachable. Name a reachable local backup contact with written authorization dates covering the entire travel window plus buffer.
- Burying life-safety allergies, medication times, and escape risks inside long narrative notes leads stressed sitters to skim past them. Pin a one-page top-sheet of critical red-line rules separate from optional enrichment routines.
- Accepting casual daily photo check-ins as proof of pet wellbeing masks subtle appetite drops, reduced water intake, or lethargy until symptoms become urgent. Require sitters to submit a brief structured daily log covering meals, hydration, energy, and litter or bathroom habits.
- Instructing sitters to measure liquid pet medication with kitchen spoons introduces large relative dosing errors for small animals where even half a milliliter matters. Pack a labeled oral syringe marked at the exact milliliter line and require written dose logs after every administration.
- Booking pet care only to the exact scheduled landing hour leaves caretakers unable to continue feeding or medication if flights slip overnight. Pre-authorize a 24-hour contingency extension with payment consent and a local backup contact before departure.
- When caregivers run out of supplied food and switch silently to house kibble, abrupt diet changes trigger gastrointestinal distress and unscheduled veterinary visits. Pack clearly labeled daily meal portions with two extra buffer days and record written feeding instructions before handover.
- Estimating liquid syringe doses to the nearest full milliliter for cats or toy-breed dogs under five kilograms can exceed safe veterinary margins by fifty percent or more. Provide marked oral syringes calibrated to tenth-milliliter increments alongside written dosing weights.
