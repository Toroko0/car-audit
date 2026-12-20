# Candidate: Localization Pipeline Omits Pluralization Rule Handling
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: Hardcoding singular versus plural English branch checks inside UI templates breaks grammatically in languages with dual, few, or zero plural categories. Delegate all count-dependent strings to standard CLDR pluralization message formatting.
Source Context: Multi-locale publishing platform string translation workflow
Evidence: Count indicators display grammatically incorrect noun endings in Slavic and Arabic locales due to binary English plural logic.
