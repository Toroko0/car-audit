# Candidate: IME Composition Premature Submit
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Listen to compositionstart and compositionend events to prevent premature form submission or search triggering during IME input.
Source Context: Search input for CJK languages
Evidence: Pressing enter to select a Japanese Kanji character accidentally submitted the search form.
