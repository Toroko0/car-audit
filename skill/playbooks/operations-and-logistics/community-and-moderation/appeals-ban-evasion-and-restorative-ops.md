---
id: operations-and-logistics/community-and-moderation/appeals-ban-evasion-and-restorative-ops
pillar: operations-and-logistics
subdomain: community-and-moderation
tags:
  - appeals
  - ban-evasion
  - sanctions
  - restorative-ops
  - moderation-review
file_types:
  - "*.md"
  - "*.txt"
  - "*.csv"
  - "*.json"
  - "*appeal*"
  - "*ban-evasion*"
  - "*sanction*"
  - "*restorative*"
---
# Domain Playbook: Appeals, Ban Evasion & Restorative Ops

*Covers: Account appeal intake and SLA queues, independent reviewer separation (conflict-of-interest recusal), immutable evidence-snapshot retention, ban-evasion forensics (device/network signals vs false-positive household/CGNAT collisions), graduated sanctions and cool-off periods, restorative re-entry conditions, and repeat-offense audit trails.*

## Map
1. **Appeal Intake & Independence**: Route every appeal to a reviewer distinct from the original enforcing moderator, preserve a timestamped immutable snapshot of the offending content/context, and publish clear appeal deadlines and status notifications.
2. **Evidence Standards & Graduated Sanctions**: Require proportional penalty ladders (warning -> temporary restriction -> suspension -> permanent ban) mapped to documented rule clauses rather than ad-hoc emotional rulings or silent shadowbans.
3. **Ban-Evasion Signal Hygiene**: Combine multiple corroborating signals (behavioral patterns, verified identifiers, timing) before issuing evasion bans; explicitly guard against shared-IP false positives from university dorms, corporate VPNs, households, and carrier-grade NAT (`CGNAT`).
4. **Restorative Re-Entry & Retention**: Define concrete cooling-off windows, probation monitoring, or apology/remediation steps for reversible offenses, while enforcing legal-hold/GDPR deletion boundaries on raw moderation evidence.

## Simulate
- Submit an appeal for a contested ban issued by a senior moderator: does the queue automatically block the original enforcer from closing their own decision and attach the original unedited context?
- Simulate two unrelated users sharing one dorm Wi-Fi or mobile `CGNAT` IP address after one gets banned: does your evasion rule falsely suspend the innocent user without corroborating device/behavior signals?
- Delete or edit a message immediately after enforcement: does the appeal packet still retain an immutable hash-linked snapshot, or does the reviewer fly blind with broken message links?

## Line-Level & Implementation Checks
- **Reviewer Separation Check**: Confirm appeal workflows enforce `appealReviewerId != enforcingModeratorId` (or escalate to a neutral panel when teams are small) and log every override with written rationale.
- **Immutable Evidence Packet**: Verify enforcement actions capture frozen text, media metadata, UTC timestamp, cited policy version, and reporter history—never live mutable links alone.
- **Multi-Signal Evasion Threshold**: Confirm automated ban-evasion rules never trigger solely on bare IP address match; require weighted multi-signal corroboration plus human review before permanent removal.
- **Retention & Notification Hygiene**: Check automated appeal acknowledgments avoid leaking reporter identities, internal detection thresholds, or private PII, and expire unheld raw evidence on schedule.

## Verification Commands
```bash
# Scan appeal/sanction workflows for self-reviewed appeals, IP-only auto-bans, or missing evidence snapshots
rg -ni "(TBD|TODO|same moderator|ip.?only ban|auto.?ban ip|no appeal|no snapshot|leak reporter|permanent only)" *appeal* *ban-evasion* *sanction* *restorative* *.md *.txt 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Self-reviewed appeals** | Letting the enforcing moderator review appeals of their own ban | Confirmation bias rubber-stamps unfair removals and destroys community trust |
| **IP-only ban-evasion sweeps** | Auto-banning every account matching a banned user's IP address | Collateral bans hit innocent roommates, campuses, offices, and mobile `CGNAT` users |
| **Mutable/missing evidence links** | Storing only live message URLs instead of frozen snapshots | Edited or deleted content leaves appeal reviewers unable to verify what happened |
| **Unbounded appeal silence** | Leaving contested bans in an unmonitored inbox with no SLA | Good-faith users churn permanently or escalate publicly on external social channels |
| **Leaking detection signatures** | Explaining exact anti-evasion heuristics inside rejection templates | Bad actors immediately adapt identifiers and bypass moderation defenses |
| **Zero-path permanent bans** | Issuing irreversible bans for minor first offenses with no cool-off | Drives motivated evasion and creates chronic adversarial community dynamics |

## Edge Cases
- **Account Takeover Disguised as Repeat Offense**: Banned spam behavior originating from a compromised long-standing account causes permanent unfair loss unless appeals check login/geo anomalies and offer credential-recovery reinstatement paths.
- **Policy Drift Between Offense and Appeal**: Updating community rules after a ban can invert whether the historical post violated policy; evaluate appeals against the exact policy version timestamped at enforcement unless adopting retroactive amnesty.
- **Mass Coordinated Appeal Floods**: Bad-faith rings submit hundreds of scripted appeals simultaneously to stall the queue; apply per-account appeal cooldowns and deduplicate templated submissions without silencing legitimate first-time appellants.
- **Minors & Safety Escalation Privacy**: Appeals involving child safety, self-harm, or doxxing evidence require restricted-access queues so volunteer moderators are not exposed to sensitive or illegal material beyond legal retention boundaries.

## Personas
- **Trust & Safety / Appeals Lead**: Needs independent reviewer routing, immutable evidence snapshots, measurable SLA tracking, and clear reversal-rate audits per moderator.
- **Community Operations Manager**: Needs proportional sanction ladders, restorative probation pathways, and crisp appeal templates that explain outcomes without leaking abuse signals.
- **Affected Member / Appellant**: Needs a transparent submission channel, realistic decision timeline, privacy-safe notification, and fair review by someone not involved in the original dispute.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When the same moderator who issued a suspension is allowed to adjudicate its appeal, confirmation bias rubber-stamps erroneous actions and destroys perceived fairness; enforce distinct-reviewer routing (`appealReviewerId != enforcingModeratorId`) with mandatory written rationale for overrides.
- When automated ban-evasion rules permanently suspend accounts based on a single shared IP address, innocent users on university Wi-Fi, households, corporate VPNs, or mobile `CGNAT` suffer collateral bans; require multi-signal corroboration plus human review before permanent evasion enforcement.
- When enforcement records reference live message URLs instead of frozen snapshots captured at action time, post-hoc edits or deletions strip appeal reviewers of verifiable context; persist an immutable evidence packet (content, UTC timestamp, cited policy version) upon every action.
- When appeal rejection messages quote exact internal anti-evasion heuristics or expose reporter identities, bad actors iterate around detection rules and retaliate against whistleblowers; ship standardized outcome templates that state only the violated policy clause and next eligible review date.
