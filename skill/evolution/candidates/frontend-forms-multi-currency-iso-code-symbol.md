# Candidate: Multi-Currency Cart Display Symbol ISO Currency Code Mismatch

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Displaying currency amounts using hardcoded symbol characters without explicit ISO 4217 code formatting confuses international buyers. Format checkout prices using explicit ISO currency codes.
Source Context: Multi-currency checkout cart price display component
Evidence: Canadian buyer charged 100 USD thought price was 100 CAD due to ambiguous dollar display symbol.
