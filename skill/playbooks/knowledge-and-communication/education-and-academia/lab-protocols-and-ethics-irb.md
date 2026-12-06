---
id: knowledge-and-communication/education-and-academia/lab-protocols-and-ethics-irb
pillar: knowledge-and-communication
subdomain: education-and-academia
tags: [irb, ethics, lab-protocols, informed-consent, reproducibility]
---
# Domain Playbook: Lab Protocols and Ethics IRB
*Covers: Human-subjects IRB applications, informed consent forms, experimental SOPs, biosafety/chemical lab protocols, and data governance.*

## Map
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
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
