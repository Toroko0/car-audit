# Candidate: CLI Shell Pipeline Exit Code Masking

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Executing CLI subcommands within shell pipelines without pipefail configuration masks non-zero exit codes from failed upstream commands, causing continuous integration pipelines to report false-positive success.
Source Context: Developer CLI automation script and shell runner
Evidence: Automated build shell pipeline evaluated CLI build failure as exit code 0 because tee log command masked upstream non-zero exit code.
