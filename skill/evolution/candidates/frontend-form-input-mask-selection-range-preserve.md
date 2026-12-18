# Candidate: Input Masking Selection Range Cursor Jump
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Re formatting formatted input values on change without preserving selection range causes cursor to jump to end -> Calculate selection range offset before updating value and call setSelectionRange.
Source Context: Form field applying dynamic phone number or credit card input masking
Evidence: Editing characters in middle of masked input field forces cursor to jump to text end on every keystroke
