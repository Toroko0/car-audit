# Candidate: Kubernetes CronJob With Default Allow Policy Piles Up Overlapping Runs
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Leaving a scheduled Kubernetes CronJob on the default Allow concurrency policy lets slow batch runs overlap on subsequent ticks, exhausting cluster CPU and database connections. Set concurrencyPolicy to Forbid or Replace and configure activeDeadlineSeconds explicitly.
Source Context: Scheduled batch reporting workloads running on Kubernetes clusters
Evidence: A stalled nightly sync spawns dozens of concurrent duplicate pods by morning and degrades production cluster responsiveness.
