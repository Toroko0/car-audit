# Candidate: Browser Autofill Field Desync in Multi-step Wizard
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Browser autofill mechanisms may populate visually hidden or off-DOM fields in multi-step forms. Synchronize DOM values back into the frontend framework's state before final submission to avoid silent data corruption.
Source Context: Multi-step checkout wizard with hidden steps
Evidence: Form validation fails or mismatched data submitted because autofill populates off-screen fields bypassing framework state.