---
id: creative-and-media/publishing/localization-and-translation-pipelines
pillar: creative-and-media
subdomain: publishing
tags: [localization, translation, i18n, rtl, lqa]
file_types: ["*.po", "*.pot", "*.xliff", "*.json", "*.arb", "*.strings"]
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

## Line-Level & Implementation Checks
- **Source-vs-Target Placeholder Parity**: Compare every source and translated string to ensure identical placeholder sets (`{name}`, `%s`, `%1$d`, `{{count}}`, `<b>...</b>`) with zero dropped, renamed, or translated variables.
- **ICU MessageFormat & Plural Category Validity**: Verify `{count, plural, ...}` blocks contain valid CLDR plural categories for the target locale (`one`/`few`/`many`/`other` for RU/PL; 6 forms for AR) and balanced braces `{}`.
- **Key Parity & Empty/Untranslated Scan**: Flag missing keys, empty `""` target values, or untranslated English fallbacks (`target == source` on multi-word strings) across locale catalogs.
- **UTF-8 Encoding & Escaped Quote Integrity**: Check `.strings`, `.po`, and `.json` files for invalid UTF-8, unescaped double quotes (`"` inside `"..."`), or stray control characters.
- **Length-Expansion & UI Overflow Flag**: Compare translated character length against source length; flag UI button/label strings exceeding `+35%` (or explicit `max_chars` metadata) for layout review.
- **Glossary & Do-Not-Translate (DNT) Compliance**: Verify brand names, product terms, and code identifiers listed in the DNT glossary were not machine-translated in target files.

