# Candidate: BGSAVE Copy-on-Write OOM
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Ensure Redis instances have at least 50% free RAM during heavy write workloads to prevent the OS from killing the process during a background RDB snapshot (BGSAVE).
Source Context: Redis RDB persistence
Evidence: Redis crashed with an OOM error at midnight because the BGSAVE process duplicated massive memory pages during a heavy data import.
