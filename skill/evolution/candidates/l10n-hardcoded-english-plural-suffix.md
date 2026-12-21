# Candidate: Hardcoded Plural Concatenation Breaking Translations
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: When constructing UI counts by appending a bare plural suffix in code, translated strings read ungrammatically across languages with dual or multi-form plurals; use structured ICU plural message catalogs from day one.
Source Context: Multi-language publishing tool displaying broken item counts in Arabic and Polish editions
Evidence: Migrating dynamic count labels to ICU plural templates fixed grammar across all locales.