# Candidate: Localization Strings Embedded With Concatenation Break Grammar Order
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: Building translated sentences by concatenating static string fragments around interpolated variables locks English word order and produces broken grammar in right-to-left or inflected languages. Pass complete parameterized message templates to the localization library so translators can reorder placeholders safely.
Source Context: Multi-language content publishing and UI localization pipeline
Evidence: Concatenated status labels render inverted noun-verb order when localized into languages with post-positional syntax.
