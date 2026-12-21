# Candidate: A/B Test Measuring Entire Site Instead of Exposed Users
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Including visitors who never reached the changed component inside experiment denominators dilutes statistical power and obscures real effects. Trigger assignment logging strictly at exposure time.
Source Context: Product split-test analytics instrumentation
Evidence: Checkout button test appears inconclusive until unexposed blog sessions are excluded.
