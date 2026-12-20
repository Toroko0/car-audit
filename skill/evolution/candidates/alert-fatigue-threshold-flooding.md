# Candidate: Alert Fatigue Threshold Flooding
Target: playbooks/operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md
Rule: Configuring low-priority warning alerts to trigger high-urgency wake-up pages on PagerDuty desensitizes engineers, leading to missed critical outages during off-hours. Fix: Reserve PagerDuty pages strictly for customer-impacting P1 outages, routing non-critical warnings to batched Slack digest channels.
Source Context: setting up alerting rules for a cloud microservices infrastructure.
Evidence: On-call engineers receive 50 pages per night for transient 1% CPU spikes, causing them to sleep through a real database crash alert at 3 AM.
