# Candidate: Naive Pluralization
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Use robust i18n libraries that support complex pluralization rules (e.g., zero, one, two, few, many, other), not just a simple ternary operator.
Source Context: Item count display
Evidence: The UI read "1 items" in English, and completely failed in Arabic which has distinct rules for dual (two) items.
