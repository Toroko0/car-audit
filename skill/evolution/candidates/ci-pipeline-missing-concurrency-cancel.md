# Candidate: CI Pipeline Missing Concurrency Cancel
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Letting rapid consecutive pushes run full overlapping CI jobs on the same pull request wastes runner minutes and allows older checks to overwrite newer deployment status; enable concurrency groups with cancel-in-progress on PR branches.
Source Context: Continuous integration pipeline configuration
Evidence: A stale run finishing after a newer hotfix push briefly replaced the preview environment with superseded code.
