# Candidate: Translation String Concatenation
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Never concatenate translated fragments (e.g., `t("Welcome") + " " + name`). Use template interpolation so translators can rearrange word order.
Source Context: Greeting UI component
Evidence: The Japanese translation read completely backwards and made no sense because the grammar requires the name to appear before the greeting.
