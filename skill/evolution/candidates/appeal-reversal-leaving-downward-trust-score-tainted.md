# Candidate: Overturned Moderation Action Leaving Trust Score Penalized

Target: playbooks/operations-and-logistics/community-and-moderation/trust-and-safety-abuse-loops.md
Rule: When a false-positive suspension is reversed on appeal without rolling back the underlying risk score, innocent accounts remain quietly rate-limited or prioritized for future automated bans. Make appeal reversals atomically restore account state, clear penalty counters, and log the rollback event.
Source Context: community safety enforcement rollback pipeline
Evidence: Reliability state-management patterns require compensating rollback transactions to prevent partial state drift after reversing automated actions.
