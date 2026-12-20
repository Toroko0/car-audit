# Candidate: Canary Deployment Automatic Rollback Alarm
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Configure automated error rate and latency regression thresholds during canary deployment promotion stages to trigger automatic rollbacks without manual intervention.
Source Context: Automated progressive release and deployment orchestrator
Evidence: A canary release introduced a subtle memory leak that degraded API response times, but because automatic rollback alarms were missing, 100% of production traffic was eventually promoted.
