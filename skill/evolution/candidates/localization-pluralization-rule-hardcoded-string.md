# Candidate: Localization Pluralization Rule Hardcoded String
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: Concatenating singular and plural suffixes manually in code breaks languages with dual or multi-category plural grammar rules; use ICU MessageFormat plural selectors for every count-dependent phrase across templates.
Source Context: Multilingual publishing UI localization pass
Evidence: Arabic and Slavic translations displayed grammatically broken item counts until hardcoded English plural logic was replaced.
