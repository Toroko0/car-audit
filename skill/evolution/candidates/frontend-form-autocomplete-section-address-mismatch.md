# Candidate: Autofill Address Group Collision
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Omitting section tokens on checkout forms containing dual address groups causes browser autofill to overwrite billing with shipping data -> Scope address groups using autocomplete section-billing and section-shipping.
Source Context: E-commerce checkout interface collecting distinct shipping and billing details
Evidence: Browser autofill populates shipping street address into billing fields when both input groups lack section prefix scoping
