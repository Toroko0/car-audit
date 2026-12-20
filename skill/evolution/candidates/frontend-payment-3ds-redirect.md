# Candidate: Unhandled 3D Secure Redirects
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Ensure client-side checkout flows correctly handle "requires_action" API responses and render the necessary 3D Secure authentication iframes or redirects.
Source Context: EU SCA compliance integration
Evidence: European users experienced silent checkout failures because the UI did not know how to handle the mandatory 3DS authentication challenge.
