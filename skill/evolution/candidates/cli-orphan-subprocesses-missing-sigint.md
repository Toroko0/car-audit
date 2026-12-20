# Candidate: CLI Tools Ignoring Signal Interruption Leave Orphan Subprocesses
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Spawning child build servers or background watchers from a CLI wrapper without forwarding SIGINT and SIGTERM leaves orphaned processes holding open ports and file locks after Ctrl-C. Trap termination signals, forward graceful shutdown to child process groups, and exit with conventional status codes.
Source Context: developer cli process wrapper
Evidence: Repeated Ctrl-C exits leave stale child processes blocking port binding on subsequent CLI runs.
