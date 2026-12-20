# Candidate: Naive Relative Time
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Use `Intl.RelativeTimeFormat` for "time ago" displays to ensure grammatically correct plurals and tense across all languages.
Source Context: Social feed timestamps
Evidence: The naive logic produced "in 1 days" and translated terribly to languages with complex dual/plural noun rules.
