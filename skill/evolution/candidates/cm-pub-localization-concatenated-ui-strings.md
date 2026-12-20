# Candidate: Localization Pipeline Breaking With Concatenated Strings
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: When editorial or UI copy concatenates sentence fragments in code, translators cannot reorder grammar for target languages; use full-sentence ICU message templates with named placeholders.
Source Context: Multilingual publishing pipeline review
Evidence: Automated translation QA failed on inflected languages due to split subject-verb fragments.
