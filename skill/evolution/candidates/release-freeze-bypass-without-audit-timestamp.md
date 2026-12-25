# Candidate: Emergency Release Bypass Omitting Change Freeze Exception Log

Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: When a hotfix bypasses normal release gates during an incident without recording the exception owner and rollback trigger, post-incident audits lose visibility into unverified code running in production. Log a timestamped exception entry and schedule a follow-up verification immediately after recovery.
Source Context: Software delivery pipeline supporting emergency patches during high-severity production incidents.
Evidence: Operational reliability practices require auditable exception records and post-incident review for bypassed release gates.
