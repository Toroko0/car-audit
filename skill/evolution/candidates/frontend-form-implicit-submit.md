# Candidate: Accidental Implicit Submission
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Ensure secondary `<button>` elements inside a form have `type="button"` to prevent the browser from treating them as implicit submit buttons on Enter key press.
Source Context: Form with an "Add Item" button
Evidence: Pressing Enter while typing in an input accidentally submitted the entire form instead of adding a new list item.
