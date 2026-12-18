# Candidate: Bash pipeline without pipefail masks upstream command failure

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Piping a failing command into `tee` or `grep` in Bash without `set -o pipefail` returns exit code `0` from the downstream command, silently passing failed builds or tests. Enable `set -euo pipefail` at the top of scripts or check `PIPESTATUS`.
Source Context: Shell build or deployment script logging output through tee
Evidence: Running `false | tee build.log` exits with status `0` in default Bash unless `pipefail` is enabled.
