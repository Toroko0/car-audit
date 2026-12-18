# Candidate: Hardcoded Date Formats
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Leverage Intl.DateTimeFormat instead of hardcoding localized string formats (like MM/DD/YYYY) to respect the user locale automatically.
Source Context: Invoice history table
Evidence: European users were severely confused because 05/04/2023 was displayed as May 4th instead of April 5th.
