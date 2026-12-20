# Candidate: Hardcoded API Secrets Client Binary
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Never embed master API keys or database connection strings directly inside client application binaries, as binary reverse engineering and decompilation expose plaintext credentials immediately.
Source Context: Mobile and desktop client application build bundle
Evidence: Attackers decompiled the client binary package and extracted plaintext cloud admin API keys hardcoded into the source code, leading to complete cloud infrastructure compromise.
