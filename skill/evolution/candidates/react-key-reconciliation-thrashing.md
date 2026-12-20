# Candidate: React Key Reconciliation Thrashing

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Using unstable values like array indices or random numbers as keys in mapped components triggers full unmount and remount cycles. Assign unique and stable identifiers to the key prop corresponding to the underlying data identity.
Source Context: Component Mapping
Evidence: Unstable React keys obliterate local component state and tank frame rates due to unnecessary DOM operations.
