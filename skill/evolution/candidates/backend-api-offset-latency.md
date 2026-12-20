# Candidate: Deep Offset Latency Spike
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Disallow deep offset pagination (e.g., offset > 10000) and enforce keyset (cursor) pagination for massive datasets.
Source Context: Search results pagination
Evidence: A bot scraping page 50,000 caused the database to linearly scan 1 million rows before returning 20 items, spiking CPU.
