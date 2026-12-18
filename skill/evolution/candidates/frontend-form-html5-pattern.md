# Candidate: Silent HTML5 Pattern Failure
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Ensure HTML5 `<input pattern="...">` attributes are paired with clear `title` attributes, otherwise the browser will show a generic, unhelpful error message.
Source Context: Zip code input field
Evidence: Users were blocked from submitting but only saw "Please match the requested format", leaving them guessing what the format actually was.
