# Candidate: Technical Specs Omitting Backward Compatibility Migration Path
Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Designing new database schemas or API contracts solely around the ideal end state leaves running services broken during rolling deploys while old and new versions coexist. Document an expand-and-contract migration sequence keeping both schemas compatible across every deploy step.
Source Context: backend system specification review
Evidence: Breaking column renames cause immediate downtime errors during zero-downtime rolling upgrades.