## Verification Commands
```bash
# Validate JSON/ARB syntax across all locale catalogs
for f in *.json *.arb; do [ -f "$f" ] && jq empty "$f"; done
# Check placeholder parity ({var}, %s, %d) between en.json and target locale JSON files
python3 -c "import json, glob, re; src=json.load(open('en.json')); ph=lambda s: sorted(re.findall(r'\{[^}]+\}|%\d*\$?[sd]', str(s))); [print(f, k, ph(src[k]), ph(d.get(k))) for f in glob.glob('*.json') if f!='en.json' for d in [json.load(open(f))] for k in src if ph(src[k])!=ph(d.get(k,''))]"
# Validate gettext PO/POT or XLIFF files if present
for f in *.po *.pot; do [ -f "$f" ] && msgfmt --check -o /dev/null "$f"; done
for f in *.xliff; do [ -f "$f" ] && xmllint --noout "$f"; done
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Never sort or store localized lists alphabetically using English code keys; enforce locale-aware collation (`Intl.Collator`) and explicit sort orders for translated dropdowns.
- **Localization Pipeline Breaking With Concatenated Strings**: When editorial or UI copy concatenates sentence fragments in code, translators cannot reorder grammar for target languages; use full-sentence ICU message templates with named placeholders.
- **Localization Pipeline Skipping RTL Layout Mirroring**: When a publication translates content into Arabic or Hebrew using hardcoded left-right margins and directional icons, navigation arrows and alignment break; use CSS logical properties and test RTL screenshots before release.
- **I18n Plural Rule Category Count Mismatch**: When localizing strings with numeric placeholders into languages with non-binary plural categories, hardcoding two-form conditionals causes broken grammatically incorrect UI strings; use ICU message format string templates.
- **Translation Pipeline Drops Context Glossaries Across Batches**: Sending isolated string batches to translators or automated engines without a shared glossary and surrounding UI context produces inconsistent domain terminology across screens and chapters. Attach key-level context notes, locked term glossaries, and placeholder protection checks to every localization handoff.
- **Localized Strings Truncated by UI Character Expansion**: Designing buttons, table headers, and email subject lines tightly around English string lengths causes severe clipping and wrapping once translated into languages that expand thirty to fifty percent in width. Pseudo-localize layouts early with expanded placeholder strings and allow flexible container widths.
- **String Concatenation Breaking Localized Grammar**: Concatenating translated sentence fragments in code breaks word order, gender agreement, and pluralization rules across target languages. Use full-sentence ICU MessageFormat templates with named placeholders and explicit plural forms.
- **Software Localization Hardcoded Plural Form Crash**: Translating string resources into languages with complex plural rules (like Arabic or Polish) using single plural forms causes string formatting crashes. Use ICU plural syntax rules in translation string catalogs.
- Translating English publications or web layouts into Arabic or Hebrew without applying bidirectional mirroring leaves icons, directional arrows, and reading margins inverted against eye flow. Use CSS logical properties and test full RTL renders with native readers before shipping.
- When publishing slash-separated numeric dates across international readers, day and month positions invert silently between regions; spell out abbreviated month names or use ISO YYYY-MM-DD in technical guides.
- Replace simple singular-versus-plural if-else checks with full CLDR plural-category handlers supporting zero, one, two, few, many, and other forms. Binary English plural logic produces broken phrasing across many target languages.
- Never assemble translated sentences by concatenating separate string fragments with embedded variables. Use full parameterized ICU message templates so translators can reorder nouns, verbs, and plural forms accurately for each target language.
- Building translated sentences by concatenating static string fragments around interpolated variables locks English word order and produces broken grammar in right-to-left or inflected languages. Pass complete parameterized message templates to the localization library so translators can reorder placeholders safely.
- When constructing UI counts by appending a bare plural suffix in code, translated strings read ungrammatically across languages with dual or multi-form plurals; use structured ICU plural message catalogs from day one.
- Budget at least 30 to 40 percent horizontal width expansion for localized buttons, headers, and PDF callouts, and test RTL mirroring early with pseudo-localization strings. Tight English-fitted boxes truncate German or Arabic labels on final layout.
- Translating documentation updates incrementally across multiple vendors without a shared glossary lets the same core product term acquire three competing translations across chapters. Maintain a versioned termbase and style guide fed automatically into every translation memory run.
- Styling layouts with physical margin-left or text-align left properties leaves icons, bullets, and navigation arrows reversed awkwardly when translated into Arabic or Hebrew. Use logical CSS properties such as margin-inline-start and test every layout with dir="rtl" previews before publishing.
- Hardcoding singular versus plural English branch checks inside UI templates breaks grammatically in languages with dual, few, or zero plural categories. Delegate all count-dependent strings to standard CLDR pluralization message formatting.
- When translating short interface strings without allowing 30 to 50 percent horizontal growth, fixed buttons and headers truncate in longer languages; pseudo-localize layouts early and allow flexible container wrapping.
- When localizing interfaces into right-to-left scripts without mirroring forward and back arrows, navigation flows point backward visually; tag directional icons for automatic horizontal flipping in RTL mode.
- Assembling UI or document sentences by concatenating translated fragments assumes source word order and fails across languages with different inflection, gender, or plural rules. Use full parameterized ICU message templates for every translatable string rather than fragmented concatenation.
- When localization exports bare single-word keys without comments or screenshots, translators guess wrong part of speech for terms like Save or Close; attach concise context notes describing where each string renders.
- Sizing labels strictly around terse English words clips longer German, French, and Spanish translations across fixed-width buttons and headers. Allow flexible wrapping and pseudo-localize early.
- Swapping English strings for right-to-left languages without flipping back/next arrows, carousels, and steppers breaks directional intuition across pages. Apply logical CSS properties and mirror directional icons explicitly.
- Displaying short slash-delimited dates in fixed regional order lets readers confuse 04-06 between April 6 and June 4 across markets. Format dates via locale libraries or unambiguous ISO 8601 strings.
- Translating English content into Arabic or Hebrew without switching document direction to RTL leaves directional icons, progress bars, and margin padding reversed; use logical CSS properties like margin-inline-start and test RTL mirrors visually.
- Designing fixed-width layouts against concise English copy causes translated German or Arabic labels to clip or wrap awkwardly; test UI and print layouts with thirty-percent pseudo-localized expansion before finalizing templates.
- Hardcoding one and other plural slots in translation strings corrupts grammar for languages with few, many, or dual CLDR categories. Pass numeric counts through locale-aware ICU MessageFormat plural rules.
- Concatenating singular and plural suffixes manually in code breaks languages with dual or multi-category plural grammar rules; use ICU MessageFormat plural selectors for every count-dependent phrase across templates.
- Shipping decorative English fonts onto translated sites without verifying accented or non-Latin glyph coverage mixes ugly fallback strokes inside headlines. Test full character sets before locking typography.
- Sending strings to multiple translators without a locked term glossary yields inconsistent names for core concepts across chapters and UI screens. Maintain a shared do-not-translate and preferred-term glossary in every handoff.

- Format count-dependent strings with ICU MessageFormat plural rules supporting all six CLDR categories (`zero`, `one`, `two`, `few`, `many`, `other`) and always include the mandatory `other` branch; binary `n == 1` conditionals produce ungrammatical output in Arabic, Polish, Russian, and other locales.
