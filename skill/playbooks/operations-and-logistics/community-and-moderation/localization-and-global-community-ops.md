---
id: operations-and-logistics/community-and-moderation/localization-and-global-community-ops
pillar: operations-and-logistics
subdomain: community-and-moderation
tags: [localization, global-community, timezones, regional-moderation, rtl]
file_types: ["*.md", "*.yaml", "*.yml", "*.json", "*i18n*", "*locale*", "*regional*"]
---

# Domain Playbook: Localization & Global Community Ops

*Covers: Multi-region community operations, timezone-fair event and announcement rotation, translated codes of conduct and moderation templates, regional cultural/legal norm alignment, RTL/CJK formatting in community spaces, local prize/payout eligibility rules, and cross-calendar holiday staffing.*

## Map
- **Scope Boundary**: Operational design and governance of multilingual, multi-timezone communities only—never replaces jurisdiction-specific legal advice (privacy/GDPR, consumer promotions, sweepstakes, sanctions, or local content-moderation statutes).
- **Timezone & Cadence Fairness**: Rotating live event times across UTC bands, asynchronous participation parity for contests/feedback windows, explicit ISO/UTC timestamps alongside local conversions, and DST-safe scheduling.
- **Language & Script Readiness**: Translated onboarding rules, pinned FAQs, and moderation strike templates; native-speaker review (not raw machine translation); RTL (`Arabic`/`Hebrew`) and CJK line/character-limit handling across bots, forms, and announcements.
- **Regional Moderation & Norms**: Idiom/slang context awareness before issuing strikes, local moderator escalation channels, culturally neutral humor/iconography checks, and consistent global policy floors with transparent regional enforcement notes.
- **Eligibility, Holidays & Payouts**: Country-by-country contest/swag/grant eligibility restrictions, cross-border tax/sanctions screening, shipping customs realities, and cross-calendar staffing covering Lunar New Year, Eid, Diwali, Golden Week, and Western holidays.

## Simulate
1. **HQ-Timezone Monopoly on Live Events & Feedback**:
   - Schedule all AMAs, community votes, and flash giveaways at 14:00 US Pacific with 12-hour entry windows. Members across EMEA and APAC wake up after voting closes, shrinking global participation and fueling perceptions of favoritism.
2. **Literal Machine-Translated Rule & Strike Notice**:
   - Auto-translate the Code of Conduct and ban appeal notice into five languages without native review. Ambiguous phrasing inadvertently changes a soft warning into a harsh accusation or flips prohibited behavior wording, sparking avoidable community backlash.
3. **Global Hackathon Prize Unpayable in Winner's Country**:
   - Announce a "worldwide open" challenge with cash prizes and physical swag without checking regional sweepstakes laws, payment-rail availability, or customs restrictions. Winning contributors cannot receive payouts after publicly completing the work.
4. **Cross-Calendar Holiday Moderation Vacuum**:
   - Staff regional community channels with moderators who all observe the same national holiday week and provide zero cross-region handoff. Raid spam and phishing links sit unremoved for 72 hours during peak holiday traffic.

## Line-Level & Implementation Checks
- **UTC + Localized Event Schedules**: Verify every community announcement specifies an exact UTC timestamp plus regional equivalents or dynamic timestamp tags (`<t:...>` on Discord), and rotates live slots fairly over a quarterly cycle.
- **Native-Reviewed Policy Templates**: Confirm translated Code of Conduct docs, onboarding gates, and automated mod DMs have recorded native-speaker review dates and stay version-synced with the canonical English source.
- **Regional Contest & Payout Disclosure**: Check that giveaways, hackathons, and ambassador stipends explicitly list excluded jurisdictions, payout methods, customs responsibility, and alternative non-cash options prior to launch.
- **RTL/CJK Bot & UI Sanity**: Test pinned welcomes, poll options, and auto-mod regex filters with Arabic/Hebrew (mixed bidirectional text), CJK (no spaces between words), and accented Latin strings.

