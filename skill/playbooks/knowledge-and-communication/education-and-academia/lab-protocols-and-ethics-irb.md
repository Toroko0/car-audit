---
id: knowledge-and-communication/education-and-academia/lab-protocols-and-ethics-irb
pillar: knowledge-and-communication
subdomain: education-and-academia
tags: [irb, ethics, lab-protocols, informed-consent, reproducibility]
file_types: ["*consent*", "*irb*", "*protocol*"]
risk_domain: irb
---
# Domain Playbook: Lab Protocols and Ethics IRB
*Covers: Human-subjects IRB applications, informed consent forms, experimental SOPs, biosafety/chemical lab protocols, and data governance.*

## Map
- **Scope Boundary**: Protocol-clarity and data-governance audit only—never replaces formal Institutional Review Board (IRB), Institutional Biosafety Committee (IBC), or EHS officer approval.
- **Risk-Benefit & Minimized Harm**: Map physical, psychological, reputational, legal, and privacy risks to concrete safeguards and stopping rules.
- **Informed Consent Clarity**: Verify purpose, procedures, duration, compensation, voluntary withdrawal without penalty, data retention, and contact details are plain-language (`<= 8th-grade` reading level).
- **Step-by-Step Reproducible Protocol**: Ensure reagents/equipment, exact concentrations/settings, controls, randomization/blinding, and timing tolerances leave zero guesswork.
- **Privacy & Data Lifecycle**: Trace data from collection -> coding/de-identification -> encrypted storage -> access control -> retention/destruction or open-sharing consent.
- **Safety, PPE & Emergency Escalation**: Specify hazard classes, waste disposal, spill/adverse-event reporting thresholds, and lone-worker bans where applicable.

## Simulate
1. **Literal Lab-Tech / RA Walkthrough**: Hand the protocol to a trained technician who did *not* design it. Flag every unspecified unit ("incubate briefly", "standard buffer", "room temp variance") or missing negative/positive control.
2. **Consent Readability & Timing Check**: Measure Flesch-Kincaid grade level (`target <= 8.0`) on consent forms and compute realistic session duration (`setup + consent + tasks + debrief <= stated_minutes`) so compensation isn't below ethical hourly minimums.
3. **Re-Identification & Breach Stress Test**: Combine 3 quasi-identifiers in the dataset (e.g., `age + zip + rare job title` or `timestamp + IP + audio`). Verify linkage key is stored separately from payload data with explicit destruction/anonymization date.
4. **Adverse Event & Early-Stop Trigger Check**: Define exact conditions halting a run/trial (`distress indicator`, `equipment thermal/voltage fault`, `> X% dropout`) and exact escalation SLA (`<= 24h` for serious adverse events / breaches).
5. **Coercion & Power-Dynamic Audit**: Check whether recruitment targets students/employees of the PI; require independent consent admin, non-punitive opt-out, and equal-effort extra-credit alternatives.

## Line-Level & Implementation Checks
- **Quantitative Step Specificity**: Flag any protocol line containing vague terms (`briefly`, `room temp`, `standard buffer`, `several drops`, `as needed`) without exact units, durations, temperatures, or tolerances.
- **Consent Readability & Completeness**: Check consent text against `<= 8th-grade` reading level and verify explicit lines for study duration, hourly compensation, penalty-free withdrawal, and PI/IRB contact info.
- **PII & Linkage-Key Separation**: Inspect data schemas/CSVs to confirm direct identifiers (`name`, `email`, `IP`, `DOB`) are never stored in the same table as experimental/survey payloads and have a dated destruction/anonymization rule.
- **Adverse Event & Early-Stop Triggers**: Verify concrete numeric or behavioral stopping rules (`distress`, `thermal/voltage fault`, `> X% dropout`) and a `<= 24h` escalation SLA.
- **Control, Blinding & Coercion Guards**: Confirm positive/negative controls are named per assay and student/employee recruitment includes independent consent administration and equal-effort alternatives.
- **Third-Party Cloud / LLM Disclosure**: Check whether transcripts, audio, or clinical notes touch external APIs and require zero-retention DPA + explicit IRB/consent disclosure.

