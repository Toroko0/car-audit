# Candidate: Knowledge Base Handovers Bury Credentials Inside Unencrypted Docs
Target: playbooks/operations-and-logistics/workflows-and-processes/knowledge-base-and-handovers.md
Rule: Store operational passwords, API keys, and recovery codes strictly inside a shared team password manager and reference only item titles inside handover wiki docs. Plaintext wiki secrets survive long after staff rotations.
Source Context: Team transition doc listing shared staging passwords directly inside a markdown page
Evidence: Security sweep flagged dozens of stale plaintext secrets in archived notes; replacing values with vault links hardened handover hygiene.
