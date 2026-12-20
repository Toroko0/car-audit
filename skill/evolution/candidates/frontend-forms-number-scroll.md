# Candidate: Number Input Scroll Hijacking
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Call preventDefault on wheel events for number inputs to prevent accidental value changes while scrolling.
Source Context: Quantity selector input
Evidence: Users accidentally changed their order quantity to 50 when scrolling down the page.
