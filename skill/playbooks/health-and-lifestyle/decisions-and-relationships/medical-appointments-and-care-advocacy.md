---
id: health-and-lifestyle/decisions-and-relationships/medical-appointments-and-care-advocacy
pillar: health-and-lifestyle
subdomain: decisions-and-relationships
tags: ["medical-appointments", "care-advocacy", "medication-list", "second-opinion", "lab-followup"]
file_types: ["*.md", "*.txt", "*.pdf", "*medical*", "*appointment*", "*symptom*", "*care-plan*"]
---
# Domain Playbook: Medical Appointments & Care Advocacy

*Covers: Preparing for complex medical appointments, medication and allergy reconciliation, symptom timeline documentation, second-opinion triggers, diagnostic result follow-up tracking, informed-consent checklists, and post-visit care plan execution.*

## Map
- List the single primary question or decision for the visit plus up to three ranked secondary concerns before entering the exam room.
- Compile a dated symptom timeline (onset, frequency, severity, triggers, relievers, red-flag changes) and bring exact measurements rather than estimates.
- Assemble an up-to-date reconciliation sheet of all prescriptions, OTC medications, supplements, dosages, allergies, and prior adverse reactions.
- Capture insurance/network status, prior imaging/lab reports (with actual PDFs, not just "normal" summaries), and any care partner or proxy attending.

## Simulate
1. **15-Minute Visit Time Crunch**:
   - Simulate a clinician running 25 minutes behind who can only address one core problem well. Without a written top-3 priority card and concise timeline, the visit dissolves into tangents and the primary concern leaves unresolved.
2. **Closed-Loop Lab / Imaging Drop**:
   - Assume the clinic says "we'll call if anything is wrong." If the patient relies on silence as "normal," abnormal pathology, missed referrals, or faxed-to-wrong-number imaging reports sit unactioned for months.
3. **Cross-Specialist Medication Clash**:
   - Introduce a new prescription from a specialist while the primary care doctor and pharmacist hold stale medication lists (missing OTC NSAIDs, herbal supplements, or prior dose changes). Duplicate therapy or interaction risk goes unnoticed until side effects appear.
4. **High-Stakes Procedure / Irreversible Recommendation**:
   - Stress-test a recommendation for surgery, long-term medication, or invasive testing by checking whether alternatives, expected benefit magnitude, recovery timeline, and "do nothing / watchful waiting" outcomes were all documented.

## Line-Level & Implementation Checks
- **One-Page Pre-Visit Brief**: Verify the visit sheet states primary goal, dated symptom progression, current medications/allergies (with mg and frequency), and explicit questions.
- **No-News-Is-Not-Good-News Tracking**: Confirm every ordered lab, scan, or referral logs an expected result date, clinic portal check date, and owner to chase overdue items.
- **Written Post-Visit Summary & Red Flags**: Check that the patient leaves with plain-language diagnosis notes, exact dose changes (old vs new), follow-up interval, and explicit "go to ER/urgent care if..." criteria.
- **Insurance / Prior-Auth Confirmation**: Verify facility, ordering clinician, anesthesiologist/lab vendor, and prior-authorization numbers are confirmed in-network before scheduled procedures.

## Verification Commands
```bash
# Scan visit notes or care plans for missing follow-up dates, unverified dosages, or pending referrals
rg -ni "(TBD|TODO|if abnormal|call if needed|same as before|pending auth|no news)" *medical* *appointment* *symptom* *care-plan* *.md *.txt 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Unprioritized symptom dump** | Patient saves the main concern until the clinician reaches for the door | Core symptom gets rushed or deferred to another appointment weeks away |
| **Silence-equals-normal assumption** | No written follow-up date set for ordered labs or imaging | Abnormal results lost in portal/fax routing go untreated indefinitely |
| **Stale medication/supplement list** | Patient forgets OTC drugs, dosages, or herbal supplements during intake | Duplicate dosing or hidden drug-supplement interactions cause avoidable harm |
| **Verbal-only care instructions** | Complex taper or post-op plan given solely aloud under stress | Patient misremembers doses or stops medication early after leaving the room |
| **Assumed in-network bundled care** | Surgeon is in-network but lab, imaging, or anesthesia group is out-of-network | Unexpected surprise bills arrive weeks after routine procedures |
| **Skipping records transfer** | Relying on memory instead of bringing actual imaging/lab PDFs | Repeat testing delays diagnosis and exposes patients to redundant cost/risk |

## Edge Cases
- **Out-of-Network Ancillary Providers**: Confirming only the lead physician is in-network fails to cover independent pathology labs, radiology readers, or anesthesia groups operating inside the same building; verify every billable entity before non-urgent procedures.
- **Portal Auto-Release Context Gap**: Seeing raw abnormal lab flags in a patient portal before a clinician interprets them causes acute panic over minor out-of-range artifacts; pair portal checks with a scheduled review message rather than self-diagnosing in isolation.
- **Polypharmacy After Hospital Discharge**: Hospital discharge summaries often restart discontinued home medications or double-prescribe under generic vs brand names; perform a side-by-side medication reconciliation with a pharmacist within 72 hours of returning home.
- **Second-Opinion Confirmation Bias**: Handing a second specialist only the first doctor's conclusion letter anchors the review; provide raw imaging, pathology slides, and symptom chronology so the second opinion evaluates primary evidence independently.

## Personas
- **Patient / Self-Advocate**: Wants clear next steps, understood tradeoffs, accurate records, and safe warning-sign thresholds without feeling rushed.
- **Care Partner / Family Member**: Acts as a calm second set of ears to take written notes, verify medication changes, and track follow-up dates.
- **Clinician / Care Coordinator**: Benefits from a crisp, dated one-page summary and closed-loop confirmation that instructions were understood.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When patients treat "we will call if anything is abnormal" as a reliable test-result workflow, misrouted faxes and unread portal alerts silently bury urgent findings; log an explicit result-check date on every ordered lab or scan and message the clinic proactively if results are overdue by forty-eight hours.
- When a patient brings a brand-name medication list to one clinic while a hospital discharges them on generic equivalents, double-dosing of blood pressure, blood thinner, or pain drugs happens silently; reconcile every home bottle side by side with the discharge sheet and a pharmacist within seventy-two hours.
- When seeking a second opinion for a major procedure, sharing only the original clinician's summary conclusion anchors the new reviewer; send raw imaging files, lab values, and unedited pathology reports so the second evaluation starts from primary evidence.
- When patients confirm network coverage solely for the primary surgeon or clinic, independent lab vendors, radiology readers, or anesthesia groups can still bill out-of-network; verify the network status and prior-authorization number of every scheduled ancillary provider before non-emergency care.
- When patients read newly auto-released portal lab alerts without reference-range context or a clinician note, benign flag variations trigger panic and misguided self-treatment; pair portal checking with a scheduled follow-up message and focus on trend direction rather than isolated single flags.
- When a clinic hands over a complex taper, antibiotic course, or post-procedure recovery plan verbally while the patient is anxious or sedated, dosing steps get misremembered within hours; require a written plain-language after-visit summary showing old versus new doses and explicit emergency red flags before leaving.
- When patients attend high-stakes diagnostic or surgical consultations solo without written notes, cognitive overload drops roughly half of spoken tradeoffs and alternatives; bring a trusted care partner or request a brief written recap plus permission to capture key action items.
- When patients arrive for specialist visits referencing prior imaging or lab conclusions only from memory ("the scan was normal"), clinics either anchor prematurely or repeat invasive/costly tests unnecessarily; bring the actual PDF reports and imaging discs/portal links for independent primary review.
