# Candidate: String Concatenation for Translation
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Never concatenate translated strings with variables; use interpolation frameworks that support varying word orders across languages.
Source Context: Greeting UI component
Evidence: The phrase "Welcome back, {name}!" translated poorly to Japanese because the grammar requires the name to appear at the beginning of the sentence.
