# Candidate: CLI Non Interactive Stdout Buffer Stall
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Relying on default stdout buffering when running CLI tools inside non-interactive pipes delays stream logs until buffer fills -> Explicitly flush stdout or check isatty to force line buffering mode.
Source Context: Streaming developer CLI utility executed inside non-interactive CI automation pipelines
Evidence: Standard output switches from line buffering to block buffering when attached to pipe, delaying log delivery until process exit
