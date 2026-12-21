# Candidate: Localization Pipelines Omit Plural-Form Rules for Slavic and Arabic
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: Replace simple singular-versus-plural if-else checks with full CLDR plural-category handlers supporting zero, one, two, few, many, and other forms. Binary English plural logic produces broken phrasing across many target languages.
Source Context: Web publishing app formatting item counts with a binary singular-plural switch
Evidence: Arabic and Polish locales displayed grammatically incorrect counts until CLDR plural selectors replaced manual checks.
