# Candidate: Stale Build Artifacts
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Execute a clean step (e.g., `make clean`, `npm run clean`) before building in shared CI runners to prevent stale compilation artifacts from leaking into new builds.
Source Context: C++ compilation pipeline
Evidence: A deleted function was still executing in production because the object file was left over in the persistent CI workspace.
