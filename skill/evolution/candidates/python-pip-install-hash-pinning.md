# Candidate: Python Pip Install Hash Pinning
Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Pin Python package dependencies with exact cryptographic hashes (`--hash=sha256:...`) in requirements files to prevent package tampering and supply-chain replacement during installation.
Source Context: Python application dependency specification file
Evidence: A container build downloaded a compromised wheel because `requirements.txt` lacked cryptographic hash verification, permitting an artifact substitution attack on PyPI.
