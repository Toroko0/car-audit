# Candidate: Non-TTY Interactive Prompt CI Pipeline Hang

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Prompting for interactive user input when stdin is not a TTY or when CI=true causes CI automation pipelines to hang until execution timeouts. Detect TTY status and require explicit --non-interactive or --yes flags.
Source Context: CLI tool interactive confirmation prompt handler
Evidence: Deployment CLI script hung indefinitely in GitHub Actions CI because stdin prompt waited for keypress.
