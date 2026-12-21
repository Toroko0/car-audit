# Candidate: Experiment Bucketing Hashes Session IDs Instead of Persistent User IDs
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Randomize split experiments deterministically on persistent account or device IDs rather than ephemeral session tokens so returning users never flip variants mid-test. Variant flipping contaminates treatment effects and breaks user trust.
Source Context: Multi-session pricing experiment assigning variant buckets from expiring cookie IDs
Evidence: Returning visitors saw conflicting tier offers across consecutive visits; anchoring hashing to persistent IDs stabilized experiment integrity.
