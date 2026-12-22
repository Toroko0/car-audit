# Candidate: Release Checklist Missing Post-Deploy Smoke
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Marking a release complete as soon as deployment pipelines turn green skips verifying live user paths against real production configuration; add a five-minute post-deploy smoke test covering login, primary write, and billing hooks.
Source Context: Production software release verification gate
Evidence: A green deployment shipped an environment-variable typo that broke live form submissions until customers reported failures hours later.
