---
id: health-and-lifestyle/decisions-and-relationships/caregiving-and-family-coordination
pillar: health-and-lifestyle
subdomain: decisions-and-relationships
tags: [caregiving, eldercare, childcare, coordination, respite]
file_types: ["*.csv", "*.md", "*roster*", "*care*"]
risk_domain: medical
---
# Domain Playbook: Caregiving & Family Coordination

*Covers: Eldercare and dependent care rosters, medical/legal authority readiness, sibling/family load splitting, caregiver burnout prevention, and professional care escalation.*

## Map
Audit caregiving and family coordination plans as multi-person operational rosters and safety-net systems—never offer medical diagnoses or legal counsel:
- **Single-Point-of-Failure (SPOF) Elimination**: Identify whether one "default daughter/parent" carries 90% of rides, appointments, meds, and emergencies with zero trained backup.
- **Shared Source of Truth**: Centralize medication lists, allergies, physician contacts, insurance cards, pharmacy info, and daily routines where *any* backup caregiver can read them in 2 minutes.
- **Authority & Privacy Clearance**: Verify HIPAA/medical release authorizations, healthcare proxy, and financial POA exist *before* cognitive decline or acute hospitalization blocks consent.
- **Task-Tiered Family Allocation**: Split care across physical proximity vs. remote support (local siblings handle rides/visits; remote siblings handle billing, insurance appeals, meal/supply delivery, and care-manager calls).
- **Respite & Clinical Escalation**: Enforce scheduled caregiver respite floors and trigger professional home-health/social-worker/geriatric-care assessment when wandering, falls, aggression, or unsafe lifting emerge.

## Simulate
Run quantitative hour-load, SPOF, and crisis-handoff checks:
- **Weekly Care-Hour + Job Math**: Sum `(Paid_Work + Commute + Direct_Caregiving + Admin_Coordination)`. Flag primary caregivers exceeding 65–70 total committed hours/week with zero protected 4-hour respite window—burnout/health collapse is mathematical certainty.
- **Bus-Factor-1 Handoff Drill**: Simulate the primary caregiver catching a 5-day flu or facing a flight delay—can a sibling, spouse, or respite aide step in tonight using the written Care Binder (med doses/times, door codes, pharmacy, specialist contacts)?
- **Remote-Sibling Contribution Balancing**: If local caregiver provides 12 hours/week of hands-on care, map remote family contributions either to 6–10 hours/week of admin/scheduling/insurance calls OR direct financial funding for paid respite/housecleaning.
- **Medication & Fall-Risk Synchronization**: Verify pillbox/alarm schedules have a double-check log (preventing double-dosing or missed critical doses) and flag single-person transfers of >60 kg adults without lift training/equipment.
- **Hospital-Discharge Readiness Check**: Test a sudden ER visit -> discharge plan—confirm transport, temporary home-health coverage, and pharmacy pickup work if discharge happens on a Friday at 5:00 PM.

## Line-Level & Implementation Checks
- **Medication Row Completeness**: Every row in the med sheet must specify drug name, exact dose/unit (`mg`/`mL`), frequency, time-of-day window, food/interaction note, and prescribing doctor; flag vague entries like `"blood pressure pill - morning"`.
- **Shift Roster Coverage & Gap Check**: Verify every 24-hour / 7-day slot has an explicit primary owner AND named backup; flag overlapping shifts, unassigned transport windows, or >12-hour continuous solo shifts without relief.
- **Weekly Hour-Load Arithmetic**: Sum per-caregiver hours across shift rows and verify no individual's `Paid_Work + Direct_Care + Admin` exceeds 70 h/week or leaves zero protected 4-hour respite blocks.
- **Legal & Emergency Contact Line Items**: Confirm HIPAA release date, healthcare proxy contact, primary pharmacy phone/address, and allergy list are populated with non-placeholder values and dated within the last 6 months.

## Verification Commands
```bash
# Check medication/roster CSVs for empty required cells or placeholder text
python3 -c "
import csv, glob
for f in glob.glob('*care*.csv')+glob.glob('*roster*.csv'):
    with open(f) as fh:
        for i, r in enumerate(csv.reader(fh), 1):
            if any(not c.strip() or 'TBD' in c.upper() for c in r):
                print(f, i, r)
"
# Verify markdown care binders contain dated medication and emergency sections
rg -n "(TODO 2>/dev/null |TBD|PLACEHOLDER|\[ \])" *care*.md *roster*.md || true
```

## Typical Failures
|Anti-Pattern|Symptom / Trigger|Failure Mode|
|:---|:---|:---|
|Martyr SPOF Caregiver|One family member absorbs 100% of care silently|Primary caregiver suffers medical/burnout collapse; whole system crashes|
|Verbal-Only Meds & Routine|Only one person knows doses, allergies, and doctors|ER visit or caregiver illness leaves backup flying completely blind|
|Unpaid-Local vs. Free-Remote|Local sibling does 20h/wk care; remote siblings "send thoughts"|Deep family resentment and eventual refusal to coordinate|
|Missing Legal/HIPAA Releases|Waiting until dementia/stroke to seek POA/HIPAA|Family locked out of medical updates and bill-pay during acute crisis|
|Zero Respite Budget|365-day continuous duty with zero backup coverage|Compassion fatigue, sleep loss, and unsafe caregiving mistakes|
|Unsafe DIY Physical Transfers|Solo family member lifting immobile adult from bed|Severe caregiver lumbar injury puts *two* people in medical care|

## Edge Cases
- **Care-Recipient Refusal of Help**: Aging parents often reject outside aides or driving stops out of fear of losing autonomy; frame trial aides around helping the *caregiver* rest, or request physician/DMV third-party assessment for driving safety.
- **Sandwich-Generation Collision**: Simultaneously caring for young children and aging parents breaks ad-hoc schedules—requires ruthless outsourcing of low-emotional-value chores (grocery delivery, laundry, paid lawn/cleaning).
- **High-Conflict Family / Estranged Siblings**: Consensus-based "let's all agree" models stall forever; assign one legally designated medical/financial decision-maker and share read-only weekly status updates.
- **Dementia Sundowning / Wandering Risk**: Standard locks and verbal reminders fail; audit door chimes, GPS wearables, medical-ID bracelets, and adult day-program structure.

## Personas
- **Solo Sandwich Caregiver**: Works full-time while managing parent's chemo rides and toddler daycare pickups with zero backup.
- **Overwhelmed Remote Adult Child**: Lives 1,500 miles away trying to manage a parent's crisis via scattered texts and guesswork.
- **Martyr Caregiver**: Refuses paid respite or sibling help until an ER trip of their own forces crisis takeover.
- **Pre-Crisis Unprepared Family**: Has no HIPAA form, no medication list, and no spare house key when parent falls at home.
- **Split-Team Siblings**: Fight over fairness because remote admin vs. local hands-on work was never explicitly valued or divided.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Assuming a colleague's or partner's failure is due to their inherent character flaw (e.g., laziness) rather than situational constraints (e.g., poor tooling) immediately halts constructive problem-solving. Fix: Enforce a 'blameless post-mortem' culture that defaults to identifying and fixing systemic or environmental root causes first.
- Allowing past investments of time or money to dictate future resource allocation guarantees compounding losses in failing endeavors. Fix: Establish objective, pre-defined 'stop-loss' criteria (e.g., maximum budget or timeline) before initiating the commitment, and execute it mercilessly.
- When medication names, dosages, and allergies live only across scattered pill bottles, urgent visits force guesswork; keep a single dated one-page card updated after every doctor appointment and share copies with backup caregivers.
