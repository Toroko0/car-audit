# Candidate: Use CLDR ICU Plural Categories Instead of Binary Singular-Plural Logic
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: Format count-dependent strings with ICU MessageFormat plural rules supporting all six CLDR categories (`zero`, `one`, `two`, `few`, `many`, `other`) and always include the mandatory `other` branch; binary `n == 1` conditionals produce ungrammatical output in Arabic, Polish, Russian, and other locales.
Source Context: Multi-locale editorial and product translation pipeline
Evidence: Languages with dual or paucal forms misrender counts like 2, 3, or 11 when templates only provide English singular and plural branches.
