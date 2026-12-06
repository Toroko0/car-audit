---
id: creative-and-media/publishing/localization-and-translation-pipelines
pillar: creative-and-media
subdomain: publishing
tags: [localization, translation, i18n, rtl, lqa]
---
# Domain Playbook: Localization and Translation Pipelines

*Covers: Multilingual content, UI/game/book localization, glossary governance, pseudo-localization, and LQA gates.*

## Map
- **Source Freeze & Key Extraction**: Externalized string catalogs (`JSON/XLIFF/PO`) with zero concatenated sentence fragments.
- **Terminology Glossary & Style Guide**: Locked brand terms ("do not translate"), tone register (formal/informal), and gender rules.
- **Context & Screenshot Package**: Translator-facing UI screenshots, character limits, and variable placeholder descriptions.
- **Locale Formatting & Script Support**: ICU plural/gender rules, dates/currencies, CJK fonts, and RTL (`Arabic/Hebrew`) mirroring.
- **LQA & Regression Loop**: Automated placeholder checks + in-context linguistic QA before release.

## Simulate
1. **35% String-Expansion & Truncation Test**: Run automated pseudo-localization (`[!! Ŧḗşŧ ŝŧřīƞɠ !!]` padded `+35%` length) across UI buttons, subtitles, and packaging layouts before paying translators. Flag any fixed-width container that clips German, Finnish, or Spanish strings.
2. **Placeholder & ICU Pluralization Audit**: Parse every translated file against source keys to verify 100% preservation of variables (`{count}`, `%s`, `<b>`), zero split-sentence concatenation (`"You have " + n + " items"`), and valid ICU plural forms (Russian/Polish 3-4 plural categories, Arabic 6 forms).
3. **RTL Mirroring & BiDi Check (Arabic/Hebrew)**: Toggle `dir="rtl"` and inspect icons (directional arrows flip; media play buttons and clocks do NOT flip), mixed Latin/numbers (phone numbers/URLs remain LTR), and padding symmetry.
4. **Glossary & Tone-Register Consistency Sweep**: Check 10 core product terms and honorific registers (`Sie` vs. `du`, `vous` vs. `tu`) across the corpus; flag mixed formality between onboarding and error messages.
5. **Subtitle Reading-Speed & Line-Break Math (Video/Games)**: Enforce `<= 17-20 characters/second` reading speed and max 2 lines (`<= 42 chars/line`) for Western scripts (adjust proportionally for CJK) so viewers aren't speed-reading blocks.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| String Concatenation in Code | `"Delete " + count + " file(s)"` translated piece-by-piece | Broken word order and ungrammatical plurals in target languages |
| Context-Free Spreadsheet | Translators get bare `"Open"`, `"Save"`, `"Book"` strings | Verb vs. noun mistranslations ("Book" as reserve vs. novel) |
| English-Only Fixed Pixel Width | Button styled `width: 90px` fits `"Submit"` cleanly | German `"Absenden / Einreichen"` overflows or clips awkwardly |
| Broken Variable / Tag Syntax | Translator accidentally translates `{user_name}` or drops `</a>` | Runtime crash or corrupted HTML in localized build |
| Literal Machine-Translated Idioms | Word-for-word translation of slang, humor, or puns | Nonsensical or culturally offensive copy in target market |
| Missing CJK / Diacritic Font Fallback | Latin-only custom display font lacks `ü, ł, 中, あ, أ` | Ugly system-font tofu boxes (`□□□`) break visual design |

## Edge Cases
- **Transcreation (Marketing & Fiction)**: Taglines, jokes, and idioms require creative adaptation by native copywriters for cultural resonance rather than literal fidelity—supply creative intent briefs alongside source lines.
- **Continuous Agile Localization**: Lock a 48-hour string-freeze window before release cuts so late copy edits don't ship untranslated English fallbacks into localized builds.
- **Legal / Compliance Disclosures**: Route privacy policies, terms, and safety warnings through certified legal native reviewers rather than general creative translators.

## Personas
- **Native Translator**: Blocked without UI screenshots, tone guidance, and glossary locks.
- **i18n Engineer**: Audits UTF-8 encoding, ICU message syntax, font subsets, and RTL CSS mirroring.
- **In-Context LQA Tester**: Hunts for truncated buttons, awkward line breaks, and leftover English strings.
- **Regional Brand Lead**: Checks cultural nuance, idioms, date/currency conventions, and legal compliance.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Never sort or store localized lists alphabetically using English code keys; enforce locale-aware collation (`Intl.Collator`) and explicit sort orders for translated dropdowns.