## Verification Commands
```bash
# Scan community ops configs and templates for missing UTC zones, hardcoded exclusions, or TBD locales
rg -ni "(TBD|TODO|worldwide\?|all countries\?|machine translated|est only|pst only|no tz)" *i18n* *locale* *regional* 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Single-timezone live scheduling** | Events always hit HQ business hours | Entire global regions locked out of live votes, Q&As, and perks |
| **Unreviewed machine-translated rules** | Raw auto-translation of policies/appeals | Tone shifts, lost nuance, and contradictory enforcement across languages |
| **Unchecked "global" prize promises** | Payout/shipping eligibility ignored pre-launch | Winners disqualified or stuck unpaid after investing public effort |
| **English-only keyword auto-mod** | Spam filters ignore CJK/Cyrillic/Arabic terms | Phishing and raids slip freely through non-English regional rooms |
| **Zero space-less script handling** | Word-boundary regex (`\b`) used on CJK text | Moderation bots miss obvious slurs/links or trigger false positives |
| **Single-calendar holiday staffing** | Regional mods share identical days off | Multi-day unmoderated coverage gaps during major regional holidays |

## Edge Cases
- **Auto-Mod Word-Boundary False Positives on Substrings**: Aggressive English substring filters (`ass`, `hell`, `cum`) mistakenly mute benign foreign-language words across Spanish, Portuguese, French, or German channels unless filters are scoped by channel locale.
- **Mixed RTL/LTR Link & Mention Garbling**: Combining Arabic or Hebrew moderation replies with raw URLs, `@mentions`, or English error codes without directional isolates scrambles sentence order and makes appeal instructions unreadable.
- **Fragmented Language Silos vs. Main Channel Isolation**: Spinning up 15 low-volume regional channels prematurely creates ghost towns where real questions go unanswered for days; gate new language rooms on sustained volume and committed native moderators.
- **Seasonal DST Divergence on Standing Weekly Calls**: Recurring community calls pinned to a local clock shift by an hour for international regulars twice a year on different dates unless broadcast with explicit UTC anchors.

## Personas
- **Global Community Manager**: Needs fair timezone rotation, version-synced native-reviewed policies, transparent contest eligibility rules, and cross-calendar moderation coverage.
- **Regional Moderator**: Needs localized escalation paths, idiomatic spam filters tuned per locale, clear decision authority, and backup coverage during major regional holidays.
- **International Member**: Needs clear local-time event schedules, readable RTL/CJK formatting, accurate native rules, and upfront visibility into reward or shipping eligibility.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When global contests, hackathons, or ambassador programs advertise worldwide cash prizes without verifying payment-rail, sanctions, and sweepstakes rules first, winners become unpayable after completing the work; publish exact eligible countries and payout methods before opening submissions.
- When English substring auto-mod filters run globally across multilingual channels, benign foreign words trigger accidental mutes and user frustration; scope keyword filters per channel locale and test word-boundary logic against non-Latin and space-less scripts.
- When live community events and short-window votes stay locked to a single HQ timezone, EMEA and APAC members are structurally excluded from participation; rotate live slots across UTC bands and keep async polls open at least 24–48 hours.
- When translated Codes of Conduct and ban-appeal notices ship via raw machine translation without native review, subtle tone or negation shifts contradict canonical policy and spark enforcement backlash; record native-speaker review dates and keep version parity with the source text.
- When mixed RTL/LTR moderation replies combine Arabic or Hebrew sentences with raw URLs, `@mentions`, or English error codes without Unicode directional isolates, rendered strings scramble word order and hide appeal links; wrap embedded LTR tokens in isolate marks and preview inside real chat clients.
- When regional community moderators all share a single national holiday calendar with zero cross-region handoff, spam raids and phishing links persist unmoderated for days; stagger coverage across independent holiday calendars and designate live cross-region escalation backups.
