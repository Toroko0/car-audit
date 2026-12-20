# Candidate: String Concatenation Breaking Localized Grammar
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: Concatenating translated sentence fragments in code breaks word order, gender agreement, and pluralization rules across target languages. Use full-sentence ICU MessageFormat templates with named placeholders and explicit plural forms.
Source Context: Software and content localization pipelines
Evidence: Translated UI strings read as ungrammatical fragments in languages with different subject-verb-object ordering
