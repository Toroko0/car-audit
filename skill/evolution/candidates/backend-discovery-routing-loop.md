# Candidate: Service Mesh Routing Loop
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Use trace headers or hop-count limits in service meshes to detect and break infinite routing loops caused by misconfigured ingress rules.
Source Context: Service mesh routing configuration
Evidence: A misconfigured regex rule caused Service A to route traffic back to itself infinitely, instantly exhausting all cluster CPU.
