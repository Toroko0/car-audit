# Candidate: Shallow CI clone breaks git merge-base and diff

Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Running `git merge-base` or `git diff origin/main...HEAD` in CI when `actions/checkout` uses the default `fetch-depth: 1` fails with missing object or no-merge-base errors. Set `fetch-depth: 0` (or fetch the base branch explicitly) in checkout.
Source Context: Continuous integration pipeline computing changed files for a pull request
Evidence: A shallow clone of depth 1 contains only the tip commit, leaving no common ancestor with the target branch for three-dot diffing.