## Verification Commands
```bash
# 1. Flag ambiguous, non-reproducible phrasing in lab protocols
rg -n -i "\b(briefly 2>/dev/null |room temp|standard buffer|as needed|several|TBD|TODO)\b" protocol.* sop.* *.md || true

# 2. Check data CSV headers for co-located PII columns
python3 -c "
import csv, re
with open('dataset_schema.csv') as fh:
    cols = next(csv.reader(fh))
leaks = [c for c in cols if re.search(r'name|email|phone|ssn|dob|ip_addr', c, re.I)]
assert not leaks, f'PII columns found: {leaks}'
"

# 3. Estimate Flesch-Kincaid grade level of informed consent text (target <= 8.0)
python3 -c "import re; t=open('consent.md').read(); s=max(1,len(re.findall(r'[.!?]+',t))); w=re.findall(r'[A-Za-z]+',t); syl=sum(max(1,len(re.findall(r'[aeiouy]+',x.lower()))) for x in w); fk=0.39*(len(w)/s)+11.8*(syl/max(1,len(w)))-15.59; print(f'FK Grade: {fk:.2f}')"
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Legalese Consent Wall | 12-page dense legal jargon; 15th-grade reading level | Participants sign blindly without genuine informed consent |
| "Brief / Room Temp" Ambiguity | Protocol omits exact durations, tolerances, or volumes | Cross-run variance ruins reproducibility |
| Unseparated PII Key | Subject names stored in same CSV as survey/lab scores | Single file leak exposes sensitive participant identities |
| Coercive Student Recruitment | PI recruits own class without alternate assignment | Ethics board flags undue influence and rejects protocol |
| Missing Deception Debrief | Study uses cover story with no post-session disclosure | Violates ethical standards; participant leaves misled |
| Orphaned Protocol Amendment | Team tweaks survey/dose mid-study before IRB approval | Protocol deviation; data becomes unpublishable |

## Edge Cases
- **Secondary Open-Data Sharing Conflict**: Consent form promises "data will never leave our lab", blocking journal mandatory open-data deposit later.
- **Minors / Vulnerable Populations**: Protocol misses parental/guardian permission + age-appropriate assent forms or mandatory-reporting disclosures.
- **LLM / Cloud API Upload of Participant Data**: Protocol feeds raw interview transcripts or clinical notes to third-party cloud APIs without zero-retention DPA or IRB disclosure.
- **Cross-Site / Multi-Jurisdiction Ethics**: Online or multi-university study misses local reliance agreement (sIRB) or GDPR/regional transfer rules.
- **Incidental Findings**: Brain scan, genetic screen, or mental-health survey flags an acute clinical risk with no referral/escalation protocol defined.

## Personas
- **IRB / Ethics Board Reviewer**: Hunts for unmitigated privacy leaks, coercive incentives, vague consent language, and missing data-destruction plans.
- **Literal New Lab Technician**: Executes every step verbatim; fails on unstated reagent prep, calibration, or safety PPE steps.
- **Reluctant / Distracted Participant**: Skims consent on mobile; needs plain bulleted risks, time commitment, and easy 1-click withdrawal.
- **Data Privacy / Security Auditor**: Traces where raw files live (laptops, cloud drives, backups) and verifies encryption + access logs.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Collecting Human Subjects Data Before IRB Approval**: Collecting human-subjects survey or experimental data prior to formal IRB approval or exemption determination renders the dataset unpublishable in peer-reviewed venues. Obtain written IRB clearance before recruiting any participants.
- **Institutional Review Board (IRB) Protocol Data Handling Gap**: Collecting human subject research data prior to obtaining formal Institutional Review Board (IRB) approval invalidates research findings. Secure full IRB protocol approval before recruiting human participants.
- **IRB Consent Form Exceeding Participant Reading Level**: When an informed consent form uses dense legal or clinical jargon above an eighth-grade reading level, participants sign without understanding risks and ethics boards reject the protocol; rewrite consent in plain language and verify readability.
- Letting multi-year human-subject studies run silently past annual continuing-review expirations risks halting publication of collected data. Calendar IRB renewal reminders sixty days before expiration.
- Writing participant consent forms in technical jargon obscures risks and withdrawal rights, prompting ethics board revisions and enrollment delays. Draft consent sheets in plain language and verify readability level.
- Running pilot surveys or interviews prior to formal ethics-board approval or exemption determination can bar entire datasets from peer-reviewed publication and trigger compliance sanctions. Obtain written IRB clearance and finalized informed-consent language before recruiting a single human participant.
- Separate direct participant identifiers into an encrypted crosswalk file stored apart from de-identified raw survey responses. Keeping names next to answers violates minimal-exposure IRB standards during accidental leaks.
- Version-number and date-stamp every approved informed consent form and archive superseded drafts immediately when IRB amendments clear. Distributing outdated unsigned revisions creates compliance holds on collected participant data.
- Pulling bench chemicals purely by bottle label without checking open-date and expiry logs introduces noisy failed runs that waste scarce samples. Record lot and expiration dates on every lab run sheet.
- Modifying survey questions or recruitment incentives mid-study without submitting an IRB ethics amendment invalidates collected data for publication; pause collection and log formal written approval before deploying protocol changes.
- Collecting experimental batches without recording reference standard readings before and after runs leaves gradual sensor drift undetectable. Log calibration checks alongside every dataset file.
- Logging wet-lab experiments without recording reagent lot numbers and expiration dates makes sudden assay failures impossible to diagnose across batches; record lot identifiers on every bench notebook entry.
- Recording experimental procedures without reagent lot numbers, expiration dates, or pipette calibration records prevents diagnosing sudden batch variance during replication. Log equipment calibration IDs and consumable lot metadata inside every run sheet.
- Log reagent lot numbers, instrument calibration dates, and operator initials inside every experimental run record. Missing batch metadata makes tracking anomalous results or vendor recalls impossible later.
- Storing chemical or biosafety shutdown steps exclusively inside a thick shelf manual ensures stressed researchers improvise steps during late-night spills or power flickers. Post concise laminated emergency eyewash, spill-kit, and shutoff flowcharts directly at bench eye level.
- Launching participant recruitment with an arbitrary headcount instead of an a-priori power calculation risks inconclusive findings that fail reproducibility standards. Estimate required sample size before IRB submission.

- Begin human-subjects consent forms with a concise, plain-language key information summary (voluntary participation, purpose, duration, key risks, benefits, alternatives) and exclude any exculpatory language that waives legal rights or releases negligence liability.
- Transferring biological specimens or human-subject datasets across borders under a single domestic ethics approval violates foreign consent and export rules. Execute material transfer agreements and local-jurisdiction ethics clearance before shipping samples or exporting raw files.
- Uploading interview recordings to managed storage with auto-transcription left enabled silently routes identifiable voice data to third-party processors outside the approved consent scope. Disable automated transcription and external media indexing by default unless explicitly authorized in the ethics protocol.
- Collecting compensation email addresses inside the same submission payload as an anonymous research survey links identity to responses and violates de-identification commitments. Redirect completed respondents to a separate unlinked incentive form with no shared session token.
- When a human-subjects participant withdraws mid-study, removing them from the recruitment roster without triggering downstream deletion leaves identifiable records inside backups and analysis tables. Define a documented withdrawal rollback procedure that purges or de-identifies linked records across every storage tier within a fixed window.
- Allowing parallel study coordinators to enroll participants without a shared live counter breaches the IRB-approved maximum sample size, forcing reportable protocol deviations and unusable data exclusions. Enforce a centralized enrollment cap with automated slot locking before opening recruitment.
- Offering disproportionate end-of-study completion bonuses discourages participants from exercising voluntary withdrawal when discomfort arises, skewing both ethics compliance and data validity. Prorate compensation fairly by milestone and reiterate penalty-free withdrawal at each checkpoint.
- Logging biological specimen storage only as cold or frozen without numeric upper-bound temperature limits allows gradual freezer drift to silently degrade samples. Specify exact target ranges, alert thresholds, and maximum excursion durations in the experimental SOP with calibrated continuous monitoring.
- Collecting pilot data under updated survey questions while an ethics amendment is still pending review invalidates the affected cohort and triggers reportable compliance deviations. Gate new instrument rollout behind the archived approval date and version number.
- When mobile recorders automatically sync audio files to consumer cloud drives, raw participant consent recordings become accessible outside approved institutional storage. Disable automatic consumer cloud backup on field devices and transfer encrypted files directly to IRB-approved repository storage after each session.
- Enrolling the exact minimum participant count required by a power calculation without adding a dropout buffer drops the final completed sample below statistical validity once normal attrition occurs. Oversample recruitment ceilings by fifteen to twenty-five percent inside the initial ethics submission.
