# Candidate: Breaking Password Managers
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Use standard `autocomplete` attributes and avoid complex shadow DOM or obfuscated input fields to ensure compatibility with password managers and autofill.
Source Context: Custom styled login component
Evidence: Users complained they could not log in because 1Password and Chrome Autofill failed to recognize the custom-built password field.
