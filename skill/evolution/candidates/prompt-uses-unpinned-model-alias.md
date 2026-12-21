# Candidate: Prompt Systems Hardcode Model Names Without Version Pinning
Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Pin explicit immutable model snapshot identifiers in production prompt configs and test prompt evaluations before upgrading floating aliases. Provider alias updates silently shift tone, verbosity, and formatting compliance overnight.
Source Context: Production assistant pointing at a rolling latest-model alias without regression gates
Evidence: An overnight alias refresh changed markdown formatting unexpectedly; pinning dated snapshots and running eval checks before bumping stabilized production output.
