# Candidate: Scroll Jumping via Unsized Content Visibility
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Applying content-visibility auto without explicit contain-intrinsic-size causes severe scroll position jumping during list virtualization -> Specify estimated element height using contain-intrinsic-size auto 500px.
Source Context: Virtualized feed component applying CSS layout containment for performance
Evidence: Browsers recalculate unrendered node dimensions on scroll, triggering layout shifts and scroll offset jumps
