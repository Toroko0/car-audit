# Candidate: CI Pipeline Using Mutable Branch Tags
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: When CI workflows reference external steps by floating branch names or major tags, silent upstream updates break pipelines or weaken supply-chain integrity; pin external steps to immutable commit SHAs or version digests.
Source Context: Build pipeline failing unexpectedly on an unchanged repository branch after an upstream tag moved
Evidence: Pinning the workflow action to an immutable commit SHA restored deterministic builds across runners.