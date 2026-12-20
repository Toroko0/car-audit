# Candidate: Container Registry Pull Credential Exposure
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Store private container registry pull credentials in encrypted cluster secret vaults or dedicated image pull secrets rather than baking docker authentication files into container images.
Source Context: Dockerfile and container image packaging pipeline
Evidence: Private container registry auth credentials were baked into an intermediate Dockerfile build layer, allowing anyone who pulled the public base image to extract registry login tokens.
