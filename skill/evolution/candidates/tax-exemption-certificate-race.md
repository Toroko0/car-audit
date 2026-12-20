# Candidate: Tax Exemption Certificate Validation Race
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Validating B2B tax exemption certificates often requires a background check. The frontend must appropriately disable payment or warn the user that the final amount is subject to change if the validation is pending.
Source Context: B2B checkout tax calculations
Evidence: Users check out with  tax applied optimistically while the certificate is rejected asynchronously, leading to unexpected post-checkout charges.
