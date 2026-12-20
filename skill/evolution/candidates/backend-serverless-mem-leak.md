# Candidate: Global Scope Memory Leak
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Clear heavily appended arrays or large objects stored in the global scope of serverless functions, as the runtime reuses the execution context across invocations.
Source Context: Node.js Lambda function
Evidence: The Lambda function OOM crashed after 50 invocations because a global logger array was never cleared.
