# Candidate: CLI Environment Secret Leakage via ps
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Never accept sensitive credentials (passwords, API keys) as command-line arguments (`argv`), because these arguments are globally visible to all users on the same multi-tenant host via the `ps` or `htop` process list. Use STDIN, a configuration file, or secure interactive prompts instead.
Source Context: DevOps CLI utility accepting cloud provider API keys
Evidence: A background cron job ran `./deploy --api-key=SECRET123`, allowing an unprivileged user on the same VM to extract the API key by running `ps aux`.