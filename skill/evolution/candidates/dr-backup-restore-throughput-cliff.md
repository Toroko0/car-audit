# Candidate: Growing Database Size Pushing Restore Past Recovery Window

Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Backup restore drills that pass at ten gigabytes silently breach the four-hour recovery objective once production data crosses a terabyte threshold. Re-measure full restore throughput quarterly as storage grows and shard or parallelize recovery pipelines early.
Source Context: Production disaster recovery testing and backup restoration planning
Evidence: Site reliability guidance emphasizes continuous verification of recovery objectives against real production scale
