# Candidate: Exhausted /tmp Storage
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Explicitly delete temporary files written to the /tmp directory at the end of a serverless invocation to prevent space exhaustion on subsequent warm runs.
Source Context: Serverless image resizer
Evidence: The function threw "No space left on device" errors after a few hours because the 512MB /tmp disk was filled with old image artifacts.
