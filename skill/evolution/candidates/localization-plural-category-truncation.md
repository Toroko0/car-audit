# Candidate: Localization Plural Category Truncation
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: Hardcoding one and other plural slots in translation strings corrupts grammar for languages with few, many, or dual CLDR categories. Pass numeric counts through locale-aware ICU MessageFormat plural rules.
Source Context: Multilingual publishing translation workflow
Evidence: Translated UI renders awkward plural nouns for counts of 0, 2, or 5 in non-English editions.
