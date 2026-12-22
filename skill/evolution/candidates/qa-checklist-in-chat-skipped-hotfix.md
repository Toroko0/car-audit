# Candidate: Release Checklists Stored Only in Chat History Get Skipped Under Pressure
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Scattering pre-release verification steps across old chat threads or personal notes ensures critical sanity checks are skipped during hurried hotfixes. Store one version-controlled release checklist directly inside the repository pull-request or release template so execution stays auditable.
Source Context: software QA and release operations
Evidence: Embedding pre-flight smoke steps into the release template prevented recurring missed cache-invalidation and migration checks.
