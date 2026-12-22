# Candidate: Unbounded Container Logs Fill Host Root Disk and Halt Pods
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Running chatty application containers with default unlimited JSON log files exhausts node root filesystem storage under error loops, evicting healthy co-located workloads. Configure explicit log-rotation size and file-count caps at the container runtime level and ship logs asynchronously to external storage.
Source Context: container orchestration operations
Evidence: A retry loop logging full stack traces filled host disk space overnight and triggered cascading pod evictions.
