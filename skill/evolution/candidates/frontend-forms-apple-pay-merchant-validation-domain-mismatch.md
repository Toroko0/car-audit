# Candidate: Apple Pay Merchant Validation Session Domain Mismatch

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Validating Apple Pay merchant session URLs on backend servers without matching the exact origin domain registered in Apple Developer Console triggers silent payment sheet setup failures. Verify server merchant validation requests use the exact registered origin hostname.
Source Context: Apple Pay digital wallet payment session handler
Evidence: Apple Pay sheet failed to open on sub-domain because merchant validation server sent un-registered apex domain URL.
