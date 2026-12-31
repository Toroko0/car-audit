---
id: knowledge-and-communication/writing-and-comms/localization-and-translation-workflows
pillar: knowledge-and-communication
subdomain: writing-and-comms
tags: [localization, translation, i18n-copy, glossary, rtl]
file_types: ["*.po", "*.pot", "*.xliff", "*.arb", "*.strings", "*i18n*", "*l10n*", "*locale*"]
---

# Domain Playbook: Localization & Translation Workflows

*Covers: Translation briefs and style guides, canonical terminology glossaries/termbases, ICU pluralization and string-concatenation hygiene, text expansion and RTL/bidirectional layout risks, placeholder token preservation, locale-aware date/currency/number formatting, legal/tone register parity, and untranslated fallback leaks.*

## Map
- **Scope Boundary**: Linguistic, editorial, and workflow quality of localized copy and translation pipelines—distinct from static API reference docs (`api-docs-and-readmes.md`), visual font licensing (`typography-and-font-licensing.md`), and subtitle timing (`subtitles-captions-and-accessibility.md`).
- **Source-String Architecture**: Full self-contained sentences with named placeholders (`{count}`, `{user_name}`), ICU MessageFormat plural/gender branches, and translator context comments—never glued fragments.
- **Glossary & Register Control**: Shared termbase covering product names, banned literal translations, do-not-translate tokens, and formal/informal register (`tu`/`vous`, `du`/`Sie`) per market.
- **Layout & Cultural Adaptation**: Pseudo-localization expansion testing (`+30–40%` width), RTL mirroring checks (directional icons, mixed LTR numbers/URLs), and region-appropriate examples, dates, currencies, and legal phrasing.
- **QA & Fallback Hygiene**: Automated placeholder/tag parity checks before merge, in-context screenshot review, and safe fallback telemetry so missing keys surface immediately instead of leaking English silently.

## Simulate
1. **Fragmented String Concatenation Breakage**:
   - Split `"Delete " + count + " " + noun` into three translation keys. Languages with different word order, case endings, or dual/paucal plural forms produce broken or nonsensical sentences.
2. **Placeholder Corruption & Runtime Crash**:
   - A translator accidentally translates `{user_name}` to `{nombre_usuario}` or drops a closing HTML tag. Production formatting crashes or renders raw brace syntax directly in customer emails.
3. **Pseudo-Localization Overflow & RTL Mirror Collision**:
   - Render checkout buttons and error banners at `+40%` string length and in Arabic/Hebrew RTL mode. Fixed-width buttons truncate critical confirmations and phone numbers/URLs render backwards.
4. **Silent Partial-Locale Launch**:
   - Ship a new locale with 15% missing keys falling back silently to English inside a legal consent or billing dialog. Users misunderstand terms or abandon checkout due to mixed-language friction.

## Line-Level & Implementation Checks
- **No Concatenated Sentence Fragments**: Verify source strings express complete grammatical units with named placeholders and context notes for ambiguous short words (e.g., `"Book"` verb vs. noun, `"Save"` store vs. discount).
- **ICU Plural & Gender Completeness**: Confirm count-sensitive strings use ICU plural rules covering target-language categories (`zero`, `one`, `two`, `few`, `many`, `other`) rather than binary `count === 1` ternaries.
- **Token & Markup Parity Gate**: Check CI validates that every translated string preserves identical `{placeholder}` names, `%s`/`%d` specifiers, and safe HTML/Markdown tags before import.
- **Termbase & Do-Not-Translate Enforcement**: Verify brand names, CLI flags, API field names, and compliance phrases are locked in a shared glossary and flagged on drift.

## Verification Commands
```bash
# Flag missing translations, TBD strings, or brittle concatenation / binary pluralization in locale files
rg -ni "(TODO|TBD|UNTRANSLATED|FIXME)" *.po *.pot *.xliff *.arb *.strings *i18n* *l10n* *locale* 2>/dev/null || true
```

## Typical Failures
| Failure Mode | Symptom / Trigger | Impact |
| :--- | :--- | :--- |
| **Concatenated UI sentence fragments** | Strings joined with `+` or template snippets across keys | Unnatural or ungrammatical translations in non-English word orders |
| **Translated or dropped placeholder tokens** | `{user_name}` altered or omitted by translator/MT | Runtime crash, blank values, or raw `{token}` leakage in live copy |
| **Binary plural assumption** | Only singular/plural branches provided | Broken counts in Slavic, Arabic, and East Asian locales |
| **Text-expansion truncation** | Fixed-width buttons authored for concise English | German/Finnish CTAs clip or overlap adjacent controls |
| **Mixed-direction bidi corruption** | Unisolated LTR numbers/URLs inside RTL prose | Punctuation jumps ends, reversing amounts or paths |
| **Silent untranslated fallback** | Missing keys default silently to source language | Mixed-language legal/checkout flows erode trust and compliance |

## Edge Cases
- **Homonym Key Reuse Across Contexts**: Reusing a single key `"Close"` for both a button (`verb: dismiss`) and a status (`adj: near`) produces wrong translations in languages where the words differ; namespace keys by UI role and attach context comments.
- **Unreviewed Machine Translation in Legal/Safety Copy**: Routing terms of service, medical warnings, or billing cancellation copy straight through raw MT creates subtle liability shifts and awkward register; require qualified native human review for regulated or high-trust surfaces.
- **Locale-Blind Date & Decimal Formatting**: Hardcoding `MM/DD/YYYY` or `.` decimal separators turns `03/04` into the wrong month and `1,500` into `1.5` across European locales; delegate formatting to standard locale formatters (`Intl` / CLDR) with ISO timestamps where unambiguous.
- **Emoji & Gesture Cultural Mismatch**: Shipping idioms, metaphors, or hand-gesture icons verbatim across regions triggers confusion or offense; document cultural adaptation notes in the localization brief.

## Personas
- **Localization Manager / Linguist**: Needs complete sentence context, locked termbases, screenshots, and clear tone/register guidelines to translate accurately on the first pass.
- **Product / Frontend Engineer**: Needs CI placeholder checks, ICU message formatting, fluid layout containers, and automated RTL/expansion regression captures.
- **Legal / Market Lead**: Needs human-verified parity on consent, pricing, refund, and safety language before releasing a market locale.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When source strings concatenate fragments across multiple keys instead of using complete ICU sentences, non-English word orders and inflections break grammar; keep each sentence as a single key with named placeholders and translator context notes.
- When CI imports translations without verifying exact placeholder and markup token parity, renamed `{variables}` or dropped closing tags crash runtime formatters or leak raw syntax to users; fail localization imports automatically on any token mismatch.
- When layouts are sized only for English copy length without pseudo-localization expansion testing, longer German or Finnish labels clip CTAs and break modal alignment; wrap strings in flexible containers and gate releases on `+40%` expansion and RTL mirror checks.
- When missing translation keys fall back silently to English without alerting telemetry, regulated legal or checkout dialogs ship half-translated; report missing-key rates in CI and block market launch until critical flows reach 100% reviewed coverage.
