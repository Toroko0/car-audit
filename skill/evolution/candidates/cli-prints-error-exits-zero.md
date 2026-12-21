# Candidate: CLI Tool Returning Exit Code Zero on Failure
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: When developer CLIs catch exceptions, print red text, and return exit code 0, automated pipelines silently proceed as if the step passed; always exit with a distinct non-zero status code on failure.
Source Context: Deployment pipeline marking a failed asset-upload stage green due to masked CLI status
Evidence: Returning exit code 1 on upload errors stopped broken deployments immediately in CI.