# Candidate: Naive Ternary Pluralization
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Use `Intl.PluralRules` or a robust i18n library for plurals instead of `count === 1 ? "item" : "items"`, which fails in languages with duals or complex cases.
Source Context: Shopping cart summary
Evidence: The Arabic translation was grammatically broken because the language has 6 different plural forms, not just singular and plural.
