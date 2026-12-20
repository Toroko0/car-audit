# Candidate: Ephemeral Storage Exhaustion
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Set ephemeral-storage requests and limits on pods that write temporary files to prevent them from filling up the underlying node disk.
Source Context: Log aggregation forwarder
Evidence: A pod went rogue and wrote 100GB of temp files, bringing down the entire Kubernetes node by exhausting disk space.
