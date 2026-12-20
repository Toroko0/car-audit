# Candidate: MTU Mismatch in Overlay Network
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Ensure the MTU (Maximum Transmission Unit) of the container overlay network (e.g., Flannel, Calico) is slightly lower than the host network MTU to accommodate encapsulation overhead.
Source Context: Kubernetes overlay networking
Evidence: Large payload requests hung indefinitely and timed out because packets exceeding the MTU were silently dropped without fragmentation.
