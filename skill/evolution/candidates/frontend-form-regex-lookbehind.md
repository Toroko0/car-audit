# Candidate: Regex Lookbehind Compatibility
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Do not use regex lookbehinds (e.g., `(?<=a)b`) for critical client-side validation without a polyfill, as older browsers (like Safari 16) will throw a SyntaxError.
Source Context: Password strength validator
Evidence: The registration form completely crashed on older iOS devices because the regex engine threw an invalid regular expression error.
