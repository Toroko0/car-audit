# Candidate: System Cutovers Skip Freeze Period on Parallel Unrelated Changes
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Institute a brief change-freeze covering unrelated schema, DNS, and config updates right around major production cutovers. Parallel unrelated edits complicate root-cause isolation if post-cutover checks fail.
Source Context: Major database move coinciding with an unrelated ingress routing tweak
Evidence: Debugging doubled in length isolating which edit caused timeouts; clean change freezes sped up cutover safety.
