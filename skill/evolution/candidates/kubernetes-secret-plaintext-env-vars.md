# Candidate: Kubernetes Secret Plaintext Env Vars
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Avoid mounting database passwords and private keys via plaintext environment variables in container specs, as cluster debugging commands expose raw secrets.
Source Context: Kubernetes Pod deployment configuration spec
Evidence: A developer injected database credentials via plain `env` variables in the deployment YAML, allowing any user with `kubectl describe` permissions to read plaintext passwords.
