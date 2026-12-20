# Candidate: Nested Interactive Elements
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Never nest buttons inside links or vice versa, as this creates invalid HTML and completely breaks assistive technology navigation.
Source Context: Product card with quick-add button
Evidence: Screen readers skipped the inner Add to Cart button entirely because it was nested inside the overarching product link.
