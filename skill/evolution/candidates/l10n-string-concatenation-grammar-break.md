# Candidate: Concatenating Translated Strings Breaks Target-Language Grammar
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: Assembling UI or document sentences by concatenating translated fragments assumes source word order and fails across languages with different inflection, gender, or plural rules. Use full parameterized ICU message templates for every translatable string rather than fragmented concatenation.
Source Context: multilingual publishing and localization pipelines
Evidence: Fragmented status messages produced ungrammatical word order when localized into verb-final and gendered languages.
