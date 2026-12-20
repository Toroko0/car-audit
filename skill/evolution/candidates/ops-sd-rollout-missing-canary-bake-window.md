# Candidate: Phased Rollout Skipping Canary Bake Window
Target: playbooks/operations-and-logistics/supply-and-delivery/change-management-and-rollouts.md
Rule: When a rollout promotes from 5 percent canary to 100 percent within minutes without a minimum bake window, slow memory leaks or delayed cron failures hit all customers; enforce an explicit soak timer and error-budget gate between stages.
Source Context: Release rollout governance review
Evidence: A slow connection-pool leak only surfaced after 45 minutes, after 100 percent promotion had already completed.
