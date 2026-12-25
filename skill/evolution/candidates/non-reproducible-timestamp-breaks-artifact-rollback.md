# Candidate: Unfrozen build timestamps break binary diffs and complicate emergency rollbacks

Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: When a packaging pipeline embeds live build timestamps or random file ordering into compiled archives, rebuilding a previous commit produces different checksums and blocks safe rollback verification. Enable deterministic archive ordering and pin source timestamps from the commit metadata so identical commits yield identical digests.
Source Context: Automated software release pipeline generating signed deployment artifacts for production
Evidence: Reliability and supply-chain risk guidance emphasize reproducible, verifiable artifacts to confirm integrity during incident rollback procedures.
