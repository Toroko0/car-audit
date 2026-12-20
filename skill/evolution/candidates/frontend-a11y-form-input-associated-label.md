# Candidate: Form Input Field Missing Associated Label Association

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Rendering form inputs with adjacent text without explicit label for associations or aria-label tags leaves screen readers unable to announce input purpose. Explicitly pair label element IDs with input IDs.
Source Context: Design system form input field primitive
Evidence: Screen reader announced edit text blank when focusing input because label element lacked for binding.
