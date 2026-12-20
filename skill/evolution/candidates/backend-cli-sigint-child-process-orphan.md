# Candidate: SIGINT Signal Forwarding Child Process Orphan Leak

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Failing to forward SIGINT and SIGTERM OS signals to spawned sub-processes leaves background child processes running after CLI termination. Register process signal listeners and kill child process groups explicitly.
Source Context: CLI tool launcher spawning child sub-processes
Evidence: Pressing Ctrl+C in CLI wrapper killed launcher but left sub-process server running in background.
