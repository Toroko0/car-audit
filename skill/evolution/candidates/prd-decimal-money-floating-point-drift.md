# Candidate: Specifying Decimal Billing Rules With Binary Floating Point

Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Defining usage billing or quota math without integer minor units causes binary floating-point rounding drift at high call volumes. Specify integer minor units or exact decimal precision, rounding mode, and boundary test cases in every technical spec.
Source Context: API billing specification reviewed across high-volume metered usage logs
Evidence: IEEE 754 binary floats accumulate representation errors on repeated 0.01 or 0.0001 increments, producing off-by-one-cent invoice discrepancies past tens of thousands of rows.
