# Candidate: systemd Type=forking hangs foreground daemons in restart loop

Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Setting `Type=forking` in a systemd service unit for a foreground process that never daemonizes causes systemd to wait until `TimeoutStartSec` expires and kill the healthy process repeatedly. Use `Type=simple` or `Type=exec` for foreground services.
Source Context: Linux service deployment unit for a modern Go, Node.js, or Python daemon
Evidence: `systemd` expects `Type=forking` processes to fork and exit the parent; foreground apps never exit, triggering start-timeout failures.
