# Candidate: Hardcoded Concatenated Strings Break Localized Grammar Order
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: Never assemble translated sentences by concatenating separate string fragments with embedded variables. Use full parameterized ICU message templates so translators can reorder nouns, verbs, and plural forms accurately for each target language.
Source Context: Publishing pipeline localizing automated UI and notification templates into multiple scripts
Evidence: Concatenating noun and verb fragments produced ungrammatical word order in several target locales; refactoring to full parameterized ICU templates resolved phrasing and pluralization defects across translations.
