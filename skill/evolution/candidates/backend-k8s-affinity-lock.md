# Candidate: Strict Affinity Scheduling Lock
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Use `preferredDuringSchedulingIgnoredDuringExecution` instead of strict `requiredDuringScheduling` for node affinities to prevent pods from remaining forever pending.
Source Context: StatefulSet node affinity
Evidence: New pods hung in Pending state indefinitely because the strictly requested instance type was out of stock in the region.
