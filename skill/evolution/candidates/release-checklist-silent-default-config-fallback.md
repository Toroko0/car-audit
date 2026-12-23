# Candidate: Release Checklists Allowing Silent Default Config Fallbacks

Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: When release checklists skip validating explicit production environment overrides, missing keys silently fall back to development defaults or disabled safeguards. Require a pre-cutover gate that fails closed whenever any mandatory production config or secret is unset.
Source Context: production release readiness checklist for service configuration
Evidence: Google SRE release engineering practices require hermetic, explicitly verified production configuration before rollout
