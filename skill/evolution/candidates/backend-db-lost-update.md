# Candidate: Lost Update on Counters
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Use atomic relative updates (e.g., SET count = count + 1) rather than read-modify-write loops in application code to prevent lost updates.
Source Context: Inventory decrement logic
Evidence: High concurrent purchasing caused inventory counts to drift because the application read the stock, subtracted one, and wrote it back blindly.
