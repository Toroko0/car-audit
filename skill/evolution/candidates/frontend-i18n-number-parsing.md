# Candidate: Locale-Blind Number Parsing
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Use locale-aware parsing libraries for number inputs to correctly handle cultures that use commas as decimal separators (e.g., 1.000,50).
Source Context: Financial data entry form
Evidence: German users typing "1,50" for one euro and fifty cents resulted in a validation error because the native JavaScript `parseFloat` expected a dot.
